import { Figure } from './Figure';
import { ILLUSTRATIONS } from './static-figures';
import { IMAGE_CREDITS, type ImageCreditId } from '@/content/image-credits';
import type { IllustrationId } from '@/content/types';

interface FigureMeta {
  title: string;
  caption: string;
  kind: 'simplified' | 'detailed';
  /** When set, a real licensed medical illustration is used instead of original SVG art. */
  image?: { creditId: ImageCreditId; alt: string };
}

/**
 * Registry mapping a content `figure` id to its artwork, with the
 * meaningful title, caption and detail level every figure must carry.
 * Where a reliable, properly licensed medical illustration exists it is used;
 * concepts with no such source (e.g. a visual metaphor for tinnitus) keep
 * clearly-labelled original schematics.
 */
const FIGURE_META: Record<IllustrationId, FigureMeta> = {
  'ear-anatomy': {
    title: 'Inside the ear – from canal to inner ear',
    caption:
      'Blausen Medical’s labelled illustration of the outer, middle and inner ear: ear canal, eardrum, the ossicles (malleus, incus, stapes), oval and round windows, cochlea, vestibular system and auditory tube – the complete pathway Ramsay Hunt syndrome affects.',
    kind: 'detailed',
    image: {
      creditId: 'middleEarBlausen',
      alt: 'Labelled illustration of the right ear in three layers: the outer ear and ear canal; the middle ear with malleus, incus, stapes, oval and round windows and tympanic cavity; and the inner ear with the cochlea and vestibular system.',
    },
  },
  'nerve-path': {
    title: 'The facial nerve and its neighbour',
    caption:
      'Patrick J. Lynch’s illustration of cranial nerve VII from the pons, through the skull and across the face. The facial nerve shares its bony canal with the hearing and balance nerve (CN VIII) – inflammation in Ramsay Hunt syndrome can involve either or both. For the CN VII–CN VIII relationship see the nerve explorer.',
    kind: 'detailed',
    image: {
      creditId: 'cn7Lynch',
      alt: 'Illustration of a human head in side view showing the facial nerve leaving the brainstem, running through the skull base, and branching across the face into the muscles of facial expression, with the nearby trigeminal branches also visible.',
    },
  },
  'hearing-pathway': {
    title: 'How sound becomes hearing',
    caption:
      'OpenStax’s diagram of the cochlea in three panels: frequency mapping along the basilar membrane, a longitudinal section showing the upper/middle/lower chambers with the organ of Corti and cochlear nerve, and a close-up of the hair cells and tectorial membrane.',
    kind: 'detailed',
    image: {
      creditId: 'cochleaOpenStax',
      alt: 'Three-panel OpenStax diagram. Panel A: cross-section of the cochlea coil with labelled frequency regions from 200 to 20,000 hertz. Panel B: longitudinal section with upper, middle and lower chambers, basilar membrane, organ of Corti and the cochlear nerve leaving through the skull. Panel C: magnified organ of Corti showing outer hair cells, stereocilia, tectorial and basilar membranes.',
    },
  },
  'balance-system': {
    title: 'How the balance system works',
    caption:
      'OpenStax’s labelled illustration of the vestibular labyrinth: three semicircular canals sense rotation; the utricle and saccule sense gravity and straight-line movement. Their signals travel the vestibular branch of cranial nerve VIII to the brainstem.',
    kind: 'detailed',
    image: {
      creditId: 'vestibularOpenStax',
      alt: 'Labelled illustration of the membranous vestibular labyrinth: three semicircular canals (posterior, superior, horizontal) arching above the vestibule, the utricle and saccule inside it, and the cochlea curling to one side.',
    },
  },
  tinnitus: {
    title: 'Tinnitus – a visual metaphor',
    caption:
      'A stylised waveform representing constant ringing, buzzing or hissing. It is a metaphor for attention and distress, not a recording – tinnitus sounds different to every person and has no external source.',
    kind: 'simplified',
  },
  'hearing-loss': {
    title: 'What hearing loss looks like',
    caption:
      'An illustrative audiogram: thresholds much higher than typical indicate quieter sounds become audible only when louder. Real audiograms vary by person and frequency – yours comes from a hearing test.',
    kind: 'simplified',
  },
  'facial-movement': {
    title: "One side of the face, moving differently",
    caption:
      "Patrick J. Lynch's medical illustration of one-sided facial (Bell's) palsy: the drooping forehead, widened eye and pulled-down corner of the mouth on one side – the same lower-motor-neuron pattern Ramsay Hunt syndrome produces. A generic drawing, not a photo of any patient; real faces and recovery vary.",
    kind: 'detailed',
    image: {
      creditId: 'bellsPalsyLynch',
      alt: 'Medical illustration of a man’s face with one-sided facial paralysis: on the affected side the forehead creases are smooth, the eye is widened and does not close properly, and the corner of the mouth is drawn downwards and droops when smiling.',
    },
  },
  'eye-closure': {
    title: 'When the eye cannot fully close',
    caption:
      'If the eyelid cannot cover the eye completely, the surface dries and can ulcerate. Lubricating drops, night-time taping or moisture chambers are protective – ask your team what is right for you.',
    kind: 'simplified',
  },
  synkinesis: {
    title: 'Synkinesis – crossed signals',
    caption:
      'When damaged fibres regrow to neighbouring targets, a smile can also trigger eye closure or mouth tightening. This is common after more severe nerve injury – guided facial exercises (and sometimes other treatments) can help.',
    kind: 'simplified',
  },
  'ramsay-hunt-signs': {
    title: 'What Ramsay Hunt syndrome looks like',
    caption:
      'Worme et al.’s illustrated summary of Ramsay Hunt syndrome type II: clustered blisters (vesicles) in the outer ear, and one-sided facial weakness with a drooping forehead, eye and mouth. Real presentations vary and not every feature appears in every person – this is a teaching illustration, not a photo of your ear.',
    kind: 'detailed',
    image: {
      creditId: 'ramsayHuntSigns',
      alt: 'Two illustrations side by side. Left: close-up of a human outer ear showing clustered red blisters in the hollow (concha) of the ear. Right: a person’s face with one-sided weakness – a smooth forehead, a partially closed eye and a drooping corner of the mouth on one side.',
    },
  },
  'hyperacusis-ldl': {
    title: 'What loudness discomfort testing shows',
    caption:
      'Real group data, not a cartoon. Sheldrake, Diehl and Schaette (Frontiers in Neurology 2015, 6:105; 381 hyperacusis patients without hearing loss): the upper line is the group’s average hearing thresholds (near-normal); the long grey lower line is their average loudness discomfort levels (~85 dB HL, roughly 20 dB below a normal-hearing reference); the short black lower line near the bottom is that reference group’s LDLs (0.5–4 kHz only). Loudness discomfort levels are much lower than normal even when hearing thresholds are not – the core audiological finding in hyperacusis. This is group data: your own LDLs can only be measured with you.',
    kind: 'detailed',
    image: {
      creditId: 'ldlSheldrake',
      alt: 'Line chart of level in dB HL (0 at top, 120 at bottom) against frequency 0.125 to 8 kHz. Upper line, near 0–15 dB HL: the group’s average hearing thresholds. Middle grey line, around 75–90 dB HL with error bars, across all frequencies: the hyperacusis group’s loudness discomfort levels. Short black x-marked segment near 100–105 dB HL between 0.5 and 4 kHz: the normal-hearing reference group’s loudness discomfort levels.',
    },
  },
  'nerve-damage': {
    title: 'Inside a healing nerve',
    caption:
      'Not a drawing: real confocal microscopy from Beirowski et al. (BMC Neuroscience 2005). YFP-labelled fibres in a rat peripheral nerve fragment along their length over ~40 hours after cut or crush injury – Wallerian degeneration, exactly the “dying back” that follows facial nerve injury in Ramsay Hunt syndrome. Green stripes are nerve fibres; broken dashes are degenerating segments.',
    kind: 'detailed',
    image: {
      creditId: 'beirowskiWallerian',
      alt: 'Eight-panel fluorescence microscopy montage of YFP-labelled nerve fibres in a peripheral nerve at 37, 40, 42 and 44 hours after cut or crush injury. Proximal panels show mostly intact strands; distal panels show progressively fragmented, beaded fibres – visible Wallerian degeneration travelling along individual axons.',
    },
  },
};

export function Illustration({ id }: { id: IllustrationId }) {
  const meta = FIGURE_META[id];
  if (meta.image) {
    const c = IMAGE_CREDITS[meta.image.creditId];
    return (
      <Figure title={meta.title} caption={meta.caption} kind={meta.kind} credit={c}>
        {/* Local file served from /public; static export, so no runtime optimisation. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={c.src}
          width={c.width}
          height={c.height}
          alt={meta.image.alt}
          loading="lazy"
          decoding="async"
        />
      </Figure>
    );
  }
  const Art = ILLUSTRATIONS[id as keyof typeof ILLUSTRATIONS];
  return (
    <Figure title={meta.title} caption={meta.caption} kind={meta.kind}>
      <Art />
    </Figure>
  );
}
