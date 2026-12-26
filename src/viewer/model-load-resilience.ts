/**
 * Network resilience for large model downloads (GLB / audio follow-up loads).
 *
 * On flaky Wi-Fi links a multi-megabyte GLB transfer can die mid-body: the TCP
 * connection goes half-open, `fetch` has no timeout so the loading spinner
 * hangs forever, and a manual retry collides with the same dead link. This
 * module adds two timeouts and an automatic retry loop:
 *
 * - a connect/headers timeout on the `fetch` call itself, and
 * - a body stall timeout that aborts when no bytes arrive for a while, so a
 *   half-dead transfer is detected while the user is still watching.
 *
 * Retryable failures (timeout, stall, network error, 5xx/429) are retried a
 * fixed number of times with a small backoff; user aborts and client errors
 * (404 etc.) are never retried.
 */

export const MODEL_FETCH_TIMEOUT_MS = 20_000
export const MODEL_BODY_STALL_TIMEOUT_MS = 15_000
/** Delays before retry attempt 1 and 2 (so up to 3 total attempts). */
export const MODEL_LOAD_RETRY_DELAYS_MS = [500, 2_000] as const

/** Thrown on our own connect/stall timeouts; always safe to retry. */
export class ModelLoadTransientError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ModelLoadTransientError'
  }
}

/**
 * The response body ended before the declared Content-Length. A flaky Wi-Fi
 * link (or a WebKit disk-cache quirk) can leave a truncated GLB that parses
 * like a success; treating it as retryable and bypassing the HTTP cache on
 * the next attempt is what turns "permanently broken until someone clears
 * Safari data" into automatic recovery.
 */
export class ModelResponseTruncatedError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ModelResponseTruncatedError'
  }
}

type ModelFetchError = Error & { status?: number }

export function isRetryableModelLoadError(error: unknown): boolean {
  if (
    error instanceof ModelLoadTransientError ||
    error instanceof ModelResponseTruncatedError
  ) {
    return true
  }
  if (error instanceof TypeError) {
    // fetch network failure (DNS, refused connection, reset mid-request).
    return true
  }
  if (error instanceof Error && typeof (error as ModelFetchError).status === 'number') {
    const status = (error as ModelFetchError).status as number
    return status >= 500 || status === 429
  }
  return false
}

function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms)
    const onAbort = (): void => {
      clearTimeout(timer)
      reject(signal?.reason ?? new DOMException('Aborted', 'AbortError'))
    }
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

/**
 * Run a model load attempt, retrying transient failures (connect/stall
 * timeouts, network errors, 5xx/429, truncated responses). The current zero
 * based attempt index is passed to the callback so retries can bypass the
 * HTTP cache. Aborting the outer signal always wins: a stale load (user
 * switched animals, viewer disposed) propagates immediately.
 */
export async function withModelLoadResilience<T>(
  attempt: (attemptIndex: number) => Promise<T>,
  signal?: AbortSignal,
): Promise<T> {
  for (let index = 0; ; index += 1) {
    try {
      return await attempt(index)
    } catch (error: unknown) {
      if (signal?.aborted) {
        throw error
      }
      if (index >= MODEL_LOAD_RETRY_DELAYS_MS.length) {
        throw error
      }
      if (!isRetryableModelLoadError(error)) {
        throw error
      }
      const delayMs = MODEL_LOAD_RETRY_DELAYS_MS[index]
      if (delayMs === undefined) {
        throw error
      }
      await delay(delayMs, signal)
    }
  }
}

/**
 * Combine the viewer's external abort signal with a connect timeout: the
 * fetch is aborted when either fires. The timeout only covers reaching the
 * response headers; the body transfer is guarded by the stall timeout in
 * `readModelResponseBuffer`, because a legitimate slow link may take far
 * longer than any fixed budget to stream a 17 MB GLB.
 */
export function fetchWithConnectTimeout(
  input: string,
  init: RequestInit,
  signal: AbortSignal | undefined,
  timeoutMs: number,
): Promise<Response> {
  const timeoutController = new AbortController()
  const abortFromOuter = (): void => {
    timeoutController.abort(signal?.reason)
  }
  const timer = setTimeout(() => {
    timeoutController.abort(new ModelLoadTransientError('模型请求超时。'))
  }, timeoutMs)
  signal?.addEventListener('abort', abortFromOuter, { once: true })
  return fetch(input, { ...init, signal: timeoutController.signal }).finally(
    () => {
      clearTimeout(timer)
      signal?.removeEventListener('abort', abortFromOuter)
    },
  )
}
