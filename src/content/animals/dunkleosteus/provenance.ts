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
      title: "Dinoraul's Dunkleosteus 1",
      author: "SammyTheCitipati (Dinoraul, Sketchfab)",
      url: "https://sketchfab.com/3d-models/dinorauls-dunkleosteus-1-739986a8369a49a0a789a6f95a459562",
      accessedOn: '2026-11-29',
      bytes: 4167868,
      sha256: 'f2fed903852c8e2f3b6372a4c7e93a18d319803539b760efaa372709ebb303b1',
    },
    runtime: {
      bytes: 5145180,
      sha256: '3f70e8de3e50274331ac1def034fdb7b84e4a7ee5bc6d8cc1732fa882f60cf67',
    },
    modifications: [
      "Used the CC BY 4.0 source directly; the licence permits modification and redistribution with attribution recorded here and in the public credits.",
      "The autoconverted GLB shipped an unused armature and no source actions; the armature was discarded destructively under the project replace-with-project-morph strategy, freezing the reviewed gliding bind pose as the exhibit pose.",
      "Materials shipped explicit metallicFactor 0, so no metallic patch was needed (verified by GLB JSON inspection before normalization).",
      "Reoriented the source body length axis (Blender Y) into the canonical X body axis and rescaled it to a conservative mid-range museum target length of 5.0 m; water habitat floats without grounding.",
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
      source: reviewedBackgroundSources.megalodon.landscape,
      runtime: {
        bytes: 72840,
        sha256: 'aa657ffb445db3e9a8994575191f4c1f1f4d0d780ee75b52d3d340c2114cfb77',
      },
      runtimeModifications: [
        "Reused the already-reviewed project-authored megalodon open continental-shelf background without modification; its broad open blue water matches Dunkleosteus's pelagic Devonian habitat, and the parent-facing note records the era as an artistic setting (Dunkleosteus is Devonian, the scene originally Neogene).",
      ],
    },
    portrait: {
      source: reviewedBackgroundSources.megalodon.portrait,
      runtime: {
        bytes: 43944,
        sha256: '55cd036d199a4acf6fdda4094da805bc948a6e0207b33a121f8434374e0169e6',
      },
      runtimeModifications: [
        "Reused the already-reviewed project-authored megalodon portrait background without modification.",
      ],
    },
  },
  poster: {
    bytes: 33372,
    sha256: 'f78f70936106be2f05f3568af393d9da9be42fc304dce6d3e2cf347562f822bb',
  },
  posterPortrait: {
    bytes: 14932,
    sha256: '80225a63aad50cbbea10207ba0509fb3d3933703fd7c599fa360f20d0c8b0553',
  },
  thumbnail: {
    bytes: 24372,
    sha256: '6ff19d6eb43bde3ce779dd2e6e9bca01e0e6da58b4ab1eef477062cd77da0837',
  },
  narration: {
    generatedOn: '2026-11-29',
    script: "这是邓氏鱼，它的头上包着坚硬的骨板盔甲，像戴着一顶石头做的大头盔。它没有真正的牙齿，嘴里是两片锋利骨板，像一把大剪刀。",
    bytes: 125084,
    sha256: '53d828d001e3cbcc9dd51deea379d3115d453118eea146cd874a722baa598a02',
  },
})

export const provenance = [
  ...baseProvenance,
  createReviewedEnglishNarrationProvenance('dunkleosteus', en),
] as const
