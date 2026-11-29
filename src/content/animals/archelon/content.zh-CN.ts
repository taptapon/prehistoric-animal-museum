import type { AnimalContentZhCN } from '../../types'

export const zhCN = {
  name: '古海龟',
  classificationLabel: '晚白垩世巨型海龟（原海龟科）',
  visibleFeature:
    '看看它两只又宽又扁的前鳍肢，就像两支大船桨，帮它在海里慢慢地划水。',
  narration: {
    sentences: [
      '这是古海龟，它像一艘慢慢游动的大船，两只宽宽的前鳍肢像船桨一样划水。',
      '它是人们发现过的最大的海龟，比今天的海龟大得多。',
    ],
    pronunciation: [
      { text: '古海龟', reading: 'gǔ hǎi guī' },
      { text: '鳍肢', reading: 'qí zhī' },
      { text: '划水', reading: 'huá shuǐ' },
    ],
  },
  facts: {
    period: '晚白垩世（约8000万至7400万年前）',
    discoveryRegions: [
      '美国南达科他州等地（Pierre Shale 页岩，古代内海沉积）',
    ],
    size: {
      kind: 'body-length',
      minMeters: 3.0,
      maxMeters: 4.6,
    },
    diet: 'carnivore',
  },
  parentClassificationNote:
    '古海龟（Archelon ischyros）是已发现的最大海龟——据维基百科记录，最大标本从头到尾长约 4.6 米、体重约 2.2 至 3.2 吨，生活在约 8000 万至 7400 万年前的晚白垩世北美洲内海（今天美国南达科他州一带的 Pierre Shale 地层）。它的背甲是革质的，不像今天大多数海龟那样有硬壳。它特别弯曲的喙适合压碎猎物，科学家认为它主要吃带硬壳的甲壳动物和软体动物，游到近水面时也可能吃水母、乌贼等——这些食谱推断尚有讨论。本展位按体长约 4.6 米的最大标本展示；展位背景复用了馆内已审的浅海场景图（原为蛇颈龙绘制），时代与地点均为艺术化处理。',
  sources: [
    {
      title: 'Archelon — Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Archelon',
      accessedOn: '2026-11-29',
    },
  ],
  editorial: {
    uncertaintyNotes: [
      '古海龟的食性是根据喙部形态做出的推断（压碎硬壳猎物为主，也可能捕食近水面动物），具体食谱学界仍有讨论；儿童事实层只写"吃肉"。',
      '原海龟科（Protostegidae）与现生海龟的亲缘关系仍无定论，曾被认为是现生革龟的近亲，现在多认为是独立演化的支系。',
      '本展位按已发现的最大标本（约 4.6 米）展示；不是每只古海龟都长这么大。',
      '展位背景复用已审的浅海场景图（原为蛇颈龙绘制），与古海龟的白垩纪内海生境相近，属艺术化场景处理。',
    ],
    editedBy: 'Prehistoric Animal Museum candidate research',
    reviewedBy: 'jianghong（产品负责人）',
    reviewedOn: '2026-11-29',
  },
} satisfies AnimalContentZhCN
