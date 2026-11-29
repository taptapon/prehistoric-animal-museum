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
      title: "Woolly rhinoceros (Шерстистый носорог)",
      author: "anton890304 (Sketchfab user)",
      url: "https://sketchfab.com/3d-models/woolly-rhinoceros-cf443511035a47efbdad0ce0d1aac6d8",
      accessedOn: '2026-11-29',
      bytes: 1880540,
      sha256: '5f7c6674c09e8d5dc0e4230b3f66effc36f5bc0997e5332289d2ba5c05df5404',
    },
    runtime: {
      bytes: 2410324,
      sha256: 'a146bd8751b10e5b9869b7c17c677debc9c3270163b16acc02a18c2af55a6184',
    },
    modifications: [
      "Used the CC BY 4.0 source directly; the licence permits modification and redistribution with attribution recorded here and in the public credits.",
      "The source is a static mesh with no rig and no actions; the reviewed head-down grazing pose was baked directly and animation replaced by the project morph Idle (recorded as a project-authored replacement).",
      "Materials shipped explicit metallicFactor 0, so no metallic patch was needed (verified by GLB JSON inspection before normalization).",
      "Reoriented the source body length axis (Blender X) into the canonical X body axis and rescaled it to the museum target length of 3.4 m, grounded for a land exhibit.",
    ],
  },
  derivedImagesGeneratedOn: '2026-11-29',
  thumbnailDerivation: {
    ...recomposedCollectionThumbnailDerivation,
    generatedOn: '2026-11-29',
  },
  backgrounds: {
    landscape: {
      source: reviewedBackgroundSources.mammoth.landscape,
      runtime: {
        bytes: 420388,
        sha256: '2b23ceaf9e6b7f6d270dcb327254f5be27fb764fc2a845c627fa928aa3c01eb4',
      },
      runtimeModifications: [
        "Reused the already-reviewed project-authored mammoth ice-plain background without modification (fourth reuse); the woolly rhinoceros shared the Pleistocene mammoth steppe with the mammoth, so the pairing is habitat-faithful, recorded as an artistic setting in the parent-facing notes.",
      ],
    },
    portrait: {
      source: reviewedBackgroundSources.mammoth.portrait,
      runtime: {
        bytes: 268126,
        sha256: '3b5e795c4abe470c1ca0cfba9d7834397080b76cb261e2ea1d3f1757f0482335',
      },
      runtimeModifications: [
        "Reused the already-reviewed project-authored mammoth portrait background without modification.",
      ],
    },
  },
  poster: {
    bytes: 125826,
    sha256: '95249fe90f3abc1f009b6d12a8139f678645dbbfa18051cf03aef014d1afc9c4',
  },
  posterPortrait: {
    bytes: 56948,
    sha256: '937e62634b1d63a8263ae6648af6d759f031ed1e078d32bc5f24933482428a03',
  },
  thumbnail: {
    bytes: 50418,
    sha256: 'c7a24e3d6b67c2de318572520cb222da6168ecca24a965d92d7757bb4a1e07b6',
  },
  narration: {
    generatedOn: '2026-11-29',
    script: "这是披毛犀，它披着厚厚的毛皮大衣，和猛犸象一起生活在冰河时期。它鼻子上的长角又扁又长，能扫开积雪，找到下面藏着的青草。",
    bytes: 134204,
    sha256: '5cf4386ec953bc4bdf9a910904fc9caff8fad96d447cef521b67eb7a98bbc1bf',
  },
})

export const provenance = [
  ...baseProvenance,
  createReviewedEnglishNarrationProvenance('woolly-rhinoceros', en),
] as const
