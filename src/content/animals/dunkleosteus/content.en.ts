import type { AnimalContentEn } from '../../types'

export const en = {
  name: 'Dunkleosteus',
  classificationLabel: 'Late Devonian placoderm fish (Arthrodira)',
  visibleFeature:
    'Look at the dark bony plates wrapping its head — the seams meet like armour pieces, and inside its mouth are sharp blade-plates instead of teeth.',
  narration: {
    sentences: [
      'This is Dunkleosteus, an armoured fish wearing hard bony plates like a giant helmet.',
      'It had no true teeth, just two sharp bony blades that cut like self-sharpening scissors.',
    ],
    pronunciation: [
      { text: 'Dunkleosteus', reading: '/ˌdʌŋ.kəlˈɒs.ti.əs/' },
      { text: 'armoured', reading: '/ˈɑː.məd/' },
      { text: 'blades', reading: '/bleɪdz/' },
    ],
  },
  facts: {
    period: 'Late Devonian (about 382–358 million years ago)',
    discoveryRegions: [
      'USA (the largest species D. terrelli is held at the Cleveland Museum of Natural History)',
      'Canada, Poland, Belgium, Morocco, Russia and Latvia',
    ],
    size: {
      kind: 'body-length',
      minMeters: 4.0,
      maxMeters: 6.0,
    },
    diet: 'carnivore',
  },
  parentClassificationNote:
    'Dunkleosteus is a placoderm ("plate-skinned") fish of the arthrodire group from the Late Devonian, about 382 to 358 million years ago — one of the first vertebrate apex predators on Earth. According to Wikipedia, it swam in open waters and its fossils have been found in the USA, Canada, Poland, Belgium, Morocco, Russia and Latvia; the largest and best-known species, D. terrelli, is represented by head and trunk armour held at the Cleveland Museum of Natural History. It had no true teeth: instead it cut prey with two pairs of self-sharpening bony blades. Because the rear of its body is rarely preserved, its total length can only be estimated from the head armour: different methods give between about 4.1 and 10 metres for the largest specimen, with 2020s research favouring more conservative 4–6 metre figures. This exhibit presents a conservative mid-range length of about 5 metres.',
  sources: [
    {
      title: 'Dunkleosteus — Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Dunkleosteus',
      accessedOn: '2026-11-29',
    },
  ],
  editorial: {
    uncertaintyNotes: [
      'Only the head and trunk armour are commonly preserved; the shape of the rear body is unknown, so length estimates vary widely (about 4.1 to 10 metres). This exhibit uses a conservative mid-range figure of about 5 metres, noted here.',
      'The validity of several species within the genus Dunkleosteus is still discussed; this exhibit focuses on the largest and best-known species, D. terrelli.',
      'Bite-force figures for its self-sharpening bone blades differ between studies; child-facing facts keep only the widely accepted feature of blade-plates used like teeth.',
      'The exhibit background reuses the museum-reviewed open continental-shelf scene (originally painted for Megalodon); the open-sea mood matches, while the era and place are an artistic setting.',
    ],
    editedBy: 'Prehistoric Animal Museum candidate research',
    reviewedBy: 'jianghong (product owner)',
    reviewedOn: '2026-11-29',
  },
} satisfies AnimalContentEn
