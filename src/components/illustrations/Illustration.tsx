import { Figure } from './Figure';
import { ILLUSTRATIONS } from './static-figures';
import type { IllustrationId } from '@/content/types';

/**
 * Registry mapping a content `figure` id to its illustration, with the
 * meaningful title, caption and detail level every figure must carry.
 */
const FIGURE_META: Record<IllustrationId, { title: string; caption: string; kind: 'simplified' | 'detailed' }> = {
  'ear-anatomy': {
    title: 'The human ear, mapped',
    caption:
      'Outer ear, middle ear, inner ear and the hearing and balance nerves – and where the Ramsay Hunt virus wakes up. Select parts in the Anatomy explorer for simple and detailed explanations.',
    kind: 'simplified',
  },
  'nerve-path': {
    title: 'The facial nerve and its neighbour',
    caption:
      'Cranial nerve VII (facial) and cranial nerve VIII (vestibulocochlear) share the internal auditory canal. RHS most often injures the facial nerve at the geniculate ganglion; hearing and balance nerves may also be affected, but not in everyone.',
    kind: 'simplified',
  },
  'hearing-pathway': {
    title: 'How sound becomes hearing',
    caption:
      'Sound vibrations travel from air to eardrum to bones to cochlear fluid. Hair cells turn that into electrical signals the hearing nerve carries to the brain.',
    kind: 'simplified',
  },
  'balance-system': {
    title: 'How the balance system works',
    caption:
      'The semicircular canals sense rotation; the utricle and saccule sense straight-line movement and gravity. Both report through the vestibular nerve to the brainstem, which coordinates your eyes and posture.',
    kind: 'simplified',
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
    title: 'Two sides of a face, moving differently',
    caption:
      'Facial nerve weakness usually affects one side: forehead, eye closure, nasolabial fold and mouth move less. A teaching drawing – real faces vary and recovery differs person to person.',
    kind: 'simplified',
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
  'nerve-damage': {
    title: 'Inside a healing nerve',
    caption:
      'Some fibres survive intact; others are injured and regrow to imperfect targets. This mixed picture is why recovery is partial for some people, and why outcomes cannot be predicted in advance.',
    kind: 'detailed',
  },
};

export function Illustration({ id }: { id: IllustrationId }) {
  const meta = FIGURE_META[id];
  const Art = ILLUSTRATIONS[id];
  return (
    <Figure title={meta.title} caption={meta.caption} kind={meta.kind}>
      <Art />
    </Figure>
  );
}
