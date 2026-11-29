import type { AnimalContentEn } from '../../types'

export const en = {
  name: 'Archelon',
  classificationLabel: 'Late Cretaceous giant sea turtle (Protostegidae)',
  visibleFeature:
    'Look at its two wide, flat front flippers — like two big boat paddles that row it slowly through the sea.',
  narration: {
    sentences: [
      'This is Archelon, a giant sea turtle that paddled through warm seas with wide, wing-like flippers.',
      'It is the biggest sea turtle ever found, far bigger than any turtle swimming today.',
    ],
    pronunciation: [
      { text: 'Archelon', reading: '/ˈɑː.kɪ.lɒn/' },
      { text: 'flippers', reading: '/ˈflɪp.əz/' },
      { text: 'paddled', reading: '/ˈpæd.əld/' },
    ],
  },
  facts: {
    period: 'Late Cretaceous (about 80–74 million years ago)',
    discoveryRegions: [
      'South Dakota, USA (Pierre Shale, deposits of an ancient inland sea)',
    ],
    size: {
      kind: 'body-length',
      minMeters: 3.0,
      maxMeters: 4.6,
    },
    diet: 'carnivore',
  },
  parentClassificationNote:
    'Archelon (Archelon ischyros) is the largest turtle ever documented — according to Wikipedia, the biggest specimen measured about 4.6 metres from head to tail and weighed roughly 2.2 to 3.2 tonnes. It lived in the Late Cretaceous (Campanian, about 80 to 74 million years ago) in the inland sea of North America, and is known from the Pierre Shale of South Dakota, USA. Its carapace was leathery rather than the hard shell of most sea turtles alive today. Its especially hooked beak was suited to crushing, so scientists think it mainly ate hard-shelled crustaceans and molluscs, and may also have taken jellyfish, squid and other animals near the surface — though the exact diet is still discussed. This exhibit presents the largest recorded size of about 4.6 metres; the exhibit background reuses the museum-reviewed shallow-sea scene (originally painted for Plesiosaurus), with the era and place treated artistically.',
  sources: [
    {
      title: 'Archelon — Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Archelon',
      accessedOn: '2026-11-29',
    },
  ],
  editorial: {
    uncertaintyNotes: [
      'Archelon\'s diet is inferred from its beak shape (mainly crushing hard-shelled prey, possibly also catching animals near the surface); the exact diet is still discussed, and child-facing facts say only that it ate meat.',
      'The relationship of Protostegidae to living sea turtles remains unsettled; it was once thought to be the leatherback\'s closest relative but is now widely treated as a separate lineage.',
      'This exhibit shows the largest recorded specimen (about 4.6 metres); not every Archelon grew this big.',
      'The exhibit background reuses the museum-reviewed shallow-sea scene (originally painted for Plesiosaurus); it matches the habitat but the era and place are an artistic setting.',
    ],
    editedBy: 'Prehistoric Animal Museum candidate research',
    reviewedBy: 'jianghong (product owner)',
    reviewedOn: '2026-11-29',
  },
} satisfies AnimalContentEn
