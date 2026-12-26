import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  MODEL_BODY_STALL_TIMEOUT_MS,
  MODEL_FETCH_TIMEOUT_MS,
  MODEL_LOAD_RETRY_DELAYS_MS,
  ModelLoadTransientError,
  ModelResponseTruncatedError,
  fetchWithConnectTimeout,
  isRetryableModelLoadError,
  withModelLoadResilience,
} from '../src/viewer/model-load-resilience'

// `readModelResponseBuffer` lives in the viewer controller module; importing
// the whole module is heavy, so the stall-timeout behavior is exercised via a
// thin re-implementation of the same race contract through the resilience
// helper instead. The production module's own tests cover the wiring.
import { requestModelResponse, readModelResponseBuffer } from '../src/viewer/ViewerController'

describe('isRetryableModelLoadError', () => {
  it('retries transient timeouts', () => {
    expect(isRetryableModelLoadError(new ModelLoadTransientError('stall'))).toBe(true)
  })

  it('retries network TypeErrors', () => {
    expect(isRetryableModelLoadError(new TypeError('fetch failed'))).toBe(true)
  })

  it('retries 5xx and 429 but not other client errors', () => {
    const withStatus = (status: number): Error => {
      const error = new Error('模型请求失败。') as Error & { status?: number }
      error.status = status
      return error
    }
    expect(isRetryableModelLoadError(withStatus(500))).toBe(true)
    expect(isRetryableModelLoadError(withStatus(503))).toBe(true)
    expect(isRetryableModelLoadError(withStatus(429))).toBe(true)
    expect(isRetryableModelLoadError(withStatus(404))).toBe(false)
    expect(isRetryableModelLoadError(withStatus(403))).toBe(false)
  })

  it('does not retry unknown errors', () => {
    expect(isRetryableModelLoadError(new Error('parse failure'))).toBe(false)
    expect(isRetryableModelLoadError(null)).toBe(false)
  })

  it('retries truncated responses', () => {
    expect(
      isRetryableModelLoadError(new ModelResponseTruncatedError('不完整')),
    ).toBe(true)
  })
})

describe('withModelLoadResilience attempt index', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('passes the zero-based attempt index so retries can bypass the cache', async () => {
    const seen: number[] = []
    let attempts = 0
    const promise = withModelLoadResilience(async (attemptIndex) => {
      seen.push(attemptIndex)
      attempts += 1
      if (attempts === 1) {
        throw new ModelResponseTruncatedError('模型响应不完整。')
      }
      return attemptIndex
    })

    await vi.advanceTimersByTimeAsync(MODEL_LOAD_RETRY_DELAYS_MS[0])
    await expect(promise).resolves.toBe(1)
    expect(seen).toEqual([0, 1])
  })
})

describe('withModelLoadResilience', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('retries transient failures and eventually succeeds', async () => {
    let attempts = 0
    const promise = withModelLoadResilience(async () => {
      attempts += 1
      if (attempts < 3) {
        throw new ModelLoadTransientError('模型传输停滞。')
      }
      return 'ok'
    })

    await vi.advanceTimersByTimeAsync(MODEL_LOAD_RETRY_DELAYS_MS[0] + MODEL_LOAD_RETRY_DELAYS_MS[1])
    await expect(promise).resolves.toBe('ok')
    expect(attempts).toBe(3)
  })

  it('backs off between retries', async () => {
    let attempts = 0
    const promise = withModelLoadResilience(async () => {
      attempts += 1
      if (attempts === 1) {
        throw new TypeError('fetch failed')
      }
      return 'ok'
    })

    await vi.advanceTimersByTimeAsync(MODEL_LOAD_RETRY_DELAYS_MS[0] - 1)
    expect(attempts).toBe(1)
    await vi.advanceTimersByTimeAsync(1)
    await expect(promise).resolves.toBe('ok')
    expect(attempts).toBe(2)
  })

  it('gives up after the retry budget', async () => {
    let attempts = 0
    const promise = withModelLoadResilience(async () => {
      attempts += 1
      throw new ModelLoadTransientError('模型请求超时。')
    })

    const expectation = expect(promise).rejects.toThrow(ModelLoadTransientError)
    await vi.advanceTimersByTimeAsync(10_000)
    await expectation
    expect(attempts).toBe(MODEL_LOAD_RETRY_DELAYS_MS.length + 1)
  })

  it('does not retry client errors', async () => {
    let attempts = 0
    const notFound = new Error('模型请求失败（404）。') as Error & { status?: number }
    notFound.status = 404
    const promise = withModelLoadResilience(async () => {
      attempts += 1
      throw notFound
    })

    await expect(promise).rejects.toBe(notFound)
    expect(attempts).toBe(1)
  })

  it('does not retry when the outer signal is aborted', async () => {
    const controller = new AbortController()
    let attempts = 0
    const promise = withModelLoadResilience(async () => {
      attempts += 1
      controller.abort()
      throw new ModelLoadTransientError('模型传输停滞。')
    }, controller.signal)

    await expect(promise).rejects.toThrow(ModelLoadTransientError)
    expect(attempts).toBe(1)
  })
})

describe('fetchWithConnectTimeout', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function installHangingFetch(): void {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        (
          _input: unknown,
          init?: { signal?: AbortSignal },
        ) =>
          new Promise<Response>((_, reject) => {
            init?.signal?.addEventListener('abort', () => {
              reject(init.signal!.reason)
            })
          }),
      ),
    )
  }

  it('rejects with a transient error when headers never arrive', async () => {
    installHangingFetch()
    const promise = fetchWithConnectTimeout(
      'https://example.test/model.glb',
      {},
      undefined,
      MODEL_FETCH_TIMEOUT_MS,
    )

    const expectation = expect(promise).rejects.toThrow(ModelLoadTransientError)
    await vi.advanceTimersByTimeAsync(MODEL_FETCH_TIMEOUT_MS)
    await expectation
  })

  it('propagates an outer abort immediately instead of waiting for the timeout', async () => {
    installHangingFetch()
    const outer = new AbortController()
    const promise = fetchWithConnectTimeout(
      'https://example.test/model.glb',
      {},
      outer.signal,
      MODEL_FETCH_TIMEOUT_MS,
    )

    outer.abort()
    await expect(promise).rejects.toThrow()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('resolves and clears the timer when the response arrives', async () => {
    const response = new Response('ok', { status: 200 })
    vi.stubGlobal('fetch', vi.fn(async () => response))
    const promise = fetchWithConnectTimeout(
      'https://example.test/model.glb',
      {},
      undefined,
      MODEL_FETCH_TIMEOUT_MS,
    )

    await expect(promise).resolves.toBe(response)
    await vi.advanceTimersByTimeAsync(MODEL_FETCH_TIMEOUT_MS * 2)
    expect(vi.getTimerCount()).toBe(0)
  })
})

describe('readModelResponseBuffer stall guard', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  function responseWithReader(
    read: () => Promise<ReadableStreamReadResult<Uint8Array>>,
  ): Response {
    return {
      headers: new Headers(),
      body: {
        getReader: () => ({ read, cancel: vi.fn(async () => undefined) }),
      },
    } as unknown as Response
  }

  it('collects chunks, reports progress, and joins the buffer', async () => {
    const reads = [
      { done: false, value: new Uint8Array([1, 2]) },
      { done: false, value: new Uint8Array([3]) },
      { done: true, value: undefined },
    ]
    let index = 0
    const response = responseWithReader(() =>
      Promise.resolve(reads[index++] ?? { done: true, value: undefined }),
    )
    const progress: number[] = []
    const buffer = await readModelResponseBuffer(
      response,
      undefined,
      (event) => progress.push(event.loadedBytes),
      'network',
    )
    expect(new Uint8Array(buffer)).toEqual(new Uint8Array([1, 2, 3]))
    // No content-length header: the reader also reports a final total.
    expect(progress).toEqual([2, 3, 3])
    expect(vi.getTimerCount()).toBe(0)
  })

  it('aborts with a transient error when the body stalls', async () => {
    const cancel = vi.fn(async () => undefined)
    const response = {
      headers: new Headers(),
      body: {
        getReader: () => ({
          read: () => new Promise(() => undefined),
          cancel,
        }),
      },
    } as unknown as Response

    const promise = readModelResponseBuffer(
      response,
      undefined,
      () => undefined,
      'network',
    )
    const expectation = expect(promise).rejects.toThrow(ModelLoadTransientError)
    await vi.advanceTimersByTimeAsync(MODEL_BODY_STALL_TIMEOUT_MS)
    await expectation
    expect(cancel).toHaveBeenCalled()
  })

  it('rejects a truncated body that lies about succeeding', async () => {
    const reads = [
      { done: false, value: new Uint8Array([1, 2, 3]) },
      { done: true, value: undefined },
    ]
    let index = 0
    const response = {
      headers: new Headers({ 'content-length': '1024' }),
      body: {
        getReader: () => ({
          read: () => Promise.resolve(reads[index++] ?? { done: true, value: undefined }),
          cancel: vi.fn(async () => undefined),
        }),
      },
    } as unknown as Response

    const promise = readModelResponseBuffer(
      response,
      undefined,
      () => undefined,
      'network',
    )
    await expect(promise).rejects.toThrow(ModelResponseTruncatedError)
  })
})

describe('requestModelResponse', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('attaches the HTTP status so 5xx can be retried', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('boom', { status: 503 })),
    )
    const promise = requestModelResponse('https://example.test/model.glb')
    await expect(promise).rejects.toThrow('503')
    await expect(promise).rejects.toSatisfy(
      (error: Error & { status?: number }) => error.status === 503,
    )
  })

  it('cache-busts the URL on retries but not the first attempt', async () => {
    const fetchMock = vi.fn(async () => new Response('ok', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)
    await requestModelResponse('https://example.test/model.glb', undefined, undefined, 0)
    await requestModelResponse('https://example.test/model.glb', undefined, undefined, 1)
    await requestModelResponse('https://example.test/model.glb', undefined, undefined, 2)
    expect(fetchMock).toHaveBeenCalledTimes(3)
    const [firstUrl] = fetchMock.mock.calls[0] as [string, RequestInit & { cache?: RequestCache }]
    const [secondUrl] = fetchMock.mock.calls[1] as [string, RequestInit & { cache?: RequestCache }]
    const [thirdUrl] = fetchMock.mock.calls[2] as [string, RequestInit & { cache?: RequestCache }]
    expect(firstUrl).toBe('https://example.test/model.glb')
    expect(secondUrl).toBe('https://example.test/model.glb?_r=1')
    expect(thirdUrl).toBe('https://example.test/model.glb?_r=2')
    expect((fetchMock.mock.calls[1] as unknown[])[1]).toMatchObject({ cache: 'reload' })
  })
})
