import {
  createPublishedAssetProvenance,
  createReviewedEnglishNarrationProvenance,
  recomposedCollectionThumbnailDerivation,
  reviewedBackgroundSources,
} from '../../provenance-helpers'
import { en } from './content.en'
import { zhCN } from './content.zh-CN'

const baseProvenance = createPublishedAssetProvenance({
  animalName: zhCN.name,
  model: {
    source: {
      title: "Deinonychus Antirrhopus",
      author: "nobilishornet (Sketchfab user)",
      url: "https://sketchfab.com/3d-models/deinonychus-antirrhopus-4b67ff756db84eb3bf063b66d0adaf90",
      accessedOn: '2026-11-29',
      bytes: 5746128,
      sha256: 'c6cd417ee58caf350ed64c76eb77065fd69e204469672a5430d7e25e8500be50',
    },
    runtime: {
      bytes: 6084768,
      sha256: '77cd5333beb8fd76ed949bbef92780b0121c797aca48757902e138825807bf27',
    },
    modifications: [
      "Used the CC BY 4.0 source directly; the licence permits modification and redistribution with attribution recorded here and in the public credits.",
      "The autoconverted GLB shipped one armature and one source animation (Take 001); both were discarded destructively under the project replace-with-project-morph strategy, freezing the reviewed running bind pose as the exhibit pose (recorded per the tiger precedent).",
      "The Sketchfab lambert1 material shipped no explicit metallicFactor (glTF default 1.0), which rendered as a black silhouette under scene reflections; the GLB JSON chunk was patched post-normalization to metallicFactor 0 while keeping the authored roughness 0.755 (hippopotamus-case recipe).",
      "Reoriented the source body length axis (Blender Y) into the canonical X body axis and rescaled it to the museum target length of 3.2 m, grounded for a land exhibit.",
      "The feathered reconstruction follows the feather evidence from dromaeosaurid relatives; colours are artistic, recorded in the parent-facing notes.",
    ],
  },
  derivedImagesGeneratedOn: '2026-11-29',
  thumbnailDerivation: {
    ...recomposedCollectionThumbnailDerivation,
    generatedOn: '2026-11-29',
  },
  backgrounds: {
    landscape: {
      source: reviewedBackgroundSources.baryonyx.landscape,
      runtime: {
        bytes: 854516,
        sha256: '1b5ebdeff9a75fae21d0fe3c43102b0d5a73849add10b95b997567c0a49aa2a4',
      },
      runtimeModifications: [
        "Reused the already-reviewed project-authored baryonyx riverside wet-woodland background without modification; its river mud, ferns and water pools match the feathered hunter's woodland habitat, and the parent-facing note records the scene as an artistic setting.",
      ],
    },
    portrait: {
      source: reviewedBackgroundSources.baryonyx.portrait,
      runtime: {
        bytes: 728982,
        sha256: 'e9d80b3bfe9aefc2ea93c2d3e2f909079e2ba1b25f1efee7cc1cf31f63a0ca85',
      },
      runtimeModifications: [
        "Reused the already-reviewed project-authored baryonyx portrait background without modification.",
      ],
    },
  },
  poster: {
    bytes: 210492,
    sha256: 'd90daa1943f766f71181e7b5af02c3cc42c2a1519c97b971916396bc64880d67',
  },
  posterPortrait: {
    bytes: 86858,
    sha256: 'f85c3ff8bb141157167a57324de05231a82d22d4614a27796924a7d77eb4d06c',
  },
  thumbnail: {
    bytes: 99104,
    sha256: '460c066c7a0c9627c3b668ff149b40c9d1df31e537d9ba2a96daf86da8918dd2',
  },
  narration: {
    generatedOn: '2026-11-29',
    script: "这是恐爪龙，它披着羽毛，跑起来又快又轻，尾巴直直地伸在后面。它每只脚上都有一把弯弯的大爪子，走路时会把爪子翘起来。",
    bytes: 123164,
    sha256: '821e9b599470484c9bf187af02943af5810c5193bb15e65c72383137ae8c2ad5',
  },
})

export const provenance = [
  ...baseProvenance,
  createReviewedEnglishNarrationProvenance('deinonychus', en),
] as const
