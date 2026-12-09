import type { Topic } from './types';

const R = '2026-12-09';

/**
 * Urgent medical guidance. Tiers verified against NHS guidance:
 * 999/A&E emergencies, urgent same-day problems, and routine matters.
 */
export const URGENT: Topic = {
  slug: 'when-to-get-help',
  title: 'When to get urgent medical help',
  summary:
    'Three clear tiers: call 999, get same-day help, or book a routine appointment – with the warning signs for each.',
  keywords: [
    'emergency',
    'when to see a doctor',
    '999',
    'stroke',
    'urgent help',
    'warning signs',
    'a and e',
    'nhs 111',
  ],
  sources: ['nhs-999', 'nhs-stroke-symptoms', 'nhs-shingles', 'nhs-hearing-loss', 'stroke-association'],
  reviewed: R,
  urgent:
    'If you think you are having a stroke, call 999 immediately. Do not wait to see if it passes, and do not drive yourself.',
  quick: [
    {
      t: 'p',
      text: 'Know three levels: emergencies (999 or A&E now), urgent problems (same day: GP, NHS 111, urgent care), and non-emergencies (routine GP appointment).',
    },
    {
      t: 'p',
      text: 'Never delay urgent care to keep reading this website. When in doubt, call 111 – they will tell you what to do, and calling costs nothing.',
    },
  ],
  plain: [
    { t: 'h3', text: 'Call 999 or go to A&E now' },
    {
      t: 'ul',
      items: [
        '**Possible stroke:** face drooping on one side (try smiling – does one side fall?), arm weakness (raise both arms – does one drift down?), speech difficulty (slurred, wrong words, or unable to speak). Use FAST. Stroke can also cause sudden confusion, severe headache with no known cause, or sudden vision loss. **Every minute counts – call 999.**',
        '**Sudden weakness, numbness or trouble speaking** anywhere in the body, or sudden severe dizziness with these signs.',
        '**Chest pain, difficulty breathing, or collapse.**',
        '**Severe head injury, seizure, or new confusion.**',
        '**Thoughts of harming yourself or being unable to keep yourself safe** – call 999, or go to A&E.',
      ],
    },
    { t: 'h3', text: 'Get help the same day (urgent, not an emergency)' },
    {
      t: 'ul',
        items: [
          '**New facial weakness** that came on suddenly – needs assessment today (it may be Ramsay Hunt, Bell’s palsy or something else; the distinction needs a professional).',
          '**Sudden hearing loss** – a rapid drop over hours to days. Contact your GP, ENT service or NHS 111 promptly; time-sensitive treatment decisions may depend on it.',
          '**Eye symptoms:** eye pain, increasing redness, light sensitivity, discharge, or blurred vision – especially if the eye does not close fully. The cornea can deteriorate within a day.',
          '**Blisters near the eye, on the nose tip, or spreading widely** – review today for treatment and eye protection.',
          '**New severe vertigo** with hearing loss or facial weakness, or vertigo that prevents you standing or drinking (risk of dehydration).',
          '**Fever with severe headache, stiff neck or confusion** – needs urgent assessment to exclude serious infection.',
          '**Pain that suddenly worsens dramatically**, or pain with new neurological symptoms.',
          '**Unsteadiness resulting in a fall**, especially with injury or head knock.',
        ],
      },
    { t: 'h3', text: 'Routine GP appointment (non-emergency)' },
    {
      t: 'ul',
      items: [
        'Follow-up questions about treatment, referrals or test results.',
        'Symptoms that are stable but not improving and not on a watchful timeline.',
        'Fit notes, benefit forms and routine letters.',
        'Medication reviews and repeat prescriptions.',
        'Mood, sleep or fatigue that is difficult but not crisis-level – book soon rather than waiting months.',
        'New symptoms that are mild and slow-moving.',
      ],
    },
    { t: 'h3', text: 'How to get help when you need it' },
    {
      t: 'ul',
      items: [
        '**999** for emergencies (ambulance or A&E).',
        '**NHS 111** (online or by phone) for urgent advice when you are not sure – free, 24/7, and they can book you into urgent care if needed.',
        '**GP surgery** for same-day and routine issues; ask for an urgent appointment when needed.',
        '**Pharmacists** for advice on medicines, minor ailments and whether you need to be seen – no appointment needed.',
        '**NHS 111 online /111.nhs.uk** for self-checks.',
      ],
    },
    { t: 'why', text: 'Urgency exists because some conditions change fast: stroke treatment is measured in minutes, ear and eye problems in days. This website is for understanding and preparation – it cannot examine you, and no amount of reading should delay a call that your instincts are telling you to make.' },
    { t: 'everyday', text: 'Save these numbers in your phone now, while you are calm: 999, 111, your GP surgery, and one trusted person who can drive you. In an emergency, thinking time is the resource you are shortest of.' },
    {
      t: 'urgent',
      text: 'FAST for stroke: Face – has it drooped? Arms – can they both be raised? Speech – is it slurred? Time – call 999 immediately if you see any of these.',
    },
  ],
  detail: [
    { t: 'h3', text: 'Why these specific red flags' },
    {
      t: 'p',
      text: 'Stroke in facial palsy matters because central lesions can mimic peripheral facial weakness; the distinguishing features (forehead sparing in many central strokes, additional limb or speech signs) are imperfect, so sudden onset with any additional neurological sign mandates emergency assessment. Sudden sensorineural hearing loss is treated as time-sensitive across ENT guidance because observational data associate earlier intervention with better outcomes, even as trial evidence remains debated. Exposure keratopathy in facial palsy can progress from dryness to ulceration within days, which is why eye symptoms are same-day rather than routine.',
    },
    { t: 'note', text: 'Reviewed against NHS emergency, stroke symptom and shingles guidance on 2026-12-09. If in doubt at any time: 999 for emergencies, 111 for urgent advice. Nobody will think you are wasting their time for checking.' },
  ],
  related: ['early-signs', 'diagnosis', 'why-timely-assessment', 'hearing-loss', 'eye-care'],
};
