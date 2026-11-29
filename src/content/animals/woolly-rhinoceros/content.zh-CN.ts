import type { AnimalContentZhCN } from '../../types'

export const zhCN = {
  name: '披毛犀',
  classificationLabel: '更新世冰河期犀牛（犀科）',
  visibleFeature:
    '看看它鼻子上那两只角，前面那只又扁又长，像一把扫雪的大刀。',
  narration: {
    sentences: [
      '这是披毛犀，它披着厚厚的毛皮大衣，和猛犸象一起生活在冰河时期。',
      '它鼻子上的长角又扁又长，能扫开积雪，找到下面藏着的青草。',
    ],
    pronunciation: [
      { text: '披毛犀', reading: 'pī máo xī' },
      { text: '犀牛', reading: 'xī niú' },
      { text: '猛犸象', reading: 'měng mǎ xiàng' },
    ],
  },
  facts: {
    period: '更新世（约1万4千年前绝迹）',
    discoveryRegions: [
      '欧亚大陆北部草原与苔原（欧洲到西伯利亚）',
      '冻土中发现过保存完好的标本',
    ],
    size: {
      kind: 'body-length',
      minMeters: 3.0,
      maxMeters: 4.0,
    },
    diet: 'herbivore',
  },
  parentClassificationNote:
    '披毛犀（Coelodonta antiquitatis）是更新世冰河期的巨型犀牛，与猛犸象同为"猛犸草原"动物群的代表。据维基百科记录，它的体型与现存最大的犀牛（白犀）相当，全身覆盖厚长的毛发，肩膀上有高高的驼峰，以草原上的草本植物为食；它的分布范围从欧洲一直延伸到西伯利亚，冻土中多次发现保存完好的标本和洞窟壁画记录。随着末次冰期结束、气候变暖，它的分布区向西伯利亚收缩，最年轻的可靠记录约距今 1 万 4 千年。本展位展示它低头吃草的休息姿态；展位背景复用了馆内已审的猛犸象冰原场景图（第 4 次复用），两者本就同域共生，场景匹配度高。',
  sources: [
    {
      title: 'Woolly rhinoceros — Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Woolly_rhinoceros',
      accessedOn: '2026-11-29',
    },
  ],
  editorial: {
    uncertaintyNotes: [
      '披毛犀的具体体型数字在不同文献中略有差异；维基百科将其与现存白犀对比（白犀体长约 3.2 至 4.2 米），本展位取 3.0 至 4.0 米的保守区间。',
      '鼻角的具体用途（扫雪觅食、展示还是求偶竞争）是根据角的磨损痕迹做出的推断，学界仍有讨论。',
      '曾有疑似早于末次冰期末的残余记录，但尚不确凿；本展位采用"约 1 万 4 千年前绝迹"的保守表述。',
      '展位背景复用已审的猛犸象冰原场景图；披毛犀与猛犸象在更新世欧亚草原同域共生，场景匹配度高，仍属艺术化场景处理。',
    ],
    editedBy: 'Prehistoric Animal Museum candidate research',
    reviewedBy: 'jianghong（产品负责人）',
    reviewedOn: '2026-11-29',
  },
} satisfies AnimalContentZhCN
