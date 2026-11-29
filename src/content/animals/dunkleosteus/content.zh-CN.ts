import type { AnimalContentZhCN } from '../../types'

export const zhCN = {
  name: '邓氏鱼',
  classificationLabel: '晚泥盆世盾皮鱼类（节甲鱼类）',
  visibleFeature:
    '看看它头上包着的深色骨板，一圈圈接缝就像盔甲的护片，嘴里还有锋利的骨板"牙齿"。',
  narration: {
    sentences: [
      '这是邓氏鱼，它的头上包着坚硬的骨板盔甲，像戴着一顶石头做的大头盔。',
      '它没有真正的牙齿，嘴里是两片锋利骨板，像一把大剪刀。',
    ],
    pronunciation: [
      { text: '邓氏鱼', reading: 'dèng shì yú' },
      { text: '骨板', reading: 'gǔ bǎn' },
      { text: '盔甲', reading: 'kuī jiǎ' },
    ],
  },
  facts: {
    period: '晚泥盆世（约3.82亿至3.58亿年前）',
    discoveryRegions: [
      '美国（克利夫兰自然历史博物馆藏有最大种 D. terrelli 化石）',
      '加拿大、波兰、比利时、摩洛哥、俄罗斯、拉脱维亚',
    ],
    size: {
      kind: 'body-length',
      minMeters: 4.0,
      maxMeters: 6.0,
    },
    diet: 'carnivore',
  },
  parentClassificationNote:
    '邓氏鱼（Dunkleosteus）是泥盆纪晚期的盾皮鱼类，属节甲鱼类，是最早的脊椎动物顶级捕食者之一。据维基百科记录，它生活在约 3.82 亿至 3.58 亿年前的开放海域，化石发现于美国、加拿大、波兰、比利时、摩洛哥、俄罗斯和拉脱维亚；最大的知名种 D. terrelli 的化石（头甲与躯甲）由克利夫兰自然历史博物馆收藏。它没有真正的牙齿，而是用两片可自我磨锐的骨质刃板切碎猎物。它的身体后部没有保存为化石，体长只能靠头甲尺寸推算：不同方法给出的最大标本体长估算从约 4.1 米到 10 米不等（2020 年代的研究趋向更保守的 4 至 6 米），本展位取约 5 米的中等保守值展示。',
  sources: [
    {
      title: 'Dunkleosteus — Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Dunkleosteus',
      accessedOn: '2026-11-29',
    },
  ],
  editorial: {
    uncertaintyNotes: [
      '邓氏鱼只有头甲和躯甲常保存为化石，身体后部形状未知；体长估算因方法不同差异很大（4.1 至 10 米），本展位取约 5 米的保守中等值，家长面已注明。',
      '邓氏鱼属内多个种的 validity 仍有讨论；本展位聚焦最大且最知名的 D. terrelli 形象。',
      '它"自我磨锐的骨刃"咬合力数值在不同研究中有差异；儿童事实层只保留"骨板当牙齿用"这一广泛接受的特征。',
      '展位背景复用已审的开放大陆架深海场景图（原为巨齿鲨绘制），泥盆纪开放海域与图中的开阔深海氛围相近，时代与地点均为艺术化处理。',
    ],
    editedBy: 'Prehistoric Animal Museum candidate research',
    reviewedBy: 'jianghong（产品负责人）',
    reviewedOn: '2026-11-29',
  },
} satisfies AnimalContentZhCN
