/**
 * Anatomy explorer data. Each structure is shown in the interactive ear
 * explorer with a plain explanation and an advanced one, plus the symptoms
 * that can follow when it is affected by Ramsay Hunt syndrome.
 *
 * Reviewed against: NHS (shingles, vertigo, hearing loss), NINDS (Bell's
 * palsy), PubMed (Sweeney & Gilden reviews), Facial Palsy UK. Illustration
 * is simplified – proportions are not exact.
 */

export interface AnatomyStructure {
  id: string;
  name: string;
  group: 'outer' | 'middle' | 'inner' | 'nerve';
  /** True when this structure is commonly involved in Ramsay Hunt syndrome. */
  rhs: boolean;
  simple: string;
  advanced: string;
  symptoms: string[];
}

export const ANATOMY_STRUCTURES: AnatomyStructure[] = [
  {
    id: 'pinna',
    name: 'Pinna (outer ear)',
    group: 'outer',
    rhs: false,
    simple: 'The visible part of your ear. It collects sound and funnels it towards the ear canal.',
    advanced:
      'The auricle is a plate of elastic cartilage covered by skin. Its folds shape and localise sound before it reaches the canal. The ear canal skin is also where the RHS rash typically appears, because the facial nerve supplies sensation to part of it.',
    symptoms: ['Ear pain (often before the rash)', 'Rash around or in the ear'],
  },
  {
    id: 'ear-canal',
    name: 'Ear canal',
    group: 'outer',
    rhs: true,
    simple: 'The short tunnel that carries sound from the outside to your eardrum.',
    advanced:
      'The external acoustic meatus ends at the tympanic membrane. Its skin is innervated partly by the facial nerve (via the auricular branch of the vagus and the nervus intermedius) – which is why RHS blisters can appear here and why pain can be severe before any weakness is noticed.',
    symptoms: ['Ear pain', 'Blisters or rash in the canal', 'Feeling of fullness'],
  },
  {
    id: 'eardrum',
    name: 'Eardrum (tympanic membrane)',
    group: 'outer',
    rhs: false,
    simple: 'A thin, tightly stretched sheet that vibrates when sound waves hit it.',
    advanced:
      'The tympanic membrane converts airborne sound into mechanical vibration. It is the boundary between the outer and middle ear and transmits movement to the malleus handle attached to its centre.',
    symptoms: ['Sound seems muffled (if affected by middle-ear problems)'],
  },
  {
    id: 'malleus',
    name: 'Malleus (hammer)',
    group: 'middle',
    rhs: false,
    simple: 'The first of three tiny bones. It is attached to the eardrum and passes vibrations on.',
    advanced:
      'The malleus is the largest ossicle. Its handle moves with the eardrum and articulates with the incus at the incudomalleolar joint. Its tiny muscle (tensor tympani) tenses with loud sound as part of the acoustic reflex.',
    symptoms: [],
  },
  {
    id: 'incus',
    name: 'Incus (anvil)',
    group: 'middle',
    rhs: false,
    simple: 'The middle bone of the three. It passes vibrations from the hammer to the stirrup.',
    advanced:
      'The incus links malleus to stapes, acting as a lever that converts the larger, slower eardrum movement into smaller, forceful movement at the oval window – impedance matching between air and the fluid of the inner ear.',
    symptoms: [],
  },
  {
    id: 'stapes',
    name: 'Stapes (stirrup)',
    group: 'middle',
    rhs: false,
    simple: 'The smallest bone in your body. It rocks against the opening to the inner ear like a piston.',
    advanced:
      'The stapes footplate sits in the oval (vestibular) window and displaces cochlear fluid with each vibration. It is roughly 3 mm long – about the size of a grain of rice.',
    symptoms: [],
  },
  {
    id: 'eustachian-tube',
    name: 'Eustachian tube',
    group: 'middle',
    rhs: false,
    simple: 'A pressure-release pipe between the middle ear and the back of your nose. It pops when you swallow or yawn.',
    advanced:
      'The pharyngotympanic tube equalises middle-ear pressure with the nasopharynx. Dysfunction causes fullness and muffled hearing, usually from colds or allergy rather than from RHS itself.',
    symptoms: ['Feeling of fullness or popping (usually from other causes)'],
  },
  {
    id: 'middle-cavity',
    name: 'Middle-ear cavity',
    group: 'middle',
    rhs: true,
    simple: 'The air-filled room behind the eardrum where the three tiny bones live.',
    advanced:
      'The tympanic cavity contains the ossicles and the facial nerve as it passes through the facial canal (fallopian canal) between the inner ear and the eardrum. The nerve’s close neighbours here – chorda tympani branches and the geniculate ganglion region – are why taste changes and facial weakness often occur together.',
    symptoms: ['Facial weakness (nerve passes through here)', 'Altered taste (chorda tympani)'],
  },
  {
    id: 'cochlea',
    name: 'Cochlea',
    group: 'inner',
    rhs: true,
    simple: 'A spiral tube filled with fluid and tiny hair cells. It turns sound vibrations into nerve signals.',
    advanced:
      'The cochlea unrolls to about 35 mm. Sound-driven fluid waves deflect the basilar membrane, bending outer and inner hair cells; inner hair cells transduce the mechanical signal into neural impulses on the auditory nerve. In RHS, viral inflammation affecting the cochlear nerve or inner ear can cause sensorineural hearing loss and tinnitus, sometimes severe and sometimes permanent.',
    symptoms: ['Hearing loss (sensorineural)', 'Tinnitus'],
  },
  {
    id: 'semicircular-canals',
    name: 'Semicircular canals',
    group: 'inner',
    rhs: true,
    simple: 'Three looped tubes that detect rotation – like your head turning. They help you keep your balance.',
    advanced:
      'Three bony canals at right angles to each other house the semicircular ducts. Each ampulla contains a cupula that deflects with rotational acceleration, giving the brain three-dimensional rotation information. Inflammation here (vestibular neuritis-like) is a major cause of RHS vertigo.',
    symptoms: ['Vertigo', 'Dizziness', 'Difficulty walking safely'],
  },
  {
    id: 'vestibule',
    name: 'Vestibule',
    group: 'inner',
    rhs: true,
    simple: 'The central chamber between the cochlea and the canals. It senses straight-line movement and gravity.',
    advanced:
      'The vestibule contains the utricle and saccule (otolith organs). The utricle detects horizontal linear acceleration, the saccule vertical. Both contain otolith membranes whose inertia bends hair bundles – the basis of detecting tilt and linear motion.',
    symptoms: ['Dizziness or unsteadiness', 'Spatial disorientation'],
  },
  {
    id: 'utricle-saccule',
    name: 'Utricle and saccule',
    group: 'inner',
    rhs: true,
    simple: 'Two tiny sacs inside the vestibule that feel gravity and acceleration – like when a lift starts moving.',
    advanced:
      'Each otolith organ has a macula: hair cells under a gelatinous layer capped with calcium carbonate crystals (otoconia). Stereocilia deflection encodes linear acceleration and head position relative to gravity; signals travel via the superior and inferior vestibular nerves.',
    symptoms: ['Unsteadiness', 'Feeling of motion when still (in some cases)'],
  },
  {
    id: 'vestibular-nerve',
    name: 'Vestibular nerve',
    group: 'nerve',
    rhs: true,
    simple: 'The balance wire. It carries messages about movement and position from the inner ear to your brain.',
    advanced:
      'The vestibular division of cranial nerve VIII carries afferents from the semicircular canals (superior branch) and the utricle and saccule. It joins the cochlear division in the internal auditory canal to form the vestibulocochlear nerve. Viral inflammation silencing these fibres produces acute vertigo with preserved hearing when only the superior division is involved.',
    symptoms: ['Vertigo', 'Dizziness', 'Loss of balance'],
  },
  {
    id: 'cochlear-nerve',
    name: 'Cochlear nerve',
    group: 'nerve',
    rhs: true,
    simple: 'The hearing wire. It carries sound signals from the cochlea to your brain.',
    advanced:
      'The cochlear division of cranial nerve VIII originates at the spiral ganglion and terminates in the cochlear nuclei of the pontomedullary junction. Injury in RHS produces sensorineural hearing loss – the ear is intact but the signal cannot travel – and is why sudden RHS hearing loss is treated as an emergency.',
    symptoms: ['Hearing loss', 'Tinnitus'],
  },
  {
    id: 'facial-nerve',
    name: 'Facial nerve (cranial nerve VII)',
    group: 'nerve',
    rhs: true,
    simple: 'The nerve that moves your face, closes your eye, and carries taste from the front of your tongue.',
    advanced:
      'The facial nerve motor root plus the nervus intermedius travel from the pons through the internal auditory canal, through the facial canal (with the geniculate ganglion), give off the chorda tympani, and exit at the stylomastoid foramen to branch across the face. It also carries parasympathetic fibres to lacrimal and salivary glands. RHS is, at its core, varicella-zoster virus reactivating in the geniculate ganglion.',
    symptoms: [
      'Facial weakness or paralysis',
      'Difficulty closing the eye',
      'Altered taste',
      'Facial pain',
      'Synkinesis (later, as it heals)',
    ],
  },
  {
    id: 'geniculate-ganglion',
    name: 'Geniculate ganglion',
    group: 'nerve',
    rhs: true,
    simple: 'A small relay station on the facial nerve inside the bone of the skull. This is where the shingles virus wakes up in RHS.',
    advanced:
      'The geniculate ganglion is the sensory (and mixed) ganglion of the facial nerve at the first genu in the facial canal. Varicella-zoster virus lies dormant in cranial nerve ganglia after chickenpox; RHS is reactivation here – producing the ear blisters, the facial weakness and the pain. Severe ganglionitis can destroy fibres, which is why some damage is permanent.',
    symptoms: ['Ear pain', 'Rash in or around the ear', 'Facial weakness or paralysis'],
  },
  {
    id: 'internal-auditory-canal',
    name: 'Internal auditory canal',
    group: 'nerve',
    rhs: true,
    simple: 'A bony corridor in the skull where the hearing/balance nerve and the facial nerve travel together.',
    advanced:
      'The internal acoustic meatus transmits CN VII and CN VIII, plus the labyrinthine artery, within the petrous temporal bone. Because the two nerves share this narrow channel, inflammation can affect both – which is why ear blisters plus facial weakness plus hearing/balance symptoms cluster in RHS.',
    symptoms: ['Hearing loss', 'Vertigo', 'Facial weakness (combined involvement)'],
  },
  {
    id: 'brainstem',
    name: 'Brainstem (pons)',
    group: 'nerve',
    rhs: false,
    simple: 'Where the hearing and balance nerves connect to the brain. It is the relay station for what you hear and feel.',
    advanced:
      'The cochlear and vestibular nuclei sit at the pontomedullary junction; the facial motor nucleus is in the pons, its fibres loop around the abducens nucleus before exiting. Brainstem signs (double vision, limb weakness, slurred speech) are NOT features of RHS and should trigger emergency assessment – they suggest stroke instead.',
    symptoms: ['(None in RHS – brainstem signs mean think stroke and call 999)'],
  },
];

export const ANATOMY_MAP: Record<string, AnatomyStructure> = Object.fromEntries(
  ANATOMY_STRUCTURES.map((s) => [s.id, s])
);
