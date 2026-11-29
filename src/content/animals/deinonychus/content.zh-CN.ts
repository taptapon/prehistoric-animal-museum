import type { AnimalContentZhCN } from '../../types'

export const zhCN = {
  name: '恐爪龙',
  classificationLabel: '早白垩世有羽兽脚类恐龙（驰龙科）',
  visibleFeature:
    '看看它脚上那把又大又弯的爪子，走路的时候，它会把这把爪子翘得高高的，不让它碰到地面。',
  narration: {
    sentences: [
      '这是恐爪龙，它披着羽毛，跑起来又快又轻，尾巴直直地伸在后面。',
      '它每只脚上都有一把弯弯的大爪子，走路时会把爪子翘起来。',
    ],
    pronunciation: [
      { text: '恐爪龙', reading: 'kǒng zhǎo lóng' },
      { text: '爪子', reading: 'zhuǎ zi' },
      { text: '平衡', reading: 'píng héng' },
    ],
  },
  facts: {
    period: '早白垩世（约1.15亿年前）',
    discoveryRegions: [
      '美国蒙大拿州和怀俄明州（Cloverly 组）',
      '美国俄克拉荷马州（Antlers 组）',
    ],
    size: {
      kind: 'body-length',
      minMeters: 2.5,
      maxMeters: 3.4,
    },
    diet: 'carnivore',
  },
  parentClassificationNote:
    '恐爪龙（Deinonychus antirrhopus）是驰龙科的兽脚类恐龙，生活在一亿多年前的早白垩世。据维基百科记录，它的成年个体最长约 3.4 米，化石出土于美国蒙大拿、怀俄明（Cloverly 组）和俄克拉荷马（Antlers 组）。本展位的模型复原了羽毛——恐爪龙本身没有留下羽毛印痕，但它的近亲（如伶盗龙等多个驰龙类）有清晰的现代鸟式羽毛化石证据，所以科学界普遍认为恐爪龙也披有羽毛；羽毛的颜色是艺术想象，没有化石依据。它脚上第二趾的镰刀状大爪是它的标志性特征，这把爪子具体怎么用（踢刺、踩住猎物还是攀爬挂钩），学界仍有讨论。展位背景复用了馆内已审的河畔丛林场景图（原为重爪龙绘制），与它的森林生境相近，属于艺术化场景处理。',
  sources: [
    {
      title: 'Deinonychus — Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Deinonychus',
      accessedOn: '2026-11-29',
    },
  ],
  editorial: {
    uncertaintyNotes: [
      '恐爪龙自身的化石没有保存羽毛印痕；本展位按其近亲驰龙类的羽毛证据做有羽复原，羽毛颜色为艺术想象。',
      '镰刀状第二趾爪的功能（踢刺、踩踏固定还是攀爬挂钩）在学界仍有讨论；儿童事实层只保留"它有一把可翘起的大弯爪"这一无争议特征。',
      '标本所属地层的年代测定存在不同区间（约 1.15 亿至 1.08 亿年前），本展位采用约 1.15 亿年前的保守表述。',
      '展位背景复用已审的河畔丛林场景图，与恐爪龙的生境相近，属艺术化场景处理，而非具体地点的写实复原。',
    ],
    editedBy: 'Prehistoric Animal Museum candidate research',
    reviewedBy: 'jianghong（产品负责人）',
    reviewedOn: '2026-11-29',
  },
} satisfies AnimalContentZhCN
