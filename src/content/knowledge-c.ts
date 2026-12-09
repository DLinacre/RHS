import type { Topic } from './types';

const R = '2026-12-09';

/** Medical knowledge centre – part C: rehabilitation, recovery and the limits of evidence. */
export const KNOWLEDGE_C: Topic[] = [
  {
    slug: 'hearing-treatment-rehab',
    figure: 'hearing-pathway',
    title: 'Hearing treatment and rehabilitation',
    summary:
      'Some hearing loss recovers, some does not. Testing, monitoring and – where needed – hearing devices and retraining are the pathway.',
    keywords: [
      'hearing rehabilitation',
      'hearing aid',
      'cros',
      'single sided deafness help',
      'audiology',
      'hearing test',
      'sound therapy tinnitus',
    ],
    sources: ['nhs-hearing-loss', 'rnid', 'entuk', 'nhs-tinnitus'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Hearing in the affected ear is tested soon after diagnosis and again later, because it can change. Some people regain hearing; for others the loss is permanent.',
      },
      {
        t: 'p',
        text: 'If hearing does not return, an audiologist can discuss options such as hearing aids, CROS/BiCROS systems for single-sided deafness, and strategies for conversation and noise. None of these restores normal hearing – they help you function better in specific situations.',
      },
    ],
    plain: [
      { t: 'h3', text: 'First: measure it properly' },
      {
        t: 'p',
        text: 'An audiometry test measures how well each ear hears across pitches and how clearly you understand speech. This is your baseline. Repeat testing – often at a few weeks and again at three to six months – shows whether hearing is recovering.',
      },
      { t: 'h3', text: 'If hearing recovers' },
      {
        t: 'p',
        text: 'Many people notice gradual improvement over weeks to months. Even then, some are left with subtle problems: difficulty in noise, sounds seeming duller on one side, or [[diplacusis]] (one ear hearing a sound differently from the other). These are real and worth reporting.',
      },
      { t: 'h3', text: 'If hearing does not recover' },
      {
        t: 'ul',
        items: [
          '**Hearing aids:** may help if some usable hearing remains. They amplify; they do not repair the nerve. Expectations should be realistic – benefit varies.',
          '**CROS/BiCROS systems:** for single-sided deafness, a microphone on the poor side sends sound to the good ear. They help with speech from the deaf side in quiet, but do not create true binaural hearing.',
          '**Implantable options:** bone-anchored devices or cochlear implants are considered in specialist centres for suitable cases – not routine, and assessment is extensive.',
          '**Communication strategies:** seating, lighting, asking for repetition, reducing background noise – often as valuable as devices.',
        ],
      },
      { t: 'why', text: 'Sound reaches the brain from both ears, and the brain uses the comparison to filter noise and locate sound. Losing one side removes that comparison. Devices can redistribute sound, but they cannot recreate the missing comparison – which is why “hearing in noise” often remains hard.' },
      { t: 'h3', text: 'Tinnitus often travels with it' },
      {
        t: 'p',
        text: 'New [[tinnitus]] after hearing loss is common. Sound therapy, hearing aids that amplify environmental sound, and specialist tinnitus support can reduce its impact – even if the sound itself does not vanish. See the tinnitus pages for practical coping strategies.',
      },
      { t: 'everyday', text: 'Practical first steps: get the audiometry done, ask about a referral to the NHS audiology service, tell people which ear hears better, and choose conversations and rooms with care while you adjust.' },
      { t: 'ask', items: ['Can I have audiometry now and a repeat in three months?', 'If hearing does not come back, what are my device options and their limits?', 'Can I be referred to audiology and to a tinnitus service?'] },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Hearing involvement in Ramsay Hunt syndrome may be sensorineural (cochlea/nerve), conductive (middle ear inflammation), or mixed. Audiometry includes pure-tone thresholds, speech discrimination and, where relevant, tympanometry. Prognostic series report wide variation in hearing recovery; factors reported to influence it include initial severity, age and treatment timing, with results differing across studies – no single figure can be quoted reliably for an individual.',
      },
      {
        t: 'p',
        text: 'CROS (contralateral routing of signals) transmits the signal from the deaf side to the hearing ear – via a wire, or wirelessly between two hearing aids. BiCROS adds amplification if the better ear also has some loss. Cochlear implantation for single-sided deafness is available in some NHS centres for defined criteria; bone conduction devices bypass the outer and middle ear.',
      },
      {
        t: 'p',
        text: 'Where tinnitus is bothersome, NICE-referenced approaches include education, sound therapy, cognitive behavioural therapy and hearing aids where hearing loss coexists; medications are not routinely recommended for tinnitus itself.',
      },
      { t: 'note', text: 'Honest limits: no device restores normal two-eared hearing. Anyone promising that is overstating what current technology can do.' },
    ],
    related: ['hearing-loss', 'single-sided-deafness', 'tinnitus', 'hyperacusis', 'captions-and-speech-recognition'],
  },
  {
    slug: 'facial-rehabilitation',
    figure: 'facial-movement',
    title: 'Facial rehabilitation and synkinesis',
    summary:
      'Targeted exercises, specialist physiotherapy and sometimes injections help the face heal as well as it can – and manage unwanted movements.',
    keywords: [
      'facial exercises',
      'rehabilitation',
      'synkinesis',
      'physiotherapy face',
      'facial palsy rehab',
      'botulinum',
      'mirror massage',
    ],
    sources: ['fpuk', 'ninds-bells-palsy'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'As the nerve regrows, the face needs guidance: exercises that restore movement without training wrong patterns, protection for the eye, and often specialist facial physiotherapy.',
      },
      {
        t: 'p',
        text: 'When nerve fibres reconnect to the wrong muscles, movements become linked – that is [[synkinesis]] (for example, the eye closing when you smile). It is common, it is not your fault, and it can be managed with physiotherapy and, in some cases, injections.',
      },
    ],
    plain: [
      { t: 'h3', text: 'What rehabilitation involves' },
      {
        t: 'ul',
        items: [
          '**Assessment:** a facial physiotherapist or specialist team grades movement and identifies which muscles work and which do not.',
          '**Exercises:** gentle, controlled movements performed slowly with attention – quality over quantity. Over-exercising a weak face can encourage wrong patterns.',
          '**Massage and stretching:** to keep tissues supple while movement is limited.',
          '**Relaxation and awareness:** many people with synkinesis have learned to over-recruit muscles; part of rehab is learning to quiet them.',
          '**Mirror therapy and biofeedback:** using vision or a mirror to see and retrain movement.',
          '**Monitoring:** photographs or video at intervals to track change objectively.',
        ],
      },
      { t: 'why', text: 'Nerve fibres grow back slowly (roughly millimetres per day) and do not always find their original targets. Fibres that once controlled one muscle may now control another – hence linked movements. Early, careful rehab appears to help the brain relearn useful movement patterns; the strength of evidence varies, but the approach is low-risk when guided well.' },
      { t: 'h3', text: 'Timing' },
      {
        t: 'p',
        text: 'In the acute phase (first days to weeks), rest and eye protection dominate. Gentle exercise begins when appropriate – often within the first weeks, guided by a professional. Once synkinesis emerges, specialist input becomes more important than self-directed exercise.',
      },
      { t: 'h3', text: 'When movements will not settle' },
      {
        t: 'p',
        text: 'For established synkinesis or painful contractures, referral to a facial palsy specialist opens options such as botulinum toxin injections to quiet overactive muscles, and in selected cases, reconstructive or reanimation surgery. These are specialist decisions, not quick fixes, and outcomes vary.',
      },
      { t: 'everyday', text: 'Before mirrors and cameras become upsetting, remember: the goal is a face that works well in daily life – protecting the eye, allowing eating and speech, expressing emotion – not perfect symmetry at rest. Many people find the emotional adjustment harder than the physical one; support for that is legitimate and available.' },
      { t: 'ask', items: ['Am I at the stage where exercise helps, or should I wait?', 'Do I have synkinesis – and what is the plan for it?', 'Should I be referred to a facial palsy specialist service?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence and practice' },
      {
        t: 'p',
        text: 'Facial rehabilitation approaches include facial exercise programmes, massage, electrostimulation (controversial and not universally recommended), mirror therapy, electromyographic biofeedback and task-specific training. Reviews note low-to-moderate quality evidence with heterogeneity in protocols; consensus favours individualised, staged programmes overseen by clinicians experienced in facial palsy.',
      },
      {
        t: 'p',
        text: 'Synkinesis results from aberrant reinnervation combined with central plasticity; management combines physiotherapy (relaxation, mirror work, voluntary control training) with botulinum toxin where focal hyperkinesis causes functional or aesthetic problems. NICE guidance covers botulinum toxin use for various indications; access via NHS facial palsy or neurology services varies by region.',
      },
      { t: 'note', text: 'Caution: aggressive stimulation of a recovering face, or exercises copied from general “facial yoga” content, can worsen synkinesis in some people. Guidance from a facial palsy specialist is preferable to generic videos.' },
    ],
    related: ['facial-paralysis', 'synkinesis', 'facial-weakness', 'dry-eyes', 'recovery-timeline'],
  },
  {
    slug: 'recovery-timeline',
    figure: 'nerve-damage',
    title: 'Recovery: what the timeline looks like',
    summary:
      'Improvement usually begins within weeks and continues over months. Some changes continue for a year or more; some problems remain long-term.',
    keywords: [
      'recovery',
      'how long',
      'timeline',
      'will I recover',
      'prognosis',
      'months',
      'weeks',
    ],
    sources: ['fpuk', 'pubmed-sweeney-gilden', 'nhs-bells-palsy'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Facial movement often starts returning within the first few weeks to three months, and recovery continues gradually for up to a year or sometimes longer.',
      },
      {
        t: 'p',
        text: 'Hearing, balance and taste each follow their own course. Some people recover completely; others are left with lasting changes. No timescale can be guaranteed for an individual – anyone who gives you one is guessing.',
      },
    ],
    plain: [
      { t: 'h3', text: 'A typical pattern (not a promise)' },
      {
        t: 'ol',
        items: [
          '**First days:** peak inflammation; pain, paralysis or weakness; eye protection begins; treatment started.',
          '**Weeks 1–4:** blisters heal; some people notice small flickers of movement returning. Dizziness usually improves over days to weeks.',
          '**Weeks 4–12:** the main window for early facial return. Taste often improves. Hearing is retested to see where it stands.',
          '**Months 3–6:** continued, slower improvement. Synkinesis may become apparent as movement returns in imperfect patterns. Fatigue and emotional adjustment often peak around now.',
          '**Months 6–12:** further gains become smaller but do occur. Decisions about longer-term options (devices, injections, rehab) are made with the benefit of this information.',
          '**Beyond a year:** most plateau is reached, though subtle changes continue. Lasting problems are managed rather than “finished”.',
        ],
      },
      { t: 'h3', text: 'Symptom-specific courses' },
      {
        t: 'ul',
        items: [
          '**Facial movement:** most return happens in the first 3–6 months; incomplete recovery and synkinesis are common after severe palsy.',
          '**Hearing:** may improve in the first weeks to months; when it does not improve by several months, it is more likely to persist – but retesting is essential.',
          '**Vertigo/balance:** the spinning usually settles first; residual unsteadiness often improves with vestibular exercises over weeks to months.',
          '**Taste:** commonly returns as nerve function returns, sometimes with distortion before it normalises.',
          '**Pain:** acute pain fades with healing; nerve pain can linger and needs its own treatment plan.',
          '**Tinnitus:** often less intrusive over time as attention adapts, though some keep it long-term.',
          '**Energy and mood:** frequently the slowest – months of disrupted sleep, pain and stress add up.',
        ],
      },
      { t: 'why', text: 'Nerves regrow slowly and imperfectly. Each function depends on different nerve fibres, so they recover at different speeds. Central adaptation – the brain learning to use new or partial signals – continues long after the nerve itself has stopped changing.' },
      { t: 'everyday', text: 'Compare yourself to your own previous week, not to other people’s stories online. Keep short monthly photos or a symptom-tracker entry; patterns are easier to see in your own records than in memory.' },
      { t: 'ask', items: ['Given how severe my palsy was, what timeline is realistic for me?', 'When do we re-test hearing?', 'At what point do we discuss longer-term options?'] },
    ],
    detail: [
      { t: 'h3', text: 'What research shows' },
      {
        t: 'p',
        text: 'Series on Ramsay Hunt syndrome consistently report worse average facial outcomes than Bell’s palsy, with a substantial minority left with incomplete recovery or synkinesis; hearing recovery rates vary markedly between studies (from a majority recovering to a significant minority with permanent loss) depending on measurement method and follow-up duration. Age, initial severity (House-Brackmann grade), diabetes and treatment delay are among the factors reported to influence outcomes, though not consistently in every study.',
      },
      {
        t: 'p',
        text: 'Electrophysiology performed at appropriate intervals (ENoG/EMG) can inform the probability of recovery when more than a certain proportion of axons have degenerated, but probabilities are population-level statements – they do not determine what will happen to you.',
      },
      { t: 'note', text: 'Known unknowns: precise individual prediction remains impossible; the optimal rehab timing and intensity are not firmly established by trials; long-term hearing and vestibular outcomes need better prospective studies.' },
    ],
    related: ['factors-influencing-recovery', 'why-symptoms-persist', 'what-we-know-and-dont-know', 'synkinesis'],
  },
  {
    slug: 'factors-influencing-recovery',
    title: 'Factors that may influence recovery',
    summary:
      'Age, severity, how fast treatment started and your general health may all play a part – none of them decides your outcome for you.',
    keywords: [
      'risk factors',
      'will I recover',
      'age severity diabetes',
      'prognosis factors',
      'incomplete recovery',
    ],
    sources: ['pubmed-sweeney-gilden', 'nhs-bells-palsy', 'fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Research suggests several factors are linked to outcomes on average: older age, more severe initial paralysis, diabetes, and how quickly treatment began.',
      },
      {
        t: 'p',
        text: 'These are statistical tendencies across groups, not a verdict about you. Plenty of people with “unfavourable” factors recover well, and some with favourable factors do not. Nothing here is a reason to give up.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Factors commonly reported in research' },
      {
        t: 'ul',
        items: [
          '**Severity at onset:** total paralysis or very weak movement at the start is associated with less complete recovery on average.',
          '**Age:** outcomes tend to be poorer in older adults – partly because nerve regeneration slows with age and because other health conditions are more common.',
          '**Diabetes:** associated with facial palsy and with somewhat less complete recovery in several studies.',
          '**Treatment timing:** starting antiviral (and steroid) treatment early, ideally within the first days, is associated with better outcomes in the literature – though the size of the effect is debated.',
          '**Hearing and balance involvement at onset:** more involvement here is generally associated with a more complicated course.',
          '**Overall immune health:** people who are immunocompromised can have more severe disease and need closer specialist involvement.',
          '**How well rehab and eye care are followed:** not a factor in how the nerve heals, but a major factor in avoiding complications and in how the face functions day to day.',
        ],
      },
      { t: 'h3', text: 'What is not a factor' },
      {
        t: 'ul',
        items: [
          'How “positive” you are. Attitude affects wellbeing and engagement with rehab – it does not regenerate nerves.',
          'Anything you did to deserve it. Reactivation is biology.',
          'A single bad day meaning permanent damage. Recovery is measured in weeks and months, not hours.',
        ],
      },
      { t: 'why', text: 'These factors describe probability across thousands of people. Within any group there is wide variation – which is exactly why averages cannot tell an individual their future.' },
      { t: 'everyday', text: 'The factors you can act on: attend appointments, follow eye care, take prescribed treatment as directed, get hearing retested, start appropriate rehab, manage sleep and blood sugar (if relevant), and ask for help early when something changes.' },
      { t: 'ask', items: ['Which of these factors apply to me?', 'Given my severity, how often should we review?', 'Do my other conditions change the plan?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Prognostic studies in Ramsay Hunt syndrome are observational and subject to confounding: treatment allocation is not randomised, severity scales differ, and follow-up intervals vary. Reported associations (age, diabetes, initial House-Brackmann grade, treatment delay) are plausible biologically and repeatedly observed, but effect sizes differ between studies, and some analyses find treatment delay loses significance after adjusting for severity.',
      },
      {
        t: 'p',
        text: 'This uncertainty is a feature of studying a rare condition, not a failure of your care. It also means anyone quoting a precise “chance of recovery” for you, based on a formula or a website, is overstepping the evidence.',
      },
    ],
    related: ['recovery-timeline', 'why-symptoms-persist', 'treatments-explained'],
  },
  {
    slug: 'why-symptoms-persist',
    figure: 'nerve-damage',
    title: 'Why symptoms can persist',
    summary:
      'Incomplete nerve regeneration, mis-wired regrowth, central adaptation and sensitised pain pathways all explain why problems continue.',
    keywords: [
      'persistent symptoms',
      'why not recovering',
      'permanent damage',
      'chronic',
      'nerve regeneration',
      'incomplete recovery',
    ],
    sources: ['pubmed-sweeney-gilden', 'fpuk', 'ninds-bells-palsy'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'When symptoms continue, it is usually because some nerve fibres did not regenerate, regenerated to the wrong destination, or because the brain and balance system have adapted in ways that take time to unwind.',
      },
      {
        t: 'p',
        text: 'This is not a sign that nothing is being done, and it is not permanent by definition at any single point in time. Persistent problems are common, they are understood medically, and most have management options.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The main reasons' },
      {
        t: 'ul',
        items: [
          '**Some fibres did not recover:** severe injury can kill nerve fibres outright. What does not regrow does not function – which may explain permanent hearing loss or persistent facial weakness.',
          '**Mis-directed regrowth ([[synkinesis]]):** fibres reach the wrong muscles, producing linked or excess movements instead of the original ones.',
          '**Changed signals to the brain:** after injury, the brain’s maps shift. Sometimes that adaptation is helpful (learning to use partial movement); sometimes it produces overshoot, tightness or abnormal patterns.',
          '**Sensitised pain pathways:** injured nerves can fall into a state of constant signalling – burning, shooting pain without ongoing tissue damage.',
          '**Balance system recalibration:** when one ear sends different information, the brain has to relearn; until it does, unsteadiness persists.',
          '**Central factors:** fatigue, poor sleep, anxiety and low mood amplify every symptom – they are part of the mechanism, not a commentary on your character.',
        ],
      },
      { t: 'h3', text: 'What persistence does not mean' },
      {
        t: 'p',
        text: 'It does not mean the diagnosis was wrong, that you are not trying hard enough, or that nothing more can be offered. It often means the phase has changed: from treating the acute illness to managing effects – with different tools: devices, physiotherapy, medicines for nerve pain, psychological support, workplace adjustments.',
      },
      { t: 'why', text: 'Nerve recovery has a biological ceiling set by the severity of the initial injury. Once the acute phase ends, further gains come from rehabilitation and adaptation rather than from more antiviral treatment – which is why the plan changes over time.' },
      { t: 'everyday', text: 'A useful reframe: “my body is done healing; now I need support for what changed.” That shifts the question from “why am I not better?” to “which services and adjustments do I need?” – a question with actionable answers.' },
      { t: 'ask', items: ['Is anything still actively changing, or have I plateaued?', 'Given what persists, which referrals make sense now?', 'What management options exist for each remaining problem?'] },
    ],
    detail: [
      { t: 'h3', text: 'Mechanisms in depth' },
      {
        t: 'p',
        text: 'After axonal injury, regeneration proceeds at roughly 1–3 mm per day with a target window of months; misdirection increases with distance and with the density of regenerating fibres. Where neuromuscular junctions are lost, fibres may reinnervate adjacent motor units, producing synkinetic movement and mass action patterns. Sensory aberrations (neuropathic pain, dysgeusia) reflect altered peripheral and central processing rather than continuing infection.',
      },
      {
        t: 'p',
        text: 'In the auditory system, hair cell or spiral ganglion damage is not repaired by current medicine; the brain’s ability to interpret degraded input (and the benefit of amplification or redistribution devices) is what rehabilitation builds on. Vestibular compensation relies on visual and proprioceptive substitution – the basis of vestibular rehabilitation exercises.',
      },
      { t: 'note', text: 'Emerging areas (not established treatments): research on nerve protection, regeneration-promoting therapies and better rehab protocols continues, but as of this review date nothing outside trials should be presented as proven to restore lost function.' },
    ],
    related: ['recovery-timeline', 'what-we-know-and-dont-know', 'fatigue-and-stamina', 'concentration-problems'],
  },
  {
    slug: 'what-we-know-and-dont-know',
    title: 'What is known – and what is not yet known',
    summary:
      'An honest account of the evidence: solid facts, emerging findings, and genuine gaps in long-term research.',
    keywords: [
      'evidence',
      'research',
      'long term outlook',
      'unknowns',
      'what is known',
      'clinical trials',
      'limitations',
    ],
    sources: ['pubmed-rhs', 'pubmed-sweeney-gilden', 'nice-shingles', 'pubmed-antivirals-facial-palsy'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'The cause of Ramsay Hunt syndrome, its diagnosis and the need for prompt treatment are well established. What is less certain is how much any treatment changes outcomes, who will recover fully, and what the very long-term picture looks like.',
      },
      {
        t: 'p',
        text: 'Because the condition is rare, studies are small and sometimes disagree. This page sets out where the evidence is solid, where it is emerging, and where it is genuinely limited – so you can judge claims for yourself.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Well established' },
      {
        t: 'ul',
        items: [
          'Ramsay Hunt syndrome is varicella-zoster reactivation affecting the facial nerve, usually with ear vesicles and facial palsy.',
          'It can affect hearing, balance, taste and tear production because of anatomy.',
          'Prompt treatment with antivirals (often with steroids) is standard practice and is supported by shingles guidance.',
          'Eye protection when the eye does not close is essential.',
          'Rehabilitation, hearing devices and pain management are the mainstays of longer-term care.',
          'Sudden face weakness can be stroke and must be assessed urgently.',
        ],
      },
      { t: 'h3', text: 'Emerging or evolving' },
      {
        t: 'ul',
        items: [
          'Refinement of which patients benefit most from combined antiviral-plus-steroid treatment.',
          'Better protocols for facial and vestibular rehabilitation, informed by growing facial palsy networks.',
          'Wider availability of implantable and sound-redistribution options for single-sided deafness, with growing trial data.',
          'Increasing use of patient-reported outcome measures, so studies capture what matters to people rather than only clinical grades.',
        ],
      },
      { t: 'h3', text: 'Genuinely limited or uncertain' },
      {
        t: 'ul',
        items: [
          'Precise long-term hearing and balance outcomes – follow-up studies are few and methods differ.',
          'Whether treatment started after the first week still helps.',
          'How to prevent synkinesis and post-herpetic neuralgia most effectively in this specific syndrome.',
          'The role of psychological factors in recovery – recognised as important, but under-studied in RHS specifically.',
          'Optimal timing and intensity of facial exercise after RHS.',
        ],
      },
      { t: 'why', text: 'Rarity makes research hard: recruiting enough patients takes years, so trials are small and results fluctuate. This is why two reputable sources can appear to disagree – they are often working from different, limited data.' },
      { t: 'h3', text: 'How to read a health claim' },
      {
        t: 'ol',
        items: [
          'Who says it? Look for NICE, NHS, peer-reviewed research or established charities.',
          'Is it about averages or about a guarantee? Averages never guarantee an individual result.',
          'Does it cite specific studies you can check?',
          'Is something being sold alongside the claim?',
          'When was it last reviewed? Medical understanding moves.',
        ],
      },
      { t: 'everyday', text: 'You are allowed to ask your specialist “how strong is the evidence for that?” A good clinician will answer honestly, including “we do not know yet”.' },
      { t: 'ask', items: ['How strong is the evidence for the treatment you are recommending?', 'Are there clinical trials relevant to my situation?', 'What would you do if you were me, and why?'] },
    ],
    detail: [
      { t: 'h3', text: 'Research landscape' },
      {
        t: 'p',
        text: 'Randomised trials in Ramsay Hunt syndrome are few, typically single-centre with modest sample sizes; many facial palsy trials combine or subgroup different aetiologies, which dilutes syndrome-specific conclusions. Systematic reviews therefore rate the certainty of evidence for several treatment questions as low to moderate. Long-term cohort data exist but are retrospective and heterogeneous.',
      },
      {
        t: 'p',
        text: 'Publication bias (studies with striking results are more likely to be published) and the use of differing outcome scales (House-Brackmann vs regional scales vs patient-reported measures) further complicate comparison. Ongoing work in facial palsy registries and larger multicentre trials may improve this over time.',
      },
      { t: 'note', text: 'This page reflects sources reviewed on 2026-12-09. If you read newer research, compare it against established guidance before changing anything about your care – and bring it to your appointment; clinicians welcome well-organised questions.' },
    ],
    related: ['treatments-explained', 'recovery-timeline', 'factors-influencing-recovery', 'sources-list'],
  },
];
