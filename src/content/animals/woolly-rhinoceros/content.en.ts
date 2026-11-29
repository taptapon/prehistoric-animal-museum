import type { AnimalContentEn } from '../../types'

export const en = {
  name: 'Woolly rhinoceros',
  classificationLabel: 'Ice Age rhinoceros of the Pleistocene (Rhinocerotidae)',
  visibleFeature:
    'Look at its two nose horns — the front one is long and flat, like a big snow-sweeping blade.',
  narration: {
    sentences: [
      'This is the woolly rhinoceros, wearing a thick fur coat on the cold Ice Age plains.',
      'Its long flat front horn swept snow aside to reach the grass hiding underneath.',
    ],
    pronunciation: [
      { text: 'rhinoceros', reading: '/raɪˈnɒs.ər.əs/' },
      { text: 'woolly', reading: '/ˈwʊl.i/' },
      { text: 'horn', reading: '/hɔːn/' },
    ],
  },
  facts: {
    period: 'Pleistocene (disappeared about 14,000 years ago)',
    discoveryRegions: [
      'Northern Eurasian steppe and tundra, from Europe to Siberia',
      'Well-preserved specimens found frozen in permafrost',
    ],
    size: {
      kind: 'body-length',
      minMeters: 3.0,
      maxMeters: 4.0,
    },
    diet: 'herbivore',
  },
  parentClassificationNote:
    'The woolly rhinoceros (Coelodonta antiquitatis) was a giant rhinoceros of the Ice Age, a flagship member of the "mammoth steppe" fauna alongside the woolly mammoth. According to Wikipedia, it was comparable in size to the largest living rhinoceros (the white rhinoceros), covered in long thick hair with a massive shoulder hump, and grazed on the herbs of the steppe; it ranged across northern Eurasia from Europe to Siberia. Well-preserved frozen carcasses, bones and cave paintings record the species. As the last Ice Age ended and the climate warmed, its range contracted towards Siberia, with the youngest reliable records about 14,000 years old. This exhibit shows the animal in its natural head-down grazing pose; the exhibit background reuses the museum-reviewed mammoth ice-plain scene (its fourth reuse) — the two animals really did live side by side, so the pairing fits well.',
  sources: [
    {
      title: 'Woolly rhinoceros — Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Woolly_rhinoceros',
      accessedOn: '2026-11-29',
    },
  ],
  editorial: {
    uncertaintyNotes: [
      'Size figures differ slightly between publications; Wikipedia compares it to the living white rhinoceros (about 3.2–4.2 metres long), and this exhibit quotes a conservative 3.0–4.0 metre range.',
      'The exact use of the nose horns (snow sweeping, display, or mating contests) is inferred from wear marks and remains discussed.',
      'Claims of later survival past the end-Pleistocene extinction are not firmly established; this exhibit uses the conservative figure of about 14,000 years ago.',
      'The exhibit background reuses the museum-reviewed mammoth ice-plain scene; the woolly rhinoceros and the mammoth really shared the Pleistocene Eurasian steppe, though the scene remains an artistic setting.',
    ],
    editedBy: 'Prehistoric Animal Museum candidate research',
    reviewedBy: 'jianghong (product owner)',
    reviewedOn: '2026-11-29',
  },
} satisfies AnimalContentEn
