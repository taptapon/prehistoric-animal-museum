import type { AnimalContentEn } from '../../types'

export const en = {
  name: 'Deinonychus',
  classificationLabel: 'Early Cretaceous feathered theropod (Dromaeosauridae)',
  visibleFeature:
    'Look at the big, curved claw on each foot. When it walks, Deinonychus lifts that claw up high so it never touches the ground.',
  narration: {
    sentences: [
      'This is Deinonychus, a quick hunter covered in feathers, with a long stiff tail for balance.',
      'Each foot has one big curved claw that lifts up high to stay sharp while walking.',
    ],
    pronunciation: [
      { text: 'Deinonychus', reading: '/daɪˈnɒn.ɪ.kəs/' },
      { text: 'feathers', reading: '/ˈfeð.əz/' },
      { text: 'balance', reading: '/ˈbæl.əns/' },
    ],
  },
  facts: {
    period: 'Early Cretaceous (about 115 million years ago)',
    discoveryRegions: [
      'Montana and Wyoming, USA (Cloverly Formation)',
      'Oklahoma, USA (Antlers Formation)',
    ],
    size: {
      kind: 'body-length',
      minMeters: 2.5,
      maxMeters: 3.4,
    },
    diet: 'carnivore',
  },
  parentClassificationNote:
    'Deinonychus (Deinonychus antirrhopus) is a dromaeosaurid theropod dinosaur that lived during the Early Cretaceous, over one hundred million years ago. According to Wikipedia, adults reached up to about 3.4 metres long; fossils come from the Cloverly Formation of Montana and Wyoming and the Antlers Formation of Oklahoma, USA. This exhibit shows the animal with feathers. Deinonychus itself left no feather impressions, but several of its close dromaeosaurid relatives (such as Velociraptor) have clear fossil evidence of modern bird-style feathers, so scientists broadly accept that Deinonychus was feathered too; the feather colours here are artistic imagination with no fossil basis. Its signature feature is the sickle-shaped claw on the second toe of each foot — how exactly that claw was used (kicking, pinning prey, or climbing) is still discussed by scientists. The exhibit background reuses the museum-reviewed riverside wet-woodland scene (originally painted for Baryonyx), close to its woodland habitat, as an artistic setting.',
  sources: [
    {
      title: 'Deinonychus — Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Deinonychus',
      accessedOn: '2026-11-29',
    },
  ],
  editorial: {
    uncertaintyNotes: [
      'No feather impressions are known from Deinonychus itself; this exhibit follows the feather evidence from its dromaeosaurid relatives, and the feather colours are artistic imagination.',
      'The function of the sickle-shaped second-toe claw (kicking, pinning, or climbing) is still discussed; child-facing facts keep only the uncontroversial feature of a liftable, curved claw.',
      'Age estimates for the formations vary between about 115 and 108 million years; this exhibit uses the conservative figure of about 115 million years.',
      'The exhibit background reuses the museum-reviewed riverside wet-woodland scene; it matches the habitat but is an artistic setting, not a literal site reconstruction.',
    ],
    editedBy: 'Prehistoric Animal Museum candidate research',
    reviewedBy: 'jianghong (product owner)',
    reviewedOn: '2026-11-29',
  },
} satisfies AnimalContentEn
