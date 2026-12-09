import type { Topic } from './types';

const R = '2026-12-09';

/**
 * Symptom library part A – facial, hearing and balance symptoms.
 * Every symptom page follows the same eight sections so people can find
 * the same answers in the same place, whatever the symptom.
 */
export const SYMPTOMS_A: Topic[] = [
  {
    slug: 'facial-paralysis',
    figure: 'facial-movement',
    title: 'Facial paralysis',
    summary:
      'Complete or near-complete loss of movement on one side of the face – the hallmark sign of Ramsay Hunt syndrome.',
    keywords: ['facial paralysis', 'face paralysed', 'one side face', 'cannot move face', 'facial palsy'],
    sources: ['fpuk', 'ninds-bells-palsy', 'pubmed-sweeney-gilden'],
    reviewed: R,
    urgent:
      'New facial weakness that came on suddenly should be assessed the same day. If it happens together with arm weakness or speech difficulty, call 999 – this can be a stroke.',
    quick: [
      {
        t: 'p',
        text: 'Facial paralysis means you cannot move – or can barely move – one side of the face. In Ramsay Hunt syndrome it happens suddenly over hours to days, usually with ear pain and sometimes blisters.',
      },
      {
        t: 'p',
        text: 'The affected side stops smiling evenly, the eye may not close, and the mouth may pull to the other side. It is caused by swelling of the facial nerve. Early assessment, eye protection and treatment matter.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Facial paralysis is the loss of voluntary movement in the muscles of one side of the face. Some people have total paralysis (nothing moves); others have paresis – severe weakness with a little movement left. Doctors grade it, commonly on the [[house-brackmann|House-Brackmann scale]], from 1 (normal) to 6 (no movement).',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Facial paralysis is the central sign of [[ramsay-hunt-syndrome]]. It occurs because the varicella-zoster virus reactivates where the facial nerve sits in a bony canal beside the ear. Ear pain or blisters usually appear first or at the same time.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'The [[facial-nerve]] is inflamed and swollen. Trapped in bone, it compresses, and the electrical signals from the brain no longer reach the facial muscles properly. Depending on which parts of the nerve are hit, taste, tears, ear protection and hearing may be affected as well as movement.',
      },
      { t: 'why', text: 'The nerve is not cut – it is stunned and compressed. That is why some people recover movement: the swelling settles and signals get through again. How much recovers depends on how much of the nerve was actually damaged.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Eating and drinking: food escapes on the weak side; liquids may spill.',
          'Speaking: certain sounds become harder; people may ask you to repeat yourself.',
          'Eye: the eye may stay open, causing dryness, grittiness and blurred vision.',
          'Washing and shaving: hard to feel or control that side.',
          'Appearance: seeing a changed face in the mirror is genuinely distressing for many people.',
          'Work and social situations: exhaustion from trying to keep up, and self-consciousness.',
        ],
      },
      { t: 'everyday', text: 'In the first weeks, practical triage: protect the eye above all, keep nutrition up (soft foods, straw if spilling), rest, and let people close to you know what is happening. The face is not lost – it is injured, and the rehabilitation pathway is well established.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Early antiviral (and possibly steroid) treatment as prescribed.',
          'Eye protection: drops by day, ointment and taping at night, glasses outdoors.',
          'Facial physiotherapy once appropriate – see [[facial-rehabilitation]].',
          'Pain relief if needed; speech and language support if eating or talking are hard.',
          'Emotional support – counselling or peer groups; facial palsy charities run these.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP and practice nurse (first contact and monitoring), ENT or neurology (diagnosis and follow-up), audiology (hearing), ophthalmology (if the eye is at risk), facial physiotherapy, speech and language therapy, and psychological support. Facial Palsy UK can help you find specialist services.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'What is my facial grade now, and when will we re-grade it?',
          'Is my eye at risk – what exactly should I use and when?',
          'Should I be referred to facial physiotherapy, and when should it start?',
          'What improvement is realistic, and by what timescale?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Same day: new or worsening facial weakness, or eye pain/redness/vision change. Emergency (999): face weakness with arm weakness, speech difficulty, sudden confusion, severe sudden headache, or weakness spreading to other parts of the body.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'In lower motor neuron facial palsy the entire hemiface is involved, including the forehead, because the final common path is the nerve itself. Complete palsy (House-Brackmann V–VI) carries a worse prognosis than partial palsy across published series. Electroneurography in the second week can quantify axonal degeneration and inform prognosis, though it cannot predict an individual outcome.',
      },
      {
        t: 'p',
        text: 'Complications to watch for include exposure keratopathy (eye), synkinesis during recovery, contracture of the mouth, crocodile tears (paradoxical tearing while eating) and post-herpetic or neuropathic pain. Each has specific management.',
      },
      { t: 'note', text: 'Evidence status: prognostic models exist but have limited accuracy for individuals; rehabilitation evidence in facial palsy is growing but protocol details (timing, intensity) are not firmly established by large trials.' },
    ],
    related: ['facial-weakness', 'synkinesis', 'difficulty-blinking', 'dry-eyes', 'facial-rehabilitation'],
  },
  {
    slug: 'facial-weakness',
    figure: 'facial-movement',
    title: 'Facial weakness',
    summary:
      'Partial loss of movement – milder than full paralysis, but still able to affect eating, speaking, eye safety and confidence.',
    keywords: ['facial weakness', 'weak face', 'asymmetrical face', 'slight droop', 'paresis'],
    sources: ['fpuk', 'ninds-bells-palsy'],
    reviewed: R,
    urgent:
      'New or worsening facial weakness needs assessment the same day. If it happens with arm weakness or speech difficulty, call 999 – this can be a stroke.',
    quick: [
      {
        t: 'p',
        text: 'Facial weakness means one side of the face moves less than the other: a drooping mouth, a flatter cheek, an eye that blinks unevenly or a forehead that will not wrinkle.',
      },
      {
        t: 'p',
        text: 'It is the same nerve problem as full paralysis, just less severe – and it still deserves eye protection, assessment and rehabilitation. Mild weakness can also be the start of something that progresses over days, so new weakness should be checked.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Weakness (paresis) is reduced but not absent movement. You may notice asymmetry when smiling, difficulty sealing your lips, one eye blinking less, or food collecting on one side.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Weakness can be the whole story (milder disease), the beginning of fuller paralysis, or what remains as recovery starts. Context matters: with ear pain, blisters or hearing change, weakness points to [[ramsay-hunt-syndrome]].',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Some nerve fibres are working, others are not. The signals arriving at the muscles are reduced, so movement is weaker and often slower. The proportion of surviving fibres determines how much shows.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Subtle at first – people may just think you look tired.',
          'Eye: incomplete closure still risks drying; the eye can feel gritty by evening.',
          'Eating: small leaks, crumbs, difficulty with soup and thin drinks.',
          'Voice: slight changes that make you self-conscious on the phone.',
          'Concentration: monitoring your face all day is tiring.',
        ],
      },
      { t: 'everyday', text: 'Do not dismiss mild weakness as “nothing”. Eye protection applies whenever closure is incomplete, and early rehab advice helps you move the face without teaching bad patterns. Take photos now – they are the best record of change.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'p',
        text: 'As for [[facial-paralysis]]: prompt treatment where indicated, eye care if closure is affected, graded facial physiotherapy, and monitoring. Weakness that is progressing needs same-day review.',
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, ENT/neurology, audiology if hearing is involved, facial physiotherapist, and ophthalmology if the eye is irritated or the cornea is affected.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Is my weakness stable, improving or getting worse?',
          'Does my eye close fully – should I check nightly?',
          'When should rehab start for my grade of weakness?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Same day if weakness is new or increasing. Emergency (999) if it comes with arm weakness, speech problems or other stroke signs.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Partial palsy generally carries a better prognosis than complete palsy in facial nerve injury series, and subtle weakness may recover without residual effects. However, mild initial weakness can precede further decline over the first 48–72 hours in viral facial palsy, which is why serial examination is common. Synkinesis can appear even after mild palsy if reinnervation is mis-directed.',
      },
    ],
    related: ['facial-paralysis', 'synkinesis', 'difficulty-blinking', 'facial-rehabilitation'],
  },
  {
    slug: 'facial-nerve-damage',
    figure: 'nerve-damage',
    title: 'Long-term facial nerve damage',
    summary:
      'When the nerve heals incompletely: lasting weakness, tightness, altered sensation or mis-wired movement.',
    keywords: ['nerve damage', 'permanent facial weakness', 'incomplete recovery', 'facial nerve damage', 'long term face'],
    sources: ['fpuk', 'pubmed-sweeney-gilden'],
    reviewed: R,
    urgent:
      'New or worsening facial weakness on the same or other side, new pain, or eye problems still need prompt review – new symptoms are assessed as new, not assumed to be old damage.',
    quick: [
      {
        t: 'p',
        text: 'Some people are left with permanent changes: a face that does not move fully, tightness, or movements that do not go where they intended.',
      },
      {
        t: 'p',
        text: 'This reflects the amount of nerve injury sustained. It is managed, not ignored: physiotherapy, eye care, injections or surgery in selected cases, and support for the emotional side. “Permanent” describes the current state – it does not end the options.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'After the healing window (usually 6–12 months), what remains is the result of the original injury: fibres that did not regrow, or that regrew to the wrong place.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: '[[ramsay-hunt-syndrome|Ramsay Hunt syndrome]] tends to produce more incomplete recovery than Bell’s palsy in published series – partly because it often affects older people and causes more severe initial palsy. Not everyone is left with damage; many recover well.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Nerve fibres regrow at millimetres per day and can miss their targets. Some end-organ connections (muscle, tear gland, taste buds) may not be re-established. The brain meanwhile adapts to whatever signals remain.',
      },
      { t: 'why', text: 'Think of it as wiring that was repaired by a hurried electrician: most circuits work, some are crossed, some were never reconnected. Rehabilitation helps the “user” (your brain) make the best of the new wiring.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Asymmetry at rest and with movement; eye protection may still be needed long-term.',
          'Eating, drinking and speaking adjustments that have become automatic.',
          'Fatigue from the effort of holding the face in public.',
          'Emotional impact: grief, frustration, identity – all normal and worth addressing.',
          'Work impacts where appearance or clear speech matters.',
        ],
      },
      { t: 'everyday', text: 'Long-term does not mean unsupported. People successfully adapt with a combination of protection (eye), function (physio, speech strategies), cosmetics or glasses for asymmetry, and – where wanted – specialist procedures. Decide what matters most to you, not what looks “normal” to others.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Ongoing facial physiotherapy and management of [[synkinesis]].',
          'Eye protection review – some need ongoing lubrication.',
          'Botulinum toxin for overactive muscles, in specialist clinics.',
          'Reanimation or static surgical options in selected cases after full stabilisation.',
          'Psychological support and peer networks (Facial Palsy UK).',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'Facial palsy specialist services (ENT/plastic surgery/neurology depending on region), facial physiotherapy, ophthalmology, psychology, and occupational therapy for work adjustments.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Have I reached my plateau – how do we know?',
          'What ongoing risks (eye, pain) do I still have?',
          'What specialist options exist for my remaining problems?',
          'What support is there for the emotional side?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'New pain, new weakness on the other side, or eye problems still need prompt review even years later – new symptoms are assessed as new, not assumed to be old damage.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Sequelae of facial nerve injury include motor deficit, synkinesis, contracture, dysgeusia, gustatory lacrimation, hyperacusis and neuropathic pain. Management is staged: optimise medical/eye care first, allow spontaneous recovery (typically assessed at 6–12 months), then consider chemodenervation for hyperkinesis and surgical reanimation (static or dynamic) for persistent deficit. Outcomes depend on the surgical technique, the recipient muscle and time since injury.',
      },
      { t: 'note', text: 'Evidence status: surgical and injection options are supported by case series and expert consensus rather than large randomised trials – normal for procedures of this type. Ask centres about their volumes and outcomes data.' },
    ],
    related: ['facial-paralysis', 'synkinesis', 'dry-eyes', 'social-isolation', 'facial-rehabilitation'],
  },
  {
    slug: 'synkinesis',
    figure: 'synkinesis',
    title: 'Synkinesis and involuntary facial movements',
    summary:
      'When nerve regrowth links movements together – the eye closes when you smile, or the mouth moves when you blink.',
    keywords: ['synkinesis', 'involuntary face movement', 'eye closes when smiling', 'miswired nerve', 'facial spasm'],
    sources: ['fpuk'],
    reviewed: R,
    urgent:
      'Synkinesis itself is not an emergency, but new facial weakness, sudden vision or hearing changes, or facial droop with other neurological symptoms should be assessed urgently as something new.',
    quick: [
      {
        t: 'p',
        text: 'Synkinesis is when one intended movement triggers another: smiling pulls the eye shut, blinking moves the mouth, or the cheek bunches up when you speak.',
      },
      {
        t: 'p',
        text: 'It happens because regrowing nerve fibres connected to the wrong muscles. It is common during recovery, it is not a sign of worsening disease, and it can be managed with specialist physiotherapy and, in some cases, injections.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Synkinesis means “same movement” – unwanted coupling between facial actions. It may be subtle (a flutter of the mouth when closing the eye) or pronounced (the whole face tightening when you try to smile).',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'It appears during recovery from facial nerve injury, typically weeks to months after [[facial-paralysis|facial paralysis]]. It is a sign that the nerve is regrowing – just not perfectly.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Nerve fibres that used to control one muscle now control another. On top of that, the brain’s control maps reorganise and may over-amplify signals to the recovering face. The result is linked, sometimes excessive, movement.',
      },
      { t: 'why', text: 'Regeneration is not precise: fibres grow down pathways that may have been taken over by others. Combined with the brain’s habit of “turning up the volume” on a weak face, this produces the couplings people notice.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Appearance: asymmetric or exaggerated expressions; photos feel worse than memory.',
          'Function: the eye closing during speech or smiling; cheek tightness when chewing.',
          'Comfort: aching from constant low-level muscle activity.',
          'Social: people may misread expressions; you may avoid smiling.',
          'Exertion: face feels “busy” by the end of the day.',
        ],
      },
      { t: 'everyday', text: 'Synkinesis often bothers people more in photos than in motion. Two things help immediately: understanding that it is a wiring artefact, not damage progressing; and learning – usually with a specialist – to quiet overactive muscles rather than to exercise everything harder.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Specialist facial physiotherapy: relaxation, mirror work, retraining, massage.',
          'Botulinum toxin injections into overactive muscles – common, usually temporary effect, delivered by experienced clinicians.',
          'Managing the eye if it closes involuntarily or incompletely.',
          'Psychological support for adjustment and self-image.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'Facial palsy physiotherapists, ENT/plastic/neurology specialists running facial palsy clinics, ophthalmology where the eye is involved, and psychology services.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Do I have synkinesis, and how severe is it?',
          'Should I stop or change my current facial exercises?',
          'Would physiotherapy or injections help in my case?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Synkinesis itself is not an emergency. Sudden new severe facial pain, new weakness on the other side, or eye problems should still be assessed promptly.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Synkinesis is graded clinically (e.g. House-Brackmann synaptic subscales, Synkinesis Assessment Questionnaire). Management hierarchy: education and physiotherapy first; botulinum toxin where focal hyperkinesis impairs function or causes distress; surgery rarely, for established contracture. Evidence for physiotherapy modalities is mostly small trials and consensus; toxin evidence comes from larger experience in facial palsy clinics.',
      },
      { t: 'note', text: 'Common misconception: synkinesis does not mean the nerve is being damaged again – it means it is healing imperfectly. That distinction matters for how people interpret their recovery.' },
    ],
    related: ['facial-nerve-damage', 'facial-rehabilitation', 'facial-paralysis', 'dry-eyes'],
  },
  {
    slug: 'hearing-loss',
    figure: 'hearing-loss',
    title: 'Hearing loss',
    summary:
      'Reduced hearing in the affected ear, from muffled sound to near-total deafness – common in Ramsay Hunt syndrome.',
    keywords: ['hearing loss', 'deaf ear', 'muffled hearing', 'can hear less', 'sensorineural', 'ear blocked hearing'],
    sources: ['nhs-hearing-loss', 'rnid', 'entuk'],
    reviewed: R,
    urgent:
      'Sudden hearing loss over hours to days needs assessment within days – contact your GP, ENT or NHS 111 promptly. Loss with facial weakness, severe dizziness or new neurological signs needs same-day or emergency assessment.',
    quick: [
      {
        t: 'p',
        text: 'Hearing loss in Ramsay Hunt syndrome means the inner ear or hearing nerve on one side has been affected by the inflammation. It may be mild muffling or a dramatic drop in days.',
      },
      {
        t: 'p',
        text: 'Some hearing returns, some does not – a hearing test now and again in a few months tells you where you stand. If loss persists, audiology can discuss aids and other options honestly, including their limits.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Reduced ability to hear sounds or understand speech, in one ear (or, less commonly, both). Related experiences: sounds seem dull, voices are hard to follow, one ear feels “full”, or the two ears disagree about how loud something is.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'The [[eighth-cranial-nerve|hearing nerve]] and cochlea sit beside the facial nerve, so inflammation there often reaches them. Hearing loss is one of the classic features of [[ramsay-hunt-syndrome]] and is why audiology review is part of standard follow-up.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Sound is not being converted or transmitted properly: usually damage to the tiny hair cells or the nerve in the inner ear ([[sensorineural-hearing-loss|sensorineural loss]]). Sometimes middle ear inflammation adds a conductive component. The brain also gets conflicting input from the two ears.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Conversations in groups, pubs or restaurants become exhausting.',
          'The TV volume creeps up; family members notice first.',
          'Missing alarms, doorbells or the phone – especially on the affected side.',
          'Direction of sound is harder to judge (see [[sound-localization|sound localization]]).',
          'Tiredness from the extra effort of listening.',
          'Safety: not hearing traffic or cyclists from one side.',
        ],
      },
      { t: 'everyday', text: 'Early wins: tell people which ear hears better; sit with the good ear towards the speaker; reduce background noise rather than turning up everything; get the TV on subtitles; and get tested properly rather than guessing.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Audiometry now and repeat in 3–6 months to chart recovery.',
          'Treatment of the acute illness as prescribed (antivirals/steroids where indicated).',
          'If loss persists: hearing aids (if usable hearing remains), CROS/BiCROS for single-sided deafness, or implant assessment in specialist centres.',
          'Hearing tactics and communication strategies; tinnitus management if present.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'Audiologists (testing, devices), ENT doctors (medical review of the ear), hearing therapists/ear specialists within audiology, and your GP for referrals. Charities such as RNID provide information and support.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Can I have audiometry now and a repeat later?',
          'Is my loss sensorineural, conductive or mixed?',
          'If it does not recover, what are my options – and what can they realistically do?',
          'Should I be referred to an ENT or hearing specialist?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Sudden drop in hearing: within days (time-sensitive). Hearing loss with facial weakness, vertigo, severe headache, double vision or weakness: same day or emergency assessment.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Audiometric findings in RHS range from mild high-frequency loss to profound deafness; speech discrimination often suffers disproportionately. Mixed pathology (cochlear, retrocochlear and middle ear components) is described. Early audiometry establishes baseline; serial testing separates recovery from plateau. Prognostic series are heterogeneous – reported recovery rates vary with definitions and timing, so no single percentage is reliable.',
      },
      {
        t: 'p',
        text: 'Sudden sensorineural hearing loss (SSNHL) is an otological emergency by convention: treatment debates continue, but assessment should not wait. Where RHS is the cause, management follows both the facial palsy and hearing pathways.',
      },
      { t: 'note', text: 'Distinguish recognised complications (this) from symptoms with many causes: hearing trouble can also come from wax, infection, age-related loss, medication or Ménière’s disease. Proper testing separates them – do not assume, and do not ignore.' },
    ],
    related: ['single-sided-deafness', 'tinnitus', 'hearing-treatment-rehab', 'hyperacusis', 'unequal-hearing'],
  },
  {
    slug: 'single-sided-deafness',
    figure: 'hearing-loss',
    title: 'Single-sided deafness',
    summary:
      'No usable hearing in one ear with normal hearing in the other – with knock-on effects for noise, groups and direction of sound.',
    keywords: ['single sided deafness', 'one ear deaf', 'unilateral hearing loss', 'ssd', 'hearing one side'],
    sources: ['rnid', 'nhs-hearing-loss', 'entuk'],
    reviewed: R,
    urgent:
      'Sudden loss or sudden change in hearing in one or both ears needs urgent assessment – the NHS lists sudden hearing loss as a reason to seek immediate advice, as treatment windows are short.',
    quick: [
      {
        t: 'p',
        text: 'Single-sided deafness means one ear has little or no useful hearing while the other works. It often follows the hearing loss of Ramsay Hunt syndrome and may be permanent.',
      },
      {
        t: 'p',
        text: 'It is more than an inconvenience: understanding speech in noise, judging where sounds come from and hearing from the “dead” side all get harder. Devices such as CROS systems help in defined situations but do not restore normal two-eared hearing.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Significant or total hearing loss on one side, with normal or near-normal hearing on the other. You may hear conversation well in quiet one-to-one settings yet lose the thread completely in a group or a café.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'The inflammation in [[ramsay-hunt-syndrome]] can damage the cochlea or hearing nerve on the affected side severely enough that little or no hearing remains.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'One ear is not delivering usable signal. The brain loses the two-ear comparison it uses to separate speech from noise and to calculate sound direction – even though the “good” ear still hears normally on its own.',
      },
      { t: 'why', text: 'Your brain is a two-ear processor. Losing one input channel does not reduce volume only – it removes the ability to compare timing and level between ears, which is exactly what you need in noisy rooms.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Group conversations: you follow faces, not words, and fatigue sets in fast.',
          'Meetings: missing the start of questions, asking for repetition, avoiding contributing.',
          'Noise: background sound floods the good ear with no way to filter it.',
          'Direction: not hearing a car or a child calling from the affected side.',
          'Sleep: the sound of an alarm or partner on the wrong side.',
          'Phone use: calls on the affected ear are difficult or impossible.',
        ],
      },
      { t: 'everyday', text: 'Concrete tactics: choose seats with your good ear to the speaker, keep the affected ear away from traffic, use speakerphone or a single earbud on the good side for calls, ask for agendas in advance at work, and be open with colleagues – most people adjust quickly once told.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Confirm with audiology what hearing remains on each side.',
          'CROS/BiCROS hearing aids: send sound from the deaf side to the good ear – useful in quiet and one-to-one, limited in noise.',
          'Bone-anchored or implantable devices in specialist centres for suitable candidates.',
          'Assistive tech: loops, TV streamers, captioning, speakerphones.',
          'Communication strategies and workplace adjustments (see Access to Work).',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'Audiology (devices and testing), ENT (medical/surgical options), occupational therapists (equipment), workplaces (adjustments), and RNID for advice and peer support.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'How much hearing remains on the affected side – any chance of recovery?',
          'Am I a candidate for CROS or implantable options, and what are their limits?',
          'Can I be referred for occupational therapy or workplace advice?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'A further sudden drop in hearing, or any sudden change in an ear that still hears, needs prompt assessment. New vertigo, facial weakness or neurological signs: same day or emergency.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'SSD with normal contralateral hearing presents specific audiological problems: reduced speech-in-noise performance, impaired lateralisation and summation benefits lost. CROS transmits the poor-side signal acoustically or digitally to the better ear; BiCROS adds gain if the better ear has loss too. Implantable options include bone conduction devices (osseointegrated) and, in selected cases, cochlear implantation for SSD – availability on the NHS depends on local commissioning and criteria.',
      },
      { t: 'note', text: 'Evidence status: device benefit in SSD is documented in trials for specific devices and outcomes; benefit varies by individual and by listening situation. “Will it fix noise problems?” – often improves, rarely eliminates them.' },
    ],
    related: ['hearing-loss', 'hearing-treatment-rehab', 'tinnitus', 'captions-and-speech-recognition', 'sound-localization'],
  },
  {
    slug: 'tinnitus',
    figure: 'tinnitus',
    title: 'Tinnitus',
    summary:
      'Ringing, buzzing, hissing or other sounds with no source outside – a common and often exhausting companion to hearing loss.',
    keywords: ['tinnitus', 'ringing in ears', 'buzzing ear', 'hissing', 'ears ringing after ramsay hunt'],
    sources: ['nhs-tinnitus', 'bta', 'rnid'],
    reviewed: R,
    urgent:
      'Tinnitus itself is not an emergency, but sudden tinnitus with sudden hearing loss, or pulsatile tinnitus with other symptoms, should be assessed promptly by a doctor.',
    quick: [
      {
        t: 'p',
        text: 'Tinnitus is hearing a sound – ringing, buzzing, hissing, whooshing – that is not coming from outside. After Ramsay Hunt syndrome it usually starts in the affected ear alongside hearing changes.',
      },
      {
        t: 'p',
        text: 'It often becomes less intrusive over time as your brain learns to tune it out, though it may persist. Sound therapy, hearing aids, good sleep habits and specialist tinnitus support all help – there is no single cure, and anyone claiming one should be treated with caution.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'A sound you perceive without an external source. It may be steady (ringing, hissing) or pulsing with your heartbeat. Volume is subjective; distress is not the same as loudness – quiet tinnitus can be deeply unsettling, and loud tinnitus can become manageable.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'When hearing structures or the [[eighth-cranial-nerve|hearing nerve]] are damaged, the auditory system can generate its own signal – like phantom activity in a partly disconnected system. New tinnitus after [[ramsay-hunt-syndrome]] is common and often travels with hearing loss.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'The exact mechanism is still researched. Reduced input from the ear leads to increased gain in the central auditory pathways – the brain “turns up the volume” to compensate, and what you notice is the noise floor of that amplification. Attention and stress circuits then amplify it further.',
      },
      { t: 'why', text: 'This is why tinnitus can be louder when you are stressed or tired and quieter when you are engaged: the sound itself may be constant, but the brain’s weighting of it changes.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Sleep: hard to fall asleep without background sound; nights feel long.',
          'Concentration: reading and work take more effort.',
          'Mood: frustration, irritability, sometimes anxiety about the sound never stopping.',
          'Social: difficult to hear over the internal noise; withdrawing from quiet rooms.',
          'The worry that it is permanent – often the heaviest part.',
        ],
      },
      { t: 'everyday', text: 'Facts that genuinely help most people: it is extremely rare for tinnitus to mean something dangerous; it usually becomes less noticeable as you stop fighting it; silence makes it louder, so gentle background sound helps; and sleep improves with sound strategies (see the long-term tinnitus guides here).'},
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Hearing aids if hearing loss coexists – amplifying the world masks the tinnitus.',
          'Sound enrichment: quiet radio, fans, apps or pillow speakers at low volume.',
          'Sleep strategies: consistent routine, wind-down, sound at bedtime.',
          'Specialist tinnitus services: education, CBT-informed therapy, sound therapy.',
          'Treat contributing factors: wax, medication review with a pharmacist/doctor, sleep and stress.',
          'Support groups (British Tinnitus Association, RNID).',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'Audiology (hearing tests, aids, tinnitus services), ENT (to rule out treatable causes), GP (medication review, referrals), and psychological services where distress is high. The British Tinnitus Association runs a helpline.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Is my hearing loss contributing, and should I have a hearing test?',
          'Could any of my medicines be making it worse?',
          'Is there a referral for a tinnitus service?',
          'What red flags would mean a different cause (one-sided pulsing, sudden change)?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'New tinnitus with sudden hearing loss needs assessment within days. Tinnitus that pulses with your heartbeat, is only on one side with new symptoms, or comes with sudden neurological changes should be reviewed promptly. Thoughts of self-harm are a mental health emergency: contact 999, NHS 111 or your GP immediately.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Tinnitus evaluation includes history (laterality, pulsatile vs non-pulsatile, onset relative to hearing change), otoscopy, audiometry and, where indicated, further tests. Pulsatile tinnitus warrants investigation for vascular causes; unilateral tinnitus with asymmetric hearing loss warrants imaging in selected cases. NICE-referenced management for bothersome tinnitus emphasises education, sound therapy, CBT and hearing aids where indicated; pharmacological treatments are not recommended for tinnitus itself, and supplements marketed for tinnitus lack reliable evidence.',
      },
      {
        t: 'p',
        text: 'Habituation – reduced conscious perception through neuroplastic reweighting – underpins most long-term improvement. Longitudinal studies show tinnitus persists in many people but causes severe distress in a minority, with distress predicting impact better than measured loudness.',
      },
      { t: 'note', text: 'Evidence status: no treatment has been shown to eliminate tinnitus reliably for everyone. Therapies that reduce distress and improve sleep and concentration have the strongest support.' },
    ],
    related: ['hearing-loss', 'sleep-disruption', 'concentration-problems', 'anxiety', 'hyperacusis'],
  },
  {
    slug: 'hyperacusis',
    figure: 'hyperacusis-ldl',
    title: 'Hyperacusis and sound sensitivity',
    summary:
      'Normal or moderate sounds feel painfully loud – often because the ear’s protective reflex is offline.',
    keywords: ['hyperacusis', 'sounds too loud', 'sound sensitivity', 'loud sounds hurt', 'intolerance to noise'],
    sources: ['nhs-tinnitus', 'rnid', 'bta'],
    reviewed: R,
    urgent:
      'Sound sensitivity does not usually need emergency care, but ischaemic or other sudden neurological changes with sound intolerance need urgent assessment.',
    quick: [
      {
        t: 'p',
        text: 'Hyperacusis means ordinary sounds – a door closing, cutlery, speech – feel far too loud or even painful. It can appear during or after Ramsay Hunt syndrome.',
      },
      {
        t: 'p',
        text: 'It often improves as the nerve recovers or the brain recalibrates. Until then, avoid sudden loud noise (not ordinary conversation), use protection sparingly for genuinely loud events, and seek audiology advice – total silence makes sensitivity worse.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'A lowered tolerance for everyday sound. People describe pain, pressure, startle, or a feeling of being “assaulted” by noise that others barely notice. It is different from tinnitus (a sound you hear without input) – though they often coexist.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'The tiny [[stapedius-muscle]] that dampens loud sounds in the middle ear is powered by the facial nerve. When that nerve is affected, the protective reflex fails – sound reaches the inner ear undamped. Nervous-system sensitivity after the illness can add to it.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Two overlapping mechanisms: loss of the acoustic reflex (peripheral), and increased central gain in auditory pathways – the same “turning up the volume” process as [[tinnitus]]. Stress and poor sleep lower the threshold further.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Avoiding cafés, shops, family meals, public transport.',
          'Needing ear defenders or plugs in ordinary settings – which others may not understand.',
          'Anxiety before noisy events; exhaustion afterwards.',
          'Tension with household members over normal household sounds.',
        ],
      },
      { t: 'everyday', text: 'Balanced advice: protect ears at genuinely loud events (concerts, power tools) but do not wear plugs continuously – the brain needs ordinary sound input to recalibrate. Gradual, controlled exposure to normal sounds (with professional guidance if severe) is the direction of travel, not silence.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Audiology assessment; discussion of sound therapy and desensitisation programmes.',
          'Managing tinnitus and sleep – they amplify each other.',
          'Stress management; treat anxiety where present.',
          'Practical noise reduction at home (soft furnishings, felt pads) without isolating yourself.',
          'Hearing aids with careful gain settings if you also have hearing loss.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'Audiologists, ENT, tinnitus services, and psychological therapists (CBT approaches used for sound sensitivity).',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Is my stapedius reflex affected – is that why sounds hurt?',
          'Should I have an audiology referral for sound therapy?',
          'How do I balance protection vs exposure day to day?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Sudden severe pain with sound, new hearing change, or new ear symptoms with facial weakness: prompt review. Hyperacusis itself is not an emergency, but it should not simply be dismissed.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Hyperacusis has been classified by cause (middle ear/muscle dysfunction, cochlear, central gain, noise trauma, idiopathic) and by discomfort type (loudness, pain, fear). Uncomfortable loudness level (ULL) testing quantifies it. Management is multidisciplinary: education, sound therapy, tinnitus comorbidity treatment, CBT where fear-driven avoidance dominates, and – rarely – middle ear myringotomy or tube insertion for refractory stapedius dysfunction in specialist centres.',
      },
      { t: 'note', text: 'Evidence status: protocols vary and large trials are lacking; improvement over months is commonly reported in clinic series, but individual courses differ. Avoid providers promising guaranteed cures.' },
    ],
    related: ['tinnitus', 'hearing-loss', 'sleep-disruption', 'anxiety'],
  },
  {
    slug: 'vertigo',
    figure: 'balance-system',
    title: 'Vertigo',
    summary:
      'The spinning sensation – sudden and severe when the balance system is hit by the inflammation.',
    keywords: ['vertigo', 'spinning', 'room spinning', 'dizzy spell', 'rolling sensation'],
    sources: ['nhs-vertigo', 'nhs-balance-problems', 'pubmed-sweeney-gilden'],
    reviewed: R,
    urgent:
      'Vertigo with new weakness, double vision, slurred speech, severe headache or trouble walking needs emergency assessment (999) to exclude stroke. New severe vertigo with hearing loss or facial weakness should be assessed the same day.',
    quick: [
      {
        t: 'p',
        text: 'Vertigo is the specific feeling that you or the room is spinning or rolling, often with nausea and unsteadiness. In Ramsay Hunt syndrome it means the balance part of the inner ear has been involved.',
      },
      {
        t: 'p',
        text: 'The intense phase usually settles over days to weeks. Residual unsteadiness often improves with balance exercises (vestibular rehabilitation). Any vertigo with other neurological signs needs emergency assessment.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Vertigo is a false sensation of movement. It is not the same as light-headedness or feeling faint (see [[dizziness]]). It may come in attacks or be constant at first, and it is usually worse with head movement.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'The balance nerve and canals sit beside the facial nerve. Inflammation there disrupts the signals your [[vestibular-system]] sends – the brain gets conflicting messages and reads them as spinning.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'One ear is sending different information from the other about head movement. The brain resolves the conflict as motion. Nausea, sweating and eye flickers ([[nystagmus|nystagmus]]) come from the same mismatch.',
      },
      { t: 'why', text: 'It feels catastrophic but is usually mechanical: an inflamed balance system gives wrong data. The brain needs time (and sometimes exercises) to recalibrate using vision and proprioception instead.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Cannot stand or walk safely during attacks; risk of falls.',
          'Nausea; eating and drinking become difficult.',
          'Sleep is hard; lying on the affected side may trigger it.',
          'Driving may be unsafe during active vertigo – follow DVLA advice and discuss with your doctor.',
          'Fear of attacks leads to avoiding movement, which slows recovery.',
        ],
      },
      { t: 'everyday', text: 'During the acute phase: sit or lie down, keep the head still, fluids in small sips, someone with you if possible. As it settles: gentle movement is important – complete immobility delays habituation. Ask for vestibular exercises or a physiotherapy referral.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Short courses of anti-sickness or vestibular suppressants from a doctor (used sparingly – they can slow adaptation).',
          'Vestibular rehabilitation exercises, guided by physiotherapy/audiology.',
          'Hydration, rest, gradual return to normal head movements.',
          'Treatment of the underlying illness as prescribed.',
          'Falls prevention advice if unsteadiness persists.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, ENT, audiology/vestibular clinic, physiotherapists trained in vestibular rehabilitation, and occupational therapists for home safety.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Is my vertigo from the inner ear, and how do we know?',
          'Should I have vestibular exercises or physiotherapy?',
          'Is it safe for me to drive right now?',
          'When should it be improving – when do we reassess if not?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Emergency (999): vertigo with face/arm weakness, speech or vision problems, severe headache, or inability to stand. Same day: new severe vertigo with hearing loss or facial weakness. Prompt: falling, vomiting that stops you drinking, or no improvement after a week or two.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Examination may reveal nystagmus (typically horizontal-torsional in peripheral lesions), positive head impulse test and Romberg sign. Differentiating peripheral (vestibular neuritis/labyrinthine involvement) from central causes is critical – the latter demands imaging and urgent stroke pathways. Suppressants (e.g. prochlorperazine, antihistamines) are used short-term; evidence supports early mobilisation and vestibular rehabilitation over prolonged rest.',
      },
      {
        t: 'p',
        text: 'Recovery follows vestibular compensation: usually substantial improvement in days to weeks for peripheral causes, with residual imbalance lasting longer in some people, especially older adults or those with bilateral vulnerability.',
      },
      { t: 'note', text: 'Where evidence is limited: the exact frequency of vestibular involvement in RHS and predictors of incomplete compensation are described inconsistently across small series.' },
    ],
    related: ['dizziness', 'balance-difficulties', 'hearing-loss', 'balance-fall-prevention'],
  },
  {
    slug: 'dizziness',
    figure: 'balance-system',
    title: 'Dizziness',
    summary:
      'A broader feeling of being unsteady, light-headed or off – distinct from true vertigo, with its own causes.',
    keywords: ['dizziness', 'lightheaded', 'off balance feeling', 'woozy', 'unsteady'],
    sources: ['nhs-balance-problems', 'nhs-vertigo', 'nhs-fatigue'],
    reviewed: R,
    urgent:
      'Dizziness with sudden weakness, speech difficulty, severe headache or double vision could be a stroke – call 999. Other persistent or disabling dizziness needs urgent medical review.',
    quick: [
      {
        t: 'p',
        text: 'Dizziness is a general term: feeling light-headed, vague, woozy or unsteady – not the specific spinning of [[vertigo]]. Several things after Ramsay Hunt syndrome can cause it.',
      },
      {
        t: 'p',
        text: 'It may come from the recovering balance system, from blood pressure or medication, from fatigue or anxiety, or from combinations. Describing exactly which type you have helps your doctor find the right approach.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'People use “dizzy” for several different sensations: spinning (vertigo), light-headedness (feeling faint), unsteadiness (wobbling when walking), or a vague foggy feeling. Each points in a different direction.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Direct causes: inner ear/balance involvement ([[vertigo]]), and ongoing imbalance while the brain recalibrates. Indirect causes: fatigue, poor sleep, medication effects, dehydration, anxiety and reduced activity – all common in recovery.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Depending on type: conflicting inner-ear signals, temporary drops in blood pressure on standing, stress responses (breathing changes can cause light-headedness), or deconditioning after days of illness.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Showering, bending and reaching feel risky.',
          'Stairs and uneven ground need concentration.',
          'Driving confidence drops.',
          'Work that involves heights, ladders or machinery becomes a question.',
          'Anxiety about falling feeds a cycle of avoiding movement.',
        ],
      },
      { t: 'everyday', text: 'Useful first steps: stand up slowly, drink regularly, keep the home free of trip hazards, and write down when dizziness happens (position, time, triggers) – that record makes appointments much more productive.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Identifying the type – your doctor can distinguish vertigo, light-headedness and imbalance.',
          'Vestibular exercises where the balance system is involved.',
          'Review of blood pressure and medication (never stop prescribed medicine without advice).',
          'Treatment of anxiety if that is part of the loop.',
          'Gradual return to activity to rebuild fitness and confidence.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, audiology/vestibular clinic, physiotherapy, pharmacists (medication review), and mental health professionals where anxiety is driving symptoms.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Which type of dizziness do I have, and what is driving it?',
          'Could my medicines be contributing?',
          'Should I have blood pressure checks or vestibular assessment?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Sudden severe dizziness with weakness, speech trouble, double vision, fainting, chest pain or new severe headache: emergency (999). Dizziness that prevents you standing or drinking: same-day help.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'A structured history separates vertigo (true rotational illusion, often with nystagmus), presyncope (cardiovascular/autonomic), disequilibrium (gait and proprioceptive) and psychogenic dizziness (often with hyperventilation, non-spinning). Post-viral and anxiety-related dizziness commonly overlap in recovery periods. Red flags (focal neurological signs, new severe headache, cardiac symptoms, unexplained weight loss, new sensorineural hearing loss) trigger specific pathways.',
      },
      { t: 'note', text: 'Distinguish recognised complications from multi-causal symptoms: dizziness after RHS has many possible contributors, so it should be assessed rather than automatically attributed to the nerve.' },
    ],
    related: ['vertigo', 'balance-difficulties', 'fatigue-and-stamina', 'anxiety'],
  },
  {
    slug: 'balance-difficulties',
    figure: 'balance-system',
    title: 'Balance difficulties',
    summary:
      'Feeling unsteady when walking, turning or in the dark – a common lingering effect of inner ear involvement.',
    keywords: ['balance', 'unsteady', 'wobbling', 'falling risk', 'ataxia', 'steady on feet'],
    sources: ['nhs-balance-problems', 'nhs-vertigo'],
    reviewed: R,
    urgent:
      'Balance problems with sudden hearing loss or sudden neurological symptoms require emergency or urgent assessment; sudden balance loss can be part of serious ear or neurological events.',
    quick: [
      {
        t: 'p',
        text: 'Balance difficulties mean you feel unsteady on your feet – worse in the dark, on uneven ground, or when turning quickly. They often outlast the acute vertigo of Ramsay Hunt syndrome.',
      },
      {
        t: 'p',
        text: 'They are treatable: assessment identifies the cause, and vestibular rehabilitation plus simple home changes reduce falls risk. Do not accept “just getting older” if it started with your illness.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Difficulty staying upright and moving confidently: swaying, needing to hold furniture, wider steps, avoiding ladders or scaffolding, or a fear of falling that keeps you home.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Inner ear involvement ([[vestibular-system|balance system]]) or the [[eighth-cranial-nerve|balance nerve]] gives the brain poorer data. If vision and foot sensation were carrying more of the load, removing one system exposes the gap.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Balance needs three inputs: inner ear, eyes, and joint/position sense. With ear input reduced, the brain leans on the other two – which is why balance is worse in the dark (no vision) or on soft carpet (poor position sense).',
      },
      { t: 'why', text: 'This is also the basis of recovery: exercises progressively wean the brain back onto the injured system and sharpen the alternatives.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Bathrooms and stairs become risk zones.',
          'Crowds and busy pavements are tiring.',
          'Driving and work at height need honest risk assessment.',
          'Fear of falling leads to doing less – which weakens muscles and worsens balance.',
          'Night-time trips to the toilet become dangerous.',
        ],
      },
      { t: 'everyday', text: 'Immediate wins: night lights, non-slip mats, clear cables and clutter, handrails where needed, sturdy footwear, and carrying a phone. Ask about a falls risk assessment – it is routine and useful, not an admission of decline.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Vestibular rehabilitation exercises (physiotherapy).',
          'Strength and balance training as tolerated.',
          'Home safety assessment – occupational therapy can arrange this.',
          'Review of medication that affects balance.',
          'Mobility aids (stick, frame) if they increase confidence and safety – a tool, not a failure.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'Physiotherapists (vestibular and falls), occupational therapists (home and work), audiology/vestibular clinics, GP (medication and referrals), and eye specialists if vision contributes.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Should I have a falls risk or vestibular assessment?',
          'Which exercises are right for my stage?',
          'Do any of my medicines make balance worse?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'A fall with injury, sudden worsening, or balance problems with weakness, speech or vision changes: urgent/emergency assessment as appropriate.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Assessment includes Romberg and tandem gait, head impulse testing, visual dependence tests and, where available, posturography. Differential includes peripheral vestibular hypofunction, otolith involvement, deconditioning, visual change, medication effects and, less commonly, central causes. Vestibular rehabilitation evidence is strongest for unilateral vestibular hypofunction, with multiple trial types supporting structured exercise over passive treatment.',
      },
    ],
    related: ['vertigo', 'dizziness', 'balance-fall-prevention', 'fatigue-and-stamina'],
  },
  {
    slug: 'migraines-and-headaches',
    title: 'Migraines and headaches',
    summary:
      'Head pain can accompany the illness, persist through recovery, or be an unrelated condition that happens to overlap.',
    keywords: ['headache', 'migraine', 'head pain', 'head pounding', 'light sensitivity headache'],
    sources: ['nhs-migraine'],
    reviewed: R,
    urgent:
      'A sudden "thunderclap" headache, a worst-ever headache, or headache with fever, stiff neck, confusion or neurological change is an emergency – call 999.',
    quick: [
      {
        t: 'p',
        text: 'Headaches during Ramsay Hunt syndrome can be part of the viral illness, referred ear pain, tension from stress and poor sleep – or a separate condition such as migraine.',
      },
      {
        t: 'p',
        text: 'Not every headache is related to the syndrome. New, sudden, or “worst ever” headaches need urgent assessment. Ongoing headaches deserve a plan: trigger review, sleep and hydration, and treatment appropriate to the type.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Pain in the head and neck. Migraine typically brings throbbing pain, often one-sided, with nausea and sensitivity to light or sound, sometimes with visual aura.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'During the acute illness, headache commonly accompanies the viral inflammation and ear pain. Later, headaches more often reflect stress, sleep disruption, medication-overuse (from frequent painkillers), or a coincidental migraine tendency. Attribution matters: assume less, check more.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Pain-sensitive structures – blood vessels, meninges, nerves, neck muscles – generate signals. Inflammation or referred pain from the ear can activate the same pathways. Migraine involves brain signalling changes that run in families and are not caused by nerve damage.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Concentration and screen work suffer.',
          'Sleep and mood deteriorate.',
          'Medication can be overused, creating rebound headaches.',
          'Light and noise sensitivity stacks on top of [[hyperacusis]] or eye strain.',
        ],
      },
      { t: 'everyday', text: 'Keep a simple headache diary (date, severity, possible triggers, what you took). Pattern spotting is how doctors separate migraine, tension and referred ear pain – and it prevents “everything is the syndrome” thinking in either direction.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Regular hydration, meals and sleep routine.',
          'Appropriate pain relief for the type; avoid overusing simple analgesics (usually no more than a few days a week without advice).',
          'Migraine-specific treatments prescribed by a doctor where diagnosed.',
          'Eye strain reduction if visual effort triggers symptoms.',
          'Physiotherapy for neck-related headache.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP (diagnosis, prevention, medication review), pharmacists, physiotherapists for neck components, and neurology where headaches are atypical or difficult.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Could my headaches be migraine, referred ear pain, or something else?',
          'Am I overusing painkillers?',
          'Are there red flags in my pattern that need investigation?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Emergency (999): sudden “worst ever” headache, headache with fever and confusion, headache with weakness/slurred speech/visual loss. Same day: new headache after head injury, or a big change in an established pattern.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Red flags (SSNOOP): sudden onset, systemic symptoms, neurological deficit, onset over 50, pattern change, headache on waking or with cough/exertion. Medication-overuse headache is defined by regular use of acute headache medication beyond recommended limits (commonly >10–15 days/month depending on drug) and should be considered in anyone escalating analgesic use.',
      },
      { t: 'note', text: 'Evidence status: no credible evidence links migraine to nerve regeneration outcomes; treating migraine as its own condition improves outcomes and avoids unnecessary worry.' },
    ],
    related: ['fatigue-and-stamina', 'concentration-problems', 'sleep-disruption', 'other-nerve-pain'],
  },
];
