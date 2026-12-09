import type { Topic } from './types';

const R = '2026-12-09';

/**
 * Symptom library part B – pain, sensation, energy, cognition and emotional health.
 * Multi-causal symptoms are clearly separated from recognised RHS complications.
 */
export const SYMPTOMS_B: Topic[] = [
  {
    slug: 'facial-nerve-pain',
    figure: 'nerve-damage',
    title: 'Facial nerve pain',
    summary:
      'Burning, shooting or aching pain in the face or ear during and after the illness – nerve pain with its own treatment pathway.',
    keywords: ['facial pain', 'face pain', 'burning face', 'shooting pain face', 'ear pain nerve'],
    sources: ['nhs-shingles', 'pubmed-sweeney-gilden', 'nice-shingles'],
    reviewed: R,
    urgent:
      'New or escalating facial pain with fever, spreading rash or swelling, or sudden weakness, should be reassessed promptly – it may be more than expected nerve pain.',
    quick: [
      {
        t: 'p',
        text: 'Facial nerve pain is burning, shooting, stabbing or constant aching in the face or ear, caused by the inflamed or healing nerve itself.',
      },
      {
        t: 'p',
        text: 'It is common in the first weeks and can persist as nerve pain afterwards. Ordinary painkillers often do not touch it; specific nerve-pain medicines can help and should be discussed with your doctor rather than endured.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Pain that follows the distribution of the facial nerve or the ear: around the ear, inside the ear canal, across the cheek, jaw or forehead on one side. Descriptions vary: burning, electric shocks, crawling, aching, or a raw tenderness of the skin.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'This is a direct, recognised feature of [[ramsay-hunt-syndrome|Ramsay Hunt syndrome]] and shingles: the virus inflames sensory as well as motor fibres. Ear pain often precedes everything else, and pain can continue after blisters heal ([[post-herpetic-neuralgia|post-herpetic neuralgia]]).',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Damaged pain fibres fire spontaneously and amplify normal signals – the nerve itself becomes the source of pain, even when the skin has healed. Touch that should feel normal may feel sharp or unpleasant (allodynia).',
      },
      { t: 'why', text: 'This is why the pain can continue when nothing looks wrong externally: the problem is in the signal, not in the skin. It is a real, physical nerve phenomenon – not stress, not imagination.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Sleep broken by pain or by fear of pain when moving.',
          'Eating and talking aggravate it.',
          'Concentration drops; patience runs short.',
          'Touch from others (hugs, haircuts) can hurt.',
          'Mood sags – persistent pain wears people down.',
        ],
      },
      { t: 'everyday', text: 'Track the pain: when, how strong, what worsens it, what helps even a little. That record distinguishes patterns (constant burning vs shocks) which point to different treatments, and it gives your doctor something concrete to work with.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Early antiviral/steroid treatment of the acute illness (as prescribed).',
          'Pain relief suited to type: simple analgesia early; nerve-pain medicines (e.g. amitriptyline, gabapentin, pregabalin) for neuropathic pain – these take weeks and need careful dosing.',
          'Skin care: soft fabrics, lukewarm not hot washing, gentle products.',
          'Sleep support – pain and sleep need treating together.',
          'Pain clinic referral if pain persists despite treatment.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP or pain team, pharmacist (interactions, dosing), neurology or ENT where specific, and psychological support for living with persistent pain.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Is my pain neuropathic – does it need a different medicine?',
          'What are the side effects and how long until it works?',
          'If pain continues past the rash, what are the next steps (including pain clinic)?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'New severe headache unlike anything before, pain with fever/confusion, pain with new weakness or speech problems, or eye pain with vision change: urgent assessment.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Acute herpetic pain reflects ganglionitis and nerve inflammation; post-herpetic neuralgia reflects peripheral and central sensitisation with spontaneous firing in damaged afferents. First-line neuropathic agents follow standard guidance (amitriptyline/duloxetine/gabapentin/pregabalin options), with dose titration and attention to sedation, renal function and interactions. Interventional options (nerve blocks, capsaicin) are considered in specialist pain services for refractory cases, with variable evidence.',
      },
      { t: 'note', text: 'Evidence status: treatments for neuropathic pain generally are evidence-based; specific data for facial post-herpetic pain in RHS are limited, so management is individualised.' },
    ],
    related: ['other-nerve-pain', 'managing-pain', 'sleep-disruption', 'taste-disturbances'],
  },
  {
    slug: 'other-nerve-pain',
    figure: 'nerve-damage',
    title: 'Other nerve-related pain',
    summary:
      'Headache, neck pain, scalp sensitivity or aching elsewhere can overlap with recovery – and sometimes have separate causes.',
    keywords: ['nerve pain', 'head pain', 'scalp pain', 'neck pain', 'burning skin pain', 'other pain'],
    sources: ['nhs-migraine', 'nhs-shingles'],
    reviewed: R,
    urgent:
      'Nerve pain with fever, limb weakness, loss of bladder/bowel control or new neurological deficits needs emergency assessment – call 999 or A&E.',
    quick: [
      {
        t: 'p',
        text: 'Nerve-related pain can extend beyond the face: scalp tenderness, aching behind the ear, neck tension or shooting pains in the head and neck.',
      },
      {
        t: 'p',
        text: 'Some of this comes from the same inflammation; some comes from guarding, stress, poor sleep or separate conditions. Getting the label right matters because the treatments differ.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Pain that behaves like nerve pain (burning, shooting, sensitivity) or muscular pain (aching, tight, movement-related) in areas beyond the classic facial zone.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Related sensory nerves share pathways with the facial nerve, and shingles inflammation can spread along adjacent structures. Separately, pain in the neck, jaw and scalp commonly develops from tension, teeth-grinding and stress during recovery – it is associated but not caused by the virus itself.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Either direct nerve irritation (same mechanism as [[facial-nerve-pain]]) or secondary musculoskeletal pain from guarding, posture and stress. Jaw pain can also come from chewing difficulty on one side or from the temporomandibular joint.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Headaches and scalp tenderness make haircuts or rest uncomfortable.',
          'Neck and shoulder tension compounds fatigue.',
          'Sleep disruption from position-dependent pain.',
        ],
      },
      { t: 'everyday', text: 'Note where the pain is and what moves it. Pain that follows a nerve pattern, pain that eases with movement and massage, and pain that beats with your pulse are three different conversations – bring that distinction to your appointment.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Matching treatment to type: nerve-pain medicines vs simple analgesia vs physiotherapy.',
          'Physiotherapy and posture work for neck/jaw components.',
          'Relaxation and jaw massage; dental review if jaw pain persists.',
          'Sleep and stress support – both amplify pain.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, physiotherapist, dentist (jaw/dental causes), pharmacist, and pain services for persistent problems.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Is this nerve pain, muscle pain, or something separate?',
          'Do I need dental or physiotherapy input?',
          'What red flags should prompt re-referral?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Sudden severe “thunderclap” headache, pain with fever or neck stiffness, pain with new weakness, speech or vision changes, or pain after a fall/head injury: urgent or emergency assessment.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Dermatomal patterns beyond V1–V3 distribution suggest involvement of adjacent sensory nerves or a different process. Temporomandibular disorder frequently coexists with facial palsy (uneven bite, altered chewing) and responds to conservative management: soft diet, jaw exercises, physiotherapy, and dental review for occlusal changes.',
      },
    ],
    related: ['facial-nerve-pain', 'migraines-and-headaches', 'managing-pain', 'fatigue-and-stamina'],
  },
  {
    slug: 'taste-disturbances',
    title: 'Taste disturbances',
    summary:
      'Food tastes bland, metallic or strange on one side – a direct effect of the facial nerve’s taste fibres.',
    keywords: ['taste', 'no taste', 'metallic taste', 'dysgeusia', 'food tastes different', 'ageusia'],
    sources: ['fpuk', 'pubmed-sweeney-gilden'],
    reviewed: R,
    urgent:
      'Taste changes alone rarely need emergency care, but with facial weakness and other neurological symptoms, seek urgent assessment as something new.',
    quick: [
      {
        t: 'p',
        text: 'The facial nerve carries taste from the front of your tongue. When it is affected, food may taste bland, flat, metallic or odd – often only on one side.',
      },
      {
        t: 'p',
        text: 'Taste usually improves as the nerve recovers, sometimes with a distorted phase first. It affects appetite and enjoyment of food, which matters more than people realise.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Reduced or altered taste (hypogeusia, ageusia or [[dysgeusia]]). People notice food “has no point”, salt or sweet needs boosting, or a persistent metallic or bitter edge.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'The chorda tympani – a taste branch of the [[facial-nerve]] – runs through the middle ear exactly where the inflammation sits. This is why taste changes appear in [[ramsay-hunt-syndrome]] and in Bell’s palsy.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Taste signals from the front two-thirds of the tongue are not reaching the brain properly. Saliva changes (dry mouth) and reorganising nerve signals during recovery can add distortion.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Meals feel pointless; appetite drops or people over-salt/over-sugar food.',
          'Cooking and social eating lose their pleasure.',
          'Weight loss or nutrition problems if it persists.',
          'Smell and taste confusion – food seems “wrong” even when smell is intact.',
        ],
      },
      { t: 'everyday', text: 'Practical aids: strong flavours (herbs, citrus, spices, texture variety), cold food if hot food tastes metallic, good mouth hygiene, and eating with others when motivation is low. If weight is dropping, tell your GP – dietetic input helps.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Time: most taste disturbance improves as the nerve recovers.',
          'Flavour strategies and texture variety (dietitian advice if needed).',
          'Review of medicines that affect taste (pharmacist can check).',
          'Oral health care; treat dry mouth if present.',
          'Smell training where smell is also reduced.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, dietitian, dentist, pharmacist, and ENT where taste problems persist beyond the expected recovery window.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Is my taste loss expected with my nerve injury?',
          'How long does it usually take to return?',
          'Should I be referred if it has not improved by [timeframe]?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Taste loss alone is not an emergency. Sudden loss of taste and smell together with other new neurological symptoms, or inability to eat or drink: prompt assessment.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Chorda tympani dysfunction produces ipsilateral anterior tongue taste loss; patients often compensate with contralateral reinnervation or central adaptation, which is why complete ageusia is uncommon and recovery often appears to “normalise” unevenly. Glossopharyngeal (posterior tongue) taste is carried by a different nerve and is typically spared. Burning mouth sensations during recovery are described and usually settle.',
      },
    ],
    related: ['facial-nerve-damage', 'fatigue-and-stamina', 'facial-nerve-pain'],
  },
  {
    slug: 'dry-eyes',
    figure: 'eye-closure',
    title: 'Dry eyes',
    summary:
      'Gritty, sore or burning eyes from reduced tearing and incomplete closure – a direct and manageable consequence.',
    keywords: ['dry eye', 'gritty eye', 'sore eye', 'eyes burning', 'tears'],
    sources: ['nhs-dry-eyes', 'fpuk'],
    reviewed: R,
    urgent:
      'Eye pain, increasing redness, light sensitivity, discharge or blurred vision need same-day assessment – the cornea can deteriorate quickly.',
    quick: [
      {
        t: 'p',
        text: 'The facial nerve tells your tear gland to produce tears. When it is affected, the eye dries out – feeling gritty, burning or tired, especially by the end of the day.',
      },
      {
        t: 'p',
        text: 'Dryness combines with incomplete blinking to risk the cornea. Lubricating drops, night ointment and protection are simple, and they prevent serious complications.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Not enough tears, or tears of poor quality: grittiness, burning, watering (paradoxically, eyes water when irritated), redness, blurring that clears after blinking.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Two mechanisms: reduced tear production (parasympathetic fibres of the [[facial-nerve]] are affected) and reduced blink (muscle weakness). Both are recognised features of facial palsy, including [[ramsay-hunt-syndrome]].',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Tears spread across the eye with every blink. Less tearing plus fewer blinks means parts of the cornea are left exposed and dry – usually the lower part between blinks. Exposure then causes inflammation and further discomfort.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Screens become hard work (we blink less when concentrating).',
          'Wind and air conditioning sting.',
          'Driving at night is uncomfortable.',
          'Eyes feel heavy; vision blurs intermittently.',
        ],
      },
      { t: 'everyday', text: 'Build a routine: drops on waking, midday, late afternoon; ointment and tape at night; glasses outdoors. Put the bottle where you will see it. Missed doses are the most common reason people stay uncomfortable.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Preservative-free lubricating drops/gel during the day.',
          'Ointment at night; tape the eye closed as advised.',
          'Glasses or wraparound protection outside; humidifier in dry rooms.',
          'Screen breaks with deliberate blinking.',
          'Ophthalmology review if symptoms persist despite routine care.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP and practice nurse, optometrist (assessment of tear film and cornea), ophthalmologist (if the cornea is at risk), and your facial palsy team.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Is my eye closing fully – how should I protect it at night?',
          'Which drops – how often, and are the preservative-free ones worth it?',
          'Should an optometrist or ophthalmologist check my cornea?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Same day for: pain, redness that is worsening, light sensitivity, persistent blurred vision, or discharge. These can indicate corneal damage, which needs prompt treatment to protect sight.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Facial palsy-related dry eye combines lacrimal hypofunction (parasympathetic disruption) with exposure from lagophthalmos. Assessment includes fluorescein staining for exposure keratopathy, Schirmer testing where useful, and tear break-up time. Management escalates from lubrication to moisture chambers, ointments, taping, and in persistent exposure, surgical options (temporary tarsorrhaphy, weights) – reserved for significant or non-healing cases.',
      },
      { t: 'note', text: 'Evidence status: lubrication and protection are consensus mainstays supported by physiological rationale; trials of specific regimens in facial palsy are limited, but the risk of doing nothing is well documented in case reports of corneal complications.' },
    ],
    related: ['difficulty-blinking', 'facial-paralysis', 'eye-care', 'dry-eyes'],
  },
  {
    slug: 'difficulty-blinking',
    figure: 'eye-closure',
    title: 'Difficulty blinking or closing the eye',
    summary:
      'When the eyelid will not close fully, the eye loses its protection – the most important symptom to manage correctly.',
    keywords: ['eye wont close', 'blink problem', 'lagophthalmos', 'cannot close eye', 'eye closure'],
    sources: ['fpuk', 'nhs-dry-eyes'],
    reviewed: R,
    urgent:
      'If your eye will not close, begin protection today (drops, ointment, taping) and contact your GP or eye service for advice – do not wait for the next routine appointment.',
    quick: [
      {
        t: 'p',
        text: 'Facial nerve weakness can stop the eyelid closing completely – especially during sleep. The cornea then dries out, which can threaten your sight.',
      },
      {
        t: 'p',
        text: 'This is the one symptom to take seriously immediately: day drops, night ointment and taping, glasses outdoors, and prompt review if the eye becomes painful, red or your vision changes.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Incomplete closure (lagophthalmos): a gap remains when you squeeze your eyes shut, or the eye stays partly open when you sleep. Blinking may also be weak or infrequent, so the tear film is not spread.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'The orbicularis oculi muscle, which closes the lid, is supplied by the [[facial-nerve]]. In [[ramsay-hunt-syndrome]] with significant palsy, eye closure is commonly affected – it is one of the first things doctors check.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Without full closure and blinking, the cornea’s tear layer breaks down. Dry spots form, especially along the lower third of the eye. Corneal nerves then signal burning – the body’s warning system.',
      },
      { t: 'why', text: 'Corneal damage can occur within hours to days of poor closure, and it can happen silently overnight. This is why night-time protection matters more than daytime discomfort.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Grittiness and burning that worsens through the day.',
          'Light sensitivity; blurred vision that improves with blinking.',
          'Fear about the eye – which is proportionate: this is a real risk.',
          'Night routine adds steps when you are already exhausted.',
        ],
      },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ol',
        items: [
          'Lubricating drops/gel frequently during the day.',
          'Ointment applied at night, then tape the eye gently closed (skin-friendly tape).',
          'Glasses or sunglasses outdoors; a moisture chamber or eye patch if advised.',
          'Check closure every night in a mirror until movement returns.',
          'Ophthalmology review for persistent exposure or any corneal change.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP (initial advice and referral), optometrist (corneal checks), ophthalmologist (specialist management), and your facial palsy/ENT team.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Exactly how should I tape my eye, and with what?',
          'How often should my cornea be checked?',
          'What are the signs that mean “come back immediately”?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Same day: eye pain, redness, light sensitivity, discharge, or blurred vision. Any inability to close the eye should be reported so protection is set up without delay.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Assessment of lid closure: ask the patient to close gently then tightly, measure the interpalpebral fissure, and stain with fluorescein to identify exposure keratopathy distribution. Grading systems (e.g. by extent of exposure) guide escalation. Night-time taping technique: close the lid manually, apply tape horizontally across the closed lid without pulling the skin. Persistent exposure may require botulinum toxin to the levator (to induce closure), temporary tarsorrhaphy or lid weights in selected cases.',
      },
      { t: 'note', text: 'This symptom has a clear hierarchy: protection first, rehabilitation second, procedures third. Skipping protection while pursuing rehab is the classic preventable mistake.' },
    ],
    related: ['dry-eyes', 'facial-paralysis', 'eye-care', 'facial-rehabilitation'],
  },
  {
    slug: 'sleep-disruption',
    title: 'Sleep disruption',
    summary:
      'Pain, tinnitus, worry and a changed face all attack sleep – and poor sleep then magnifies every other symptom.',
    keywords: ['sleep', 'insomnia', 'cant sleep', 'tinnitus sleep', 'waking at night', 'exhausted'],
    sources: ['nhs-insomnia', 'bta', 'nhs-tinnitus'],
    reviewed: R,
    urgent:
      'Sleep disruption does not usually need emergency care, but severe mood changes, self-harm thoughts, or confusion/fever require urgent help – contact your GP or call 111, or 999 in immediate danger.',
    quick: [
      {
        t: 'p',
        text: 'Sleep suffers after Ramsay Hunt syndrome from many directions: ear pain, tinnitus in the quiet, anxiety, steroids that energise, and worry about the face.',
      },
      {
        t: 'p',
        text: 'Sleep is not a luxury here – it drives healing, mood and pain sensitivity. Practical sleep strategies plus treating the underlying contributors (pain, tinnitus) make a real difference; ask for help rather than lying awake for months.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Difficulty falling asleep, waking in the early hours and not returning, unrefreshing sleep, or sleeping too much yet still exhausted.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Direct: night-time pain, [[tinnitus]] that is loudest in quiet rooms, dizziness when lying down, steroid treatment that can cause insomnia. Indirect: anxiety, low mood, daytime inactivity and disrupted routine.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Arousal systems stay switched on: pain signals, threat monitoring (“is my face getting worse?”) and internal sounds all compete with sleep pressure. Then the worry about not sleeping keeps the cycle going.',
      },
      { t: 'why', text: 'Sleep loss lowers pain thresholds and worsens concentration, mood and fatigue – which increases worry about symptoms – which further disrupts sleep. Breaking the cycle at any point (usually treating pain or tinnitus first) helps the whole system.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Mornings are brutal; cognitive symptoms ([[concentration-problems|concentration]], memory) worsen.',
          'Patience runs out; relationships strain.',
          'Driving becomes risky when severely sleep-deprived.',
          'Motivation for rehab exercises evaporates.',
        ],
      },
      { t: 'everyday', text: 'Aim for a boring, consistent routine: fixed wake time even after a bad night, no screens for the last hour if you can manage it, cool dark room, and gentle sound (rain, radio at low volume) for tinnitus. Naps before mid-afternoon if you must nap, and capped at 20–30 minutes.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Treat the drivers: nerve pain medicines, tinnitus strategies, positional advice for dizziness.',
          'Sleep hygiene routine (above).',
          'CBT for insomnia (CBT-I) – the first-line treatment for persistent insomnia; ask about NHS options.',
          'Short-term sleep medication only with a doctor’s guidance – dependence and tolerance are real.',
          'Review of any medicines that disrupt sleep.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, pharmacist (medicine review), audiology (tinnitus), psychological therapists (CBT-I, CBT for anxiety), and sleep services where problems persist.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'What is driving my insomnia – pain, tinnitus, steroids, mood?',
          'Is CBT for insomnia available to me?',
          'Are any of my medicines making sleep worse?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'If you are having thoughts of harming yourself or feel unable to cope: contact 999, NHS 111, or your GP urgently – you deserve immediate support. Severe insomnia with unusual symptoms (confusion, hallucinations) also needs prompt review.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Insomnia disorder criteria include >3 months of difficulty with daytime consequences; subacute insomnia after acute illness is common and often improves with time and behavioural measures. CBT-I (stimulus control, sleep restriction, cognitive work) has durable effect sizes superior to hypnotics in guidelines. Tinnitus-related insomnia benefits from sound enrichment at levels below the tinnitus percept plus CBT-informed strategies; sedating antihistamines and anticholinergics are discouraged as routine sleep aids.',
      },
      { t: 'note', text: 'Evidence status: CBT-I for insomnia and CBT-informed approaches for tinnitus distress are well supported; supplements marketed for sleep lack consistent evidence and can interact with medicines – check with a pharmacist.' },
    ],
    related: ['tinnitus', 'fatigue-and-stamina', 'anxiety', 'depression', 'managing-pain'],
  },
  {
    slug: 'fatigue-and-stamina',
    title: 'Fatigue and reduced stamina',
    summary:
      'Bone-deep tiredness that rest does not fix – one of the most common and least understood long-term effects.',
    keywords: ['fatigue', 'exhausted', 'no energy', 'stamina', 'tired all the time', 'post viral fatigue'],
    sources: ['nhs-fatigue', 'nhs-migraine'],
    reviewed: R,
    urgent:
      'Extreme exhaustion with chest pain, breathlessness, or sudden neurological change is an emergency – call 999. Fatigue with severe low mood needs prompt mental health support.',
    quick: [
      {
        t: 'p',
        text: 'Fatigue after Ramsay Hunt syndrome is profound physical and mental tiredness: you sleep but wake unrefreshed, and small tasks take everything you have.',
      },
      {
        t: 'p',
        text: 'It has real physiological drivers – disrupted sleep, pain, the energy cost of healing, balance and hearing effort, and emotional strain. It is not laziness. Pacing (not pushing, not collapsing) is the core management strategy.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'A persistent lack of energy disproportionate to activity, often with “crashes” after overdoing it. Mental tasks (reading, decisions) can tire you as much as physical ones.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Recovery is energetically expensive: the immune system worked hard, nerves are repairing, sleep has been broken, pain drains attention, and simply processing sound with one ear takes extra brain effort. Fatigue is a normal part of recovery – and sometimes a long-term companion.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Likely a combination: ongoing inflammatory signalling, disrupted sleep architecture, deconditioning from inactivity, effort-based sensory processing, and mood factors. There is no single blood test for it – which does not make it less real.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Work days become impossible; part-time or adjusted hours may be needed.',
          'Household tasks get deprioritised; guilt follows.',
          'Social events are attended then paid for with days of exhaustion.',
          'Rehab exercises get skipped when energy is already spent.',
        ],
      },
      { t: 'everyday', text: 'Pacing in practice: plan the day with activity and rest before you start (not “stop when I crash”), split tasks (sit down for some of them), keep a rough weekly balance, and treat a bad day as information rather than failure. The 3-day “boom and bust” pattern is the main thing to avoid.' },
      { t: 'note', text: 'Reading this on a low-energy day? Tap “Focus view” at the very top of any article – it hides figures and related links and enlarges prose so reading itself costs less energy. Your choice is remembered on this device.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Pacing and activity planning (occupational therapy can teach this properly).',
          'Sleep optimisation and treatment of pain/tinnitus as drivers.',
          'Graded return to activity – steady, not heroic.',
          'Medical review: check for treatable contributors (thyroid, anaemia, sleep apnoea, medication effects) where fatigue persists.',
          'Workplace adjustments; benefits advice where work is affected.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP (screen for contributors), occupational therapist (pacing, work strategies), physiotherapist (graded activity), psychologist, and benefits/work advisers.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Could anything else be contributing to my fatigue (bloods, sleep review)?',
          'How do I pace without losing fitness?',
          'I am struggling to work – what are my options (fit note, adjustments)?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'New severe fatigue with chest pain, breathlessness, palpitations, fever, or sudden neurological change: prompt assessment. Otherwise, persistent fatigue is reviewed routinely – but it should still be reviewed, not dismissed.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Post-viral fatigue mechanisms are researched broadly (autonomic dysfunction, immune signalling, sleep disruption, deconditioning) though RHS-specific studies are sparse. Screening for secondary causes (FBC, TFTs, glucose/HbA1c, ferritin as indicated, BP, medication review, sleep apnoea questionnaires) is proportionate when fatigue persists beyond expected recovery. Occupational therapy-based pacing programmes and graded activity are supported in rehabilitation literature; comparative trials specific to RHS are lacking.',
      },
    ],
    related: ['sleep-disruption', 'concentration-problems', 'memory-difficulties', 'activity-pacing'],
  },
  {
    slug: 'concentration-problems',
    title: 'Concentration problems',
    summary:
      'Losing the thread mid-sentence, re-reading the same paragraph, unable to hold a thought – common and exhausting.',
    keywords: ['concentration', 'brain fog', 'cant focus', 'attention', 'focus problems', 'poor concentration'],
    sources: ['nhs-fatigue', 'nhs-insomnia'],
    reviewed: R,
    urgent:
      'Sudden, severe confusion, speech difficulty, seizures or severe headache are emergency signs – call 999. New cognitive problems after illness deserve prompt GP review.',
    quick: [
      {
        t: 'p',
        text: 'Many people find they cannot concentrate as they did: losing track in meetings, abandoning tasks halfway, unable to read more than a page.',
      },
      {
        t: 'p',
        text: 'It usually reflects a combination of fatigue, poor sleep, effortful listening, medication effects and stress – not declining intelligence. It often improves as sleep, pain and overload are addressed.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Reduced ability to sustain and shift attention: tasks take longer, mistakes increase, multi-tasking falls apart, and mental effort feels physically tiring.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Direct routes: sleep disruption, tinnitus, pain and fatigue all consume attention. Listening with one ear or straining to follow conversation uses cognitive resources that used to be free. Stress and low mood add further drag. There is no evidence that RHS directly damages the thinking parts of the brain – the load explains most of it.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Attention is a limited resource. When more of it is spent on hearing, monitoring symptoms, managing pain or just staying awake, less remains for the task in front of you. This is “cognitive load”, and it is measurable as worse performance – not as character flaws.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Work: meetings, paperwork, decisions all take longer.',
          'Reading: re-reading paragraphs, giving up on books.',
          'Conversation: losing track of who said what.',
          'Mistakes: missed appointments, lost items, unpaid bills – then self-criticism.',
        ],
      },
      { t: 'everyday', text: 'Structures that genuinely help: single-tasking; written lists and calendar reminders; important conversations with a notepad; reducing background noise; tackling hard tasks at your best time of day; and saying “let me write that down” instead of pretending you caught it.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Treat the drivers first: sleep, pain, tinnitus, mood.',
          'Externalise memory: notes, lists, alarms, shared calendars.',
          'Environmental control: quiet, one thing at a time, no TV “for company” while working.',
          'Occupational therapy for cognitive strategies and work adjustments.',
          'Graded return to demanding tasks after rest.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, occupational therapist, neuropsychology where cognitive problems are marked and persistent (to test and plan), psychology for mood links, and workplace occupational health.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Could sleep, medicines or mood be driving this?',
          'Would a cognitive assessment help if it does not improve?',
          'What workplace adjustments would be reasonable while I recover?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Sudden confusion, new disorientation, inability to recognise people or places, or confusion with fever/headache: emergency assessment. Gradual cognitive difficulty: routine review, but do report it.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Subjective cognitive complaints after viral illness are common and correlate strongly with fatigue, sleep disturbance, depression and pain rather than with focal neurological injury. Formal neuropsychological testing can quantify deficits and guide accommodations where complaints persist or affect work. Screening questionnaires for depression, anxiety and insomnia help identify treatable contributors. Evidence that RHS specifically causes focal cognitive impairment is limited – attribution should be careful in both directions.',
      },
    ],
    related: ['memory-difficulties', 'fatigue-and-stamina', 'sleep-disruption', 'anxiety'],
  },
  {
    slug: 'memory-difficulties',
    title: 'Memory difficulties',
    summary:
      'Forgetting names, appointments and why you walked into a room – usually attention and sleep problems wearing a memory costume.',
    keywords: ['memory', 'forgetful', 'cant remember', 'memory loss', 'forgetting things'],
    sources: ['nhs-fatigue', 'nhs-mental-health'],
    reviewed: R,
    urgent:
      'Rapid memory decline, confusion, seizures or severe headache are emergency signs – call 999. New or worsening memory problems need GP assessment to rule out other causes.',
    quick: [
      {
        t: 'p',
        text: 'People often report worse memory after illness: forgetting words, misplacing things, losing the thread of a conversation.',
      },
      {
        t: 'p',
        text: 'Most of the time this is an attention and sleep problem – information is not being encoded properly in the first place, rather than being lost. It usually improves. Sudden or progressive memory change deserves medical review.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Trouble learning new information or recalling things you know: names, words, plans, where you put the keys. Distinguish this from confusion (not knowing where you are or what is happening), which is different.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'There is no established mechanism by which [[ramsay-hunt-syndrome|rhs]] directly damages memory circuits. What it does do: disrupt sleep, drain attention ([[concentration-problems]]), cause pain and tinnitus, and stress the system – all of which make memory performance worse.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Memory encoding requires attention. If half your brain is monitoring a ringing ear, tracking a one-sided conversation and planning how to cope, very little gets written down for later retrieval. Retrieval is also slower under fatigue – the word comes eventually, just not in time.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Repeated questions frustrate family and embarrass you.',
          'Missed appointments or double-bookings.',
          'Loss of confidence: “am I getting early dementia?” is a common fear.',
          'Work tasks that depend on recall become stressful.',
        ],
      },
      { t: 'everyday', text: 'Externalise everything: a single notebook by the door, phone alarms labelled with what to do, automatic bill payments where possible, and telling people “I may need you to repeat that – it is not that I do not care”. Systems beat effort.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Fix the drivers: sleep, pain, tinnitus, mood.',
          'Compensatory strategies (lists, alarms, routines, keeping items in fixed places).',
          'Occupational therapy or cognitive rehabilitation where difficulties persist.',
          'GP review: bloods, medicines, mood and sleep assessment.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, occupational therapist, psychologist, pharmacist (medicine review), and memory services where symptoms are progressive or atypical.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'Could sleep, mood or medication explain my memory problems?',
          'Do I need any tests?',
          'Would a formal memory assessment be useful if this continues?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Sudden confusion, new memory loss over hours or days, or confusion with fever, head injury or severe headache: emergency assessment. Gradual decline: book a routine appointment and mention any family history.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Subjective memory complaints are a common feature of fatigue states, depression and insomnia; objective testing often shows attention/processing speed effects rather than amnestic profiles. Red flags for organic pathology: progressive course over months, focal neurological signs, early disorientation, significant functional decline unrelated to mood/sleep, or atypical features prompting imaging/referral.',
      },
    ],
    related: ['concentration-problems', 'fatigue-and-stamina', 'sleep-disruption', 'depression'],
  },
  {
    slug: 'anxiety',
    title: 'Anxiety',
    summary:
      'Worry about recovery, fear of recurrence, and hypervigilance about every twitch – a normal response to an frightening illness.',
    keywords: ['anxiety', 'worry', 'panic', 'fear', 'anxious about health', 'health anxiety'],
    sources: ['nhs-anxiety', 'nhs-mental-health'],
    reviewed: R,
    urgent:
      'Severe panic, chest pain, self-harm thoughts or feeling unable to stay safe need urgent help – call 111, your GP, or 999 in immediate danger or crisis.',
    quick: [
      {
        t: 'p',
        text: 'Feeling anxious after Ramsay Hunt syndrome is common and understandable: the illness was sudden, the face in the mirror changed, and the future became uncertain.',
      },
      {
        t: 'p',
        text: 'Anxiety is not weakness, and it is not “just in your head” – it has physical symptoms (racing heart, tight chest, sleep loss) that make everything else harder. It responds well to support, and asking for help early works better than white-knuckling.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Persistent worry, restlessness, irritability, muscle tension, racing heart, difficulty switching off. In health anxiety, the focus is monitoring symptoms for signs of disaster. Panic attacks are surges of intense fear with physical symptoms.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Triggers are obvious: fear about facial recovery, worry about hearing, dread of recurrence, self-consciousness, and the shock of a sudden change in appearance or ability. Uncertainty is fuel for anxiety – and prognosis is genuinely uncertain, which makes reassurance hard to find.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'The threat system stays activated. Adrenaline and cortisol prepare you for danger that is not coming, producing physical symptoms that then look like “proof” something is wrong – a loop that feeds itself.',
      },
      { t: 'why', text: 'Hypervigilance after a health scare is protective by design: your brain is scanning for the next threat. The problem is that scanning turns every normal twitch into a signal, which increases anxiety further.' },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Constant internet searching – which mostly increases fear.',
          'Avoiding mirrors, photos, social events.',
          'Asking repeatedly for reassurance from family.',
          'Sleep, concentration and patience all suffer.',
          'Physical symptoms: chest tightness, dizziness, stomach upset.',
        ],
      },
      { t: 'everyday', text: 'What helps: set a fixed, limited time for symptom research (then stop); keep follow-up appointments as your container for worry (“I will take it to the appointment”); talk to someone who knows; and when the physical symptoms surge, slow the exhale – longer out-breaths calm the system fastest.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Talking therapies: CBT is well evidenced for health anxiety and generalised anxiety – ask about NHS talking services or IAPT-style referrals.',
          'Physical calming: breathing exercises, reduced caffeine, regular sleep rhythm.',
          'Peer support: people who actually understand (facial palsy and tinnitus groups).',
          'Medication in some cases, decided with a doctor – not a failure, a tool.',
          'Limit reassurance-seeking and doom-scrolling deliberately.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, psychological therapists (CBT), NHS talking therapies services, charities with helplines (Mind, RNID for hearing-related distress), and your specialist team for honest clinical updates.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'I am struggling with worry – can I access talking therapy?',
          'Are my symptoms under control medically, so I know what is “expected”?',
          'What follow-up plan will help me stop constantly monitoring?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Panic that does not settle, chest pain, fainting or breathing difficulty needs medical assessment to exclude physical causes. Thoughts of self-harm: emergency support (999 or NHS 111) – you should never carry that alone.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Health anxiety (illness anxiety disorder frameworks) responds to CBT targeting checking, avoidance and reassurance-seeking behaviours; briefly described approaches include behavioural experiments and attention retraining. Anxiety prevalence rises after facial disfigurement and sensory disability in the literature on facial palsy and hearing loss, supporting routine screening rather than waiting for disclosure. Differentiate adjustment reactions (expected, often self-limiting) from disorders needing structured treatment.',
      },
      { t: 'note', text: 'Evidence status: CBT and related talking therapies have good evidence for anxiety in long-term conditions; RHS-specific trials are lacking, but the mechanisms targeted are the same.' },
    ],
    related: ['depression', 'social-isolation', 'sleep-disruption', 'tinnitus', 'concentration-problems'],
  },
  {
    slug: 'depression',
    title: 'Depression',
    summary:
      'Persistent low mood, loss of interest and hopelessness – treatable, and more common after a condition like this than most people expect.',
    keywords: ['depression', 'low mood', 'hopeless', 'no interest', 'feeling down', 'cant go on'],
    sources: ['nhs-depression', 'nhs-mental-health'],
    reviewed: R,
    urgent:
      'Thoughts of self-harm or suicide need immediate help – call 999, go to A&E, or contact a crisis line (Samaritans 116 123, 24/7). Urgent same-day mental health support is available from your GP or NHS 111.',
    quick: [
      {
        t: 'p',
        text: 'Depression after Ramsay Hunt syndrome is a recognised response to sudden disability, visible change, pain, sleep loss and uncertainty – and it deserves treatment in its own right.',
      },
      {
        t: 'p',
        text: 'Signs: low mood most days, no interest or pleasure, disrupted sleep or oversleeping, guilt or worthlessness, low energy beyond the illness itself, and thoughts that life is not worth living. Help works – start with your GP.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'A persistent low state affecting mood, interest, energy, sleep, appetite, concentration and self-worth. It is different from grief or bad days: it interferes with functioning and does not lift with distraction.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'The pathways are direct and indirect: visible facial change and loss of confidence; hearing and communication barriers; constant [[tinnitus]]; sleep and pain; forced dependence; grief for the life you had a fortnight earlier. Depression is a medical complication of difficult circumstances, not a character flaw.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Mood regulation involves brain chemistry, sleep, activity, social connection and meaning. When several of those are disrupted at once – as they are in this illness – the system can tip into a depressive state that then maintains itself through withdrawal and negative thinking.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Skipping rehab, appointments and self-care – which worsens outcomes.',
          'Isolation from friends and family.',
          'Work performance and attendance decline.',
          'Relationships strain; guilt about “being a burden”.',
          'In severe cases, thoughts of self-harm.',
        ],
      },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Talking therapy (CBT, counselling) – first-line for moderate depression.',
          'Antidepressants where appropriate – they correct chemistry enough to let therapy and life work; discuss with your GP.',
          'Behavioural activation: scheduled small activities even when motivation is absent.',
          'Physical activity at your capacity – even short walks have evidence behind them.',
          'Peer support and staying connected, one person at a time if needed.',
          'Treat the drivers: pain, sleep, tinnitus.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP (assessment, therapy referral, medication), NHS talking therapies, psychological therapists, psychiatric services where severe, and crisis services when safety is at risk.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'I think I may be depressed – can we assess it properly?',
          'What are my options: therapy, medication, or both?',
          'How do we monitor whether it is working?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'If you are thinking of harming yourself, or life feels unbearable: contact 999, go to A&E, call NHS 111, or use urgent GP out-of-hours services immediately. You deserve urgent help, and asking for it is the right thing to do.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Validated screening (PHQ-9 or equivalent) helps track severity objectively across appointments. Post-stroke and post-facial-palsy depression literature shows elevated rates compared with general populations, with facial disfigurement, communication difficulty and fatigue among associated factors. First-line management per NICE: guided self-help and psychological therapies for mild–moderate depression; antidepressant consideration for moderate–severe or persistent presentations, with monitoring for side effects and response timelines (2–4 weeks).',
      },
      { t: 'note', text: 'Evidence status: depression treatment evidence is strong in general; specific studies in RHS are limited, which is a research gap rather than a reason to under-treat.' },
    ],
    related: ['anxiety', 'social-isolation', 'fatigue-and-stamina', 'sleep-disruption'],
  },
  {
    slug: 'social-isolation',
    title: 'Social isolation',
    summary:
      'Withdrawing because conversation is exhausting, appearance feels different or nobody seems to understand.',
    keywords: ['isolation', 'lonely', 'withdrawing', 'avoiding people', 'socialising', 'alone'],
    sources: ['nhs-mental-health', 'rnid', 'fpuk'],
    reviewed: R,
    urgent:
      'Isolation that is leading to thoughts of self-harm or crisis needs urgent help – call Samaritans on 116 123, contact your GP or 111, or 999 in immediate danger.',
    quick: [
      {
        t: 'p',
        text: 'Many people pull back after Ramsay Hunt syndrome: conversation is effortful, the face feels conspicuous, energy is scarce and explaining feels pointless.',
      },
      {
        t: 'p',
        text: 'Isolation feeds depression and slows recovery. The fix is not “push yourself harder” – it is smaller, better-designed contact: chosen people, chosen settings, honest information, and support groups where nobody needs an explanation.',
      },
    ],
    plain: [
      { t: 'h3', text: '1. What this symptom means' },
      {
        t: 'p',
        text: 'Spending less time with people than you want to, feeling lonely even around others, or avoiding gatherings, calls and work socials.',
      },
      { t: 'h3', text: '2. How it relates to Ramsay Hunt syndrome' },
      {
        t: 'p',
        text: 'Several forces push towards isolation: following conversation with one ear is exhausting ([[single-sided-deafness]]), being stared at or questioned about the face, worry about how you sound or look, fatigue limiting what you can do, and the sheer effort of pretending to be fine.',
      },
      { t: 'h3', text: '3. What is happening in the body' },
      {
        t: 'p',
        text: 'Avoidance starts as sensible self-protection – noisy rooms genuinely are harder, people genuinely can be awkward. But avoidance grows: the longer you stay away, the more unfamiliar and threatening contact feels, and the less practice you get at coping with it.',
      },
      { t: 'h3', text: '4. How it may affect everyday life' },
      {
        t: 'ul',
        items: [
          'Friendships fade from neglect, not from conflict.',
          'Work networking and team events get avoided.',
          'Family life strains when the only conversations are about the condition.',
          'Loneliness worsens mood, sleep and fatigue – a vicious cycle.',
        ],
      },
      { t: 'everyday', text: 'Design contact rather than waiting to feel like it: one planned short visit or call with a safe person each week, in a quiet setting, with a defined end time (“I need to leave by four”). Success is measured in connection kept, not hours endured.' },
      { t: 'h3', text: '5. What support or treatment may help' },
      {
        t: 'ul',
        items: [
          'Tell two people what is actually going on – people cannot support what they cannot see.',
          'Practical communication aids: quieter venues, good lighting for lip-reading, one conversation at a time.',
          'Support groups: Facial Palsy UK, RNID/BTA communities – being understood without explaining is restorative.',
          'Graded re-engagement, ideally with a therapist if avoidance is entrenched.',
          'Treat depression/anxiety if present – isolation and mood move together.',
        ],
      },
      { t: 'h3', text: '6. Which professionals may help' },
      {
        t: 'p',
        text: 'GP, psychological therapists, occupational therapists (social participation), support groups, and befriending or community services through local councils or charities.',
      },
      { t: 'h3', text: '7. What to discuss with your doctor' },
      {
        t: 'ask',
        items: [
          'I have stopped seeing people – can we talk about mood and support?',
          'Are there local groups or services you recommend?',
          'How do I explain my condition to people at work without over-sharing?',
        ],
      },
      { t: 'h3', text: '8. When it may need urgent assessment' },
      {
        t: 'urgent',
        text: 'Isolation itself is not an emergency – but if it comes with thoughts of self-harm or total inability to cope, seek urgent help (999 / NHS 111 / GP) immediately.',
      },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Social participation is increasingly treated as a health outcome in its own right in rehabilitation. Communication barriers (auditory and facial) predict reduced participation in facial palsy and hearing loss populations; interventions that combine communication strategy training with behavioural activation address both sides of the problem. Peer support evidence in long-term conditions shows benefits for self-efficacy and isolation, though RHS-specific trials are limited.',
      },
    ],
    related: ['anxiety', 'depression', 'single-sided-deafness', 'facial-nerve-damage', 'relationships-and-communication'],
  },
];
