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
      title: "Dinoraul's Archelon",
      author: "SammyTheCitipati (Dinoraul, Sketchfab)",
      url: "https://sketchfab.com/3d-models/dinorauls-archelon-9d395126f1f94855bb811394f090e964",
      accessedOn: '2026-11-29',
      bytes: 2027576,
      sha256: '02c92cd2bc85c0815a7faade99a0ebb66c747a835853850bab87315110bedd73',
    },
    runtime: {
      bytes: 2297468,
      sha256: '8a6d0a5d0af6d9741778ff8aabd7f621f8d2f63d14bb831dfc6870f965e116dc',
    },
    modifications: [
      "Used the CC BY 4.0 source directly; the licence permits modification and redistribution with attribution recorded here and in the public credits.",
      "The autoconverted GLB shipped an unused armature and no source actions; the armature was discarded destructively under the project replace-with-project-morph strategy, freezing the reviewed gliding bind pose as the exhibit pose.",
      "Materials shipped explicit metallicFactor 0, so no metallic patch was needed (verified by GLB JSON inspection before normalization).",
      "Reoriented the source body length axis (Blender Y) into the canonical X body axis and rescaled so the head-to-tail body length is 4.6 m; water habitat floats without grounding.",
      "The project flipper-swim Idle adds the only motion (recorded as a project-authored replacement).",
    ],
  },
  derivedImagesGeneratedOn: '2026-11-29',
  thumbnailDerivation: {
    ...recomposedCollectionThumbnailDerivation,
    generatedOn: '2026-11-29',
  },
  backgrounds: {
    landscape: {
      source: reviewedBackgroundSources.plesiosaurus.landscape,
      runtime: {
        bytes: 42220,
        sha256: '36cc7edcf6f34366420c7fe98ed064656cd265377fb18829e385124d53c3db9f',
      },
      runtimeModifications: [
        "Reused the already-reviewed project-authored plesiosaurus Jurassic shallow-sea background without modification; its clear blue-green water matches Archelon's open inland-sea habitat, and the parent-facing note records the era as an artistic setting (Archelon is Late Cretaceous, the scene originally Jurassic).",
      ],
    },
    portrait: {
      source: reviewedBackgroundSources.plesiosaurus.portrait,
      runtime: {
        bytes: 62060,
        sha256: 'a36bdf51a3f4ccb72f6c9f97bf13fef2de1c62af6ebd531b0567667fc001986e',
      },
      runtimeModifications: [
        "Reused the already-reviewed project-authored plesiosaurus portrait background without modification.",
      ],
    },
  },
  poster: {
    bytes: 22244,
    sha256: '1e916af7dff28c8a6c28a98743cc813a61aff4f1c33edf4883017b2c1d26e7f1',
  },
  posterPortrait: {
    bytes: 16798,
    sha256: '84e3f18a9b87fc36547986182d848fb7cac6658bfe6432f01beef94847a5e1d7',
  },
  thumbnail: {
    bytes: 14004,
    sha256: '154d5c513d9a883ff920211bc51278b78a69aae6a2b655a1d1a466eaa88f8c5f',
  },
  narration: {
    generatedOn: '2026-11-29',
    script: "这是古海龟，它像一艘慢慢游动的大船，两只宽宽的前鳍肢像船桨一样划水。它是人们发现过的最大的海龟，比今天的海龟大得多。",
    bytes: 126764,
    sha256: 'cb4cde850c878c96b3862e19de9313ca32618a99f2610c3a1e52d239b08f7f40',
  },
})

export const provenance = [
  ...baseProvenance,
  createReviewedEnglishNarrationProvenance('archelon', en),
] as const
