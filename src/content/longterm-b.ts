import type { Guide } from './types';

const R = '2026-12-09';

/** Long-term living centre – part B: energy, face, pain, independence and wellbeing. */
export const LONGTERM_B: Guide[] = [
  {
    slug: 'fatigue-management',
    title: 'Fatigue management',
    summary: 'Working with post-viral exhaustion instead of fighting it – planning, recovery and medical checks.',
    category: 'energy',
    keywords: ['fatigue management', 'manage tiredness', 'exhaustion coping', 'energy management'],
    sources: ['nhs-fatigue'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Fatigue management means treating energy as a budget: know your ceiling, plan spends, schedule recovery, and avoid the crash that costs you three days.',
      },
      {
        t: 'p',
        text: 'Also get the medical side checked – persistent fatigue deserves screening for treatable contributors – and protect sleep, which is where the budget gets replenished.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Budget thinking' },
      {
        t: 'ul',
        items: [
          '**Estimate your ceiling:** how many “units” of activity do good days allow? A unit might be a shower, a short walk, or an hour of concentration.',
          '**Plan, do not react:** decide tomorrow’s spending today, including rest slots – rest scheduled in advance survives a busy morning; rest “when I get round to it” does not.',
          '**Mix types:** alternate physical and mental tasks. Two heavy mental tasks in a row drain differently than one of each.',
          '**Bank nothing:** energy does not accumulate by pushing; it accumulates by stopping before empty.',
        ],
      },
      { t: 'h3', text: 'The crash pattern (and how to interrupt it)' },
      {
        t: 'p',
        text: 'Classic sequence: good day → overcommit → collapse → guilt → slow rebuild → good day. Interruption points: notice the good-day high (“this feels normal” is the trigger thought), cap commitments at 70% of what feels possible, and after a crash, return to baseline activity gradually rather than “making up for lost time”.',
      },
      { t: 'h3', text: 'Medical housekeeping' },
      {
        t: 'ul',
        items: [
          'Ask for blood tests (thyroid, anaemia, diabetes, vitamin levels as appropriate).',
          'Review medicines with a pharmacist – some cause drowsiness or disrupted sleep.',
          'Screen sleep: snoring, gasping, unrefreshing sleep point to sleep apnoea, which is treatable.',
          'Check mood: depression and fatigue amplify each other bidirectionally.',
        ],
      },
      { t: 'everyday', text: 'Track energy alongside symptoms in the tracker for a fortnight. The pattern (what precedes crashes, what restores you) is usually visible within days and is far more persuasive at appointments than “I am tired all the time”.' },
      { t: 'ask', items: ['What bloods or checks are reasonable for my fatigue?', 'Could sleep apnoea or medication be involved?', 'Would occupational therapy help me plan activity?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence context' },
      {
        t: 'p',
        text: 'Pacing and energy conservation are core occupational therapy techniques used across long-term conditions; programmes combining education with graded activity show benefit in fatigue populations, though heterogeneity is high and RHS-specific trials are absent. Screening for secondary causes follows general internal medicine practice proportionate to symptom duration and red flags.',
      },
      { t: 'note', text: 'Red flags for medical review: fatigue with unintentional weight loss, night sweats, fever, breathlessness on minimal exertion, palpitations or fainting – these need assessment, not pacing.' },
    ],
    related: ['fatigue-and-stamina', 'activity-pacing', 'sleep-disruption', 'concentration-at-work'],
  },
  {
    slug: 'activity-pacing',
    title: 'Activity pacing',
    summary: 'The practical method for avoiding boom-and-bust: planned rests, steady levels, honest limits.',
    category: 'energy',
    keywords: ['pacing', 'boom and bust', 'activity management', 'energy pacing', 'overdoing it'],
    sources: ['nhs-fatigue'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Pacing is doing a sustainable amount on both good days and bad days. The aim is a steady line instead of peaks and valleys.',
      },
      {
        t: 'p',
        text: 'The hard part is capping good days. The payoff is fewer crashes – which most people find is worth more than the extra output on the good day ever was.',
      },
    ],
    plain: [
      { t: 'h3', text: 'How to pace' },
      {
        t: 'ol',
        items: [
          '**Set a baseline:** choose an activity level you can do on an average day, not your best day.',
          '**Break tasks:** housework in 15-minute blocks with a sit-down between, not “clean the whole house”.',
          '**Rest on a timer:** rest before you need it (e.g. 10 minutes every hour), because rest after exhaustion takes far longer.',
          '**Keep a weekly balance:** if Monday and Tuesday were heavy, Wednesday is light – planned in advance.',
          '**Review fortnightly:** adjust the baseline up or down based on how many crashes you had, not on ambition.',
        ],
      },
      { t: 'h3', text: 'Common pacing mistakes' },
      {
        t: 'ul',
        items: [
          'Using the good day as the new baseline (“I managed it once, so I should always manage it”).',
          'Pacing only physical tasks while mental tasks run unchecked – reading, decisions and screens cost real energy.',
          'Treating rest as optional when it is scheduled.',
          'Stopping pacing the moment you feel better, then crashing and blaming yourself.',
        ],
      },
      { t: 'why', text: 'After viral illness, energy production and recovery lag behind demand. Pacing keeps demand under the recovering ceiling so the ceiling has room to rise. Pushing past it causes post-exertional worsening, which looks like relapse but is usually the cost of the overreach.' },
      { t: 'everyday', text: 'A simple daily template: three must-dos, two optional items, one rest block, one pleasant thing. If all five slots fill and the pleasant thing disappears, tomorrow’s plan needs adjusting, not your character.' },
      { t: 'ask', items: ['Can occupational therapy teach me pacing properly?', 'How do I pace when my job will not slow down?', 'What do I do after an unavoidable overdo?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Pacing derives from energy conservation in rehabilitation; in conditions with post-exertional symptom exacerbation, graded exercise as traditionally delivered can worsen symptoms for a minority, which is why contemporary approaches emphasise individualised pacing over fixed progression. For post-viral fatigue after RHS, no condition-specific trial exists – the principles applied are those used across post-viral and neurological fatigue services.',
      },
    ],
    related: ['fatigue-management', 'fatigue-and-stamina', 'concentration-at-work', 'mental-wellbeing'],
  },
  {
    slug: 'concentration-at-work',
    title: 'Concentration difficulties at work',
    summary: 'Adjustments, disclosure and task design that let you keep working while recovering.',
    category: 'energy',
    keywords: ['work concentration', 'brain fog at work', 'work adjustments', 'cant focus at work', 'return to work'],
    sources: ['govuk-equality-act', 'govuk-access-to-work', 'nhs-fit-notes'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Concentration at work improves when the task is restructured rather than when you simply try harder: written instructions, quiet blocks, single-tasking and agreed adjustments.',
      },
      {
        t: 'p',
        text: 'A fit note can cover a period of reduced capability, workplace adjustments have legal backing, and Access to Work may fund equipment or support. You do not have to disclose everything to everyone – a manager needs enough to adjust, not your whole history.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Restructure the work, not yourself' },
      {
        t: 'ul',
        items: [
          '**Written over spoken:** ask for action points by email after every meeting. Memory under load fails; paper does not.',
          '**Protected blocks:** negotiate two quiet hours for deep work, with notifications off.',
          '**One thread at a time:** close the other tabs; batch emails twice a day.',
          '**Decision hygiene:** defer non-urgent decisions to your best hour of the day.',
          '**Visible thinking:** talk through complex tasks with a colleague or write the plan first – externalising thinking reduces the load.',
        ],
      },
      { t: 'h3', text: 'Disclosure – what and to whom' },
      {
        t: 'p',
        text: 'You choose what to share. Minimum useful disclosure to a manager: “I have a health condition affecting my concentration and hearing; here are the adjustments I need.” Occupational health can mediate if needed. Written records of agreed adjustments protect both sides. Equality Act protections apply if your condition meets the definition of disability – see workplace rights.',
      },
      { t: 'h3', text: 'When work is currently impossible' },
      {
        t: 'p',
        text: 'Ask your GP for a fit note (statement of fitness for work). It can record “may be fit for work” with suggested adjustments, or “not fit for work” for a period. Keep copies; they feed into any benefit or occupational health process later.',
      },
      { t: 'everyday', text: 'At the end of each workday, write tomorrow’s top three tasks while you still remember what mattered. Morning-you then starts with direction instead of reconstruction.' },
      { t: 'ask', items: ['Could I have a fit note with adjustments suggested?', 'Can we agree these adjustments in writing?', 'Would occupational health review my role while I recover?'] },
    ],
    detail: [
      { t: 'h3', text: 'Rights and evidence' },
      {
        t: 'p',
        text: 'Under the Equality Act 2010, disability discrimination provisions apply where an impairment has a substantial and long-term adverse effect on normal daily activities; reasonable adjustments are a core duty. Access to Work can fund practical support (equipment, travel, support workers) for people in work whose condition affects how they work. Evidence for workplace adjustments improving retention in long-term conditions is observational but consistent.',
      },
      { t: 'note', text: 'Practical note: adjustments are often trialled informally first. If they work, ask for them in writing; if they do not, revisit with occupational health rather than abandoning the idea of adjustments altogether.' },
    ],
    related: ['concentration-problems', 'fatigue-management', 'workplace-rights', 'benefits-overview'],
  },
  {
    slug: 'captions-and-speech-recognition',
    title: 'Conversations, captions and speech recognition',
    summary: 'How captions, speech-to-text and visual communication tools restore access to speech.',
    category: 'hearing',
    keywords: ['captions', 'speech to text', 'live captions', 'subtitles', 'speech recognition', 'assistive tech'],
    sources: ['rnid'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Live captions turn speech into text on your phone, tablet or laptop – in meetings, on calls, in clinics. Modern speech recognition is good enough to be genuinely useful, though not perfect.',
      },
      {
        t: 'p',
        text: 'Use it as a tool, not a crutch: captions catch what ears miss, written messages replace spoken ones, and video calls often give you more control than face-to-face talk.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Where captions help' },
      {
        t: 'ul',
        items: [
          '**Medical appointments:** ask for the consultation to be written out, or use live captions on your phone. You will catch names, doses and dates you would otherwise miss.',
          '**Meetings:** live caption tools (many built into video platforms) or phone apps that transcribe in the room.',
          '**Phone calls:** carrier captions or a speech-to-text app on speaker.',
          '**TV and streaming:** subtitles as standard – most people keep them on permanently after discovering how much they were lip-reading.',
          '**Video messages:** send a short typed summary after a spoken call so nobody has to rely on memory.',
        ],
      },
      { t: 'h3', text: 'Getting the best from speech-to-text' },
      {
        t: 'ul',
        items: [
          'Position the device between speaker and you; reduce background noise first.',
          'Expect errors: names, technical terms and accents are weak points. Treat captions as a net, not a transcript.',
          'Check anything critical (medicines, numbers, dates) against written sources.',
          'For important calls, have a pen ready – writing the key numbers yourself beats trusting recognition.',
        ],
      },
      { t: 'h3', text: 'Two-way strategies' },
      {
        t: 'ul',
        items: [
          'Signal when you missed something (“say that again, I only caught the second half”).',
          'Summarise back what you heard: “So Tuesday ten o’clock with Dr X?” – cheap, and it catches errors early.',
          'For group chats: typed threads keep everyone included without shouting across noise.',
        ],
      },
      { t: 'everyday', text: 'Set one up before your next hard situation: a caption app tested at home beats fumbling with settings in a crowded clinic waiting room.' },
      { t: 'ask', items: ['Could we go through that again – may I use captions?', 'Can I get written instructions rather than verbal?', 'Is there equipment funding (Access to Work) for my workplace?'] },
    ],
    detail: [
      { t: 'h3', text: 'Technology honesty' },
      {
        t: 'p',
        text: 'Word error rates in clean audio are low, but accuracy drops with accent, overlap, background noise and domain vocabulary. Captions cannot repair a conversation where speakers interrupt constantly – that still needs structure. Privacy note: built-in device captioning often processes audio on-device, while cloud services may transmit it; check the setting and choose accordingly if you are discussing sensitive matters.',
      },
    ],
    related: ['hearing-loss', 'background-noise', 'living-with-hearing-loss', 'workplace-rights'],
  },
  {
    slug: 'living-with-facial-weakness',
    figure: 'facial-movement',
    title: 'Living with facial weakness day to day',
    summary: 'Eating, speaking, shaving, expressions and the emotional side of an asymmetric face.',
    category: 'face',
    keywords: ['living with facial weakness', 'face droop daily', 'eating with weak face', 'asymmetry coping'],
    sources: ['fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Day-to-day life with a weak face is a collection of small techniques: how you eat, drink, blow your nose, protect your eye, and manage other people’s reactions.',
      },
      {
        t: 'p',
        text: 'Most people find the physical adjustments quicker than the emotional ones – and both deserve attention, not just the first.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Eating and drinking' },
      {
        t: 'ul',
        items: [
          'Take small bites; chew on the stronger side when you can.',
          'Use a straw for thin drinks; tilt the cup to the strong side.',
          'Wipe the weak side between bites – keeping a napkin there prevents the drip you never see coming.',
          'After eating, check and rinse – food can hide in the cheek pocket.',
        ],
      },
      { t: 'h3', text: 'Speech and breath' },
      {
        t: 'ul',
        items: [
          'Plosive sounds (p, b) may leak air – speech therapy can retrain these if it bothers you.',
          'Slow down when you are tired; articulation worsens with fatigue.',
          'If people mishear you, face the light so they can lip-read you too.',
        ],
      },
      { t: 'h3', text: 'Care routines' },
      {
        t: 'ul',
        items: [
          'Shaving: feel rather than see – run a hand over the area first, use electric razors if coordination is hard.',
          'Nose: blow gently, one side at a time.',
          'Make-up and camouflaging: optional tools many find confidence-building; cosmetic tattoos exist for longer-term asymmetry – specialist advice matters.',
          'Eye every night: still protected, still checked.',
        ],
      },
      { t: 'h3', text: 'The mirror problem' },
      {
        t: 'p',
        text: 'Most distress peaks in weeks 6–12, when the acute shock has passed and the reality of a changed face sets in. It helps to know this is a documented pattern, not a personal failing. Talking therapies, peer groups and simply limiting mirror-checking frequency all help. If you avoid photos entirely or cannot look at yourself for days at a time, tell your GP – that level of distress deserves support.',
      },
      { t: 'everyday', text: 'Choose one social thing per week and prepare for it deliberately (eye drops first, seating near the light, one honest sentence ready if asked). Isolation grows by cancellation; confidence grows by completed small exposures.' },
      { t: 'ask', items: ['Should I see speech and language therapy for eating or speech?', 'Is there a facial palsy support group?', 'What psychological support is available while I adjust?'] },
    ],
    detail: [
      { t: 'h3', text: 'Rehab context' },
      {
        t: 'p',
        text: 'Functional techniques (speech therapy for articulation and swallowing strategies, facial physiotherapy for movement quality) sit alongside the motor recovery itself. Evidence for speech therapy in facial palsy is mostly small studies and consensus; benefit is most clear where specific functional deficits exist. Psychological adjustment literature in facial disfigurement supports early screening rather than waiting for crisis.',
      },
    ],
    related: ['facial-weakness', 'facial-nerve-damage', 'relationships-and-communication', 'mental-wellbeing'],
  },
  {
    slug: 'eye-protection-everyday',
    title: 'Protecting your eye, every day',
    summary: 'Making the eye routine automatic until closure returns – and knowing when it must be checked.',
    category: 'face',
    keywords: ['eye care routine', 'protect cornea', 'taping eye', 'eye drops facial palsy', 'dry eye routine'],
    sources: ['nhs-dry-eyes', 'fpuk'],
    reviewed: R,
    urgent:
      'Eye pain, redness that is worsening, light sensitivity, discharge or new blurring need same-day assessment. Do not wait for a routine appointment.',
    quick: [
      {
        t: 'p',
        text: 'Until your eye closes fully, protection is a daily system: drops by day, ointment and taping at night, glasses outside, and a weekly closure check.',
      },
      {
        t: 'p',
        text: 'Make it automatic – bottle by the kettle, tape by the bed, glasses on the keys. People who systemise it rarely have corneal problems; people who rely on memory eventually miss a night.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The daily system' },
      {
        t: 'ul',
        items: [
          '**Morning:** drops on waking; check the eye in the mirror (red? gritty?).',
          '**Daytime:** drops every 1–2 hours while awake; more in dry air, wind or screen-heavy work. Blink deliberately during screens.',
          '**Outdoors:** glasses or wraparounds every time – wind and dust are invisible irritants.',
          '**Evening:** ointment applied, eye closed manually, tape placed horizontally across the closed lid.',
          '**Weekly:** test closure in a mirror, gently. Record whether it is improving – this is useful data for appointments.',
        ],
      },
      { t: 'h3', text: 'Small quality-of-life fixes' },
      {
        t: 'ul',
        items: [
          'A humidifier in dry bedrooms; avoid direct fan or heater air on your face.',
          'Swimming goggles if you swim, until closure is reliable.',
          'Contact lenses: discuss with your optometrist – many people pause them while closure is impaired.',
          'Car vents directed away from your face.',
        ],
      },
      { t: 'why', text: 'Tearing needs three things: production (nerve-driven, reduced), spreading (blinking, reduced) and drainage (still working). When two of three fail, the eye runs out of protection in hours – which is why “it only feels a bit dry” at midday can be a problem by evening.' },
      { t: 'everyday', text: 'Pair the routine with existing anchors: drops with every cup of tea; ointment with teeth cleaning. Anchored habits survive fatigue better than remembered ones.' },
      { t: 'ask', items: ['Is my current drop/ointment schedule enough?', 'How often should my cornea be checked while this continues?', 'When can I expect to stop taping – what does progress look like?'] },
    ],
    detail: [
      { t: 'h3', text: 'Clinical detail' },
      {
        t: 'p',
        text: 'Lubricant choice: aqueous drops for daytime comfort (preservative-free if using more than four times daily), ointments at night for persistence. Fluorescein staining by an optometrist or ophthalmologist quantifies exposure damage between specialist visits. Escalation pathway for persistent exposure: moisture chambers → partial tarsorrhaphy or lid weight → specialist surgical review, in line with severity and nerve recovery trajectory.',
      },
    ],
    related: ['dry-eyes', 'difficulty-blinking', 'eye-care', 'facial-paralysis'],
  },
  {
    slug: 'managing-pain-day-to-day',
    title: 'Managing pain day to day',
    summary: 'Building a personal pain plan: types, triggers, medicines, non-drug tools and review points.',
    category: 'pain',
    keywords: ['pain management', 'nerve pain daily', 'chronic pain coping', 'pain plan'],
    sources: ['nice-shingles', 'nhs-shingles'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'A pain plan names your pain types, what changes them, what you take and when, and what you will do if it worsens – written down while things are calm.',
      },
      {
        t: 'p',
        text: 'Combining the right medicine with sleep, gentle activity and attention techniques beats escalating any single tool. Review the plan with your GP rather than quietly doubling doses.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Step 1: label the pain' },
      {
        t: 'ul',
        items: [
          '**Aching/burning in one area:** may be neuropathic – nerve-pain medicines are the class that helps.',
          '**Sharp shocks:** neuropathic pattern; note triggers (touch, movement, wind).',
          '**Dull constant ache:** may be musculoskeletal from guarding – responds to movement, posture, physiotherapy.',
          '**Throbbing with nausea:** migraine pattern – different treatment entirely.',
        ],
      },
      { t: 'h3', text: 'Step 2: build the plan' },
      {
        t: 'ol',
        items: [
          'Baseline: what pain level is your “usual”? Write it down.',
          'Tools in order: heat/cool, positioning, gentle movement, distraction, then medicines as agreed.',
          'Medicines: name, dose, maximum daily dose, what to do if it is not enough – agreed with prescriber or pharmacist.',
          'Review date: pain that changes or escalates gets reviewed, not endured indefinitely.',
        ],
      },
      { t: 'h3', text: 'Step 3: non-drug tools that earn their place' },
      {
        t: 'ul',
        items: [
          'Sleep protection (pain and sleep are one problem treated together).',
          'Gentle activity within tolerance – total rest usually worsens pain perception.',
          'Attention techniques: breathing with long exhales, tasks that absorb you, audiobooks at comfortable volume.',
          'Pain diary in the tracker: patterns emerge (after certain activities, at night, with stress) and become actionable.',
        ],
      },
      { t: 'everyday', text: 'Know your escalation path on paper: “If pain goes above X for two days, I call the surgery; if it comes with weakness or the worst headache ever, I go to A&E.” Deciding in advance beats deciding in pain.' },
      { t: 'ask', items: ['Which type is my pain, and does it need a nerve-pain medicine?', 'What is the safe maximum of what I take?', 'When should I ask for a pain clinic referral?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Neuropathic pain management follows established guidance (amitriptyline, duloxetine, gabapentin or pregabalin as first options, with structured titration and attention to adverse effects and renal function). Multimodal approaches – combining pharmacological with physical and psychological interventions – outperform single-modality treatment in chronic pain generally. Opioids are not recommended for neuropathic pain and have limited role in chronic non-cancer pain.',
      },
      { t: 'note', text: 'If you find yourself buying over-the-counter painkillers most days, speak to a pharmacist about medication-overuse risk – it is a common, fixable trap.' },
    ],
    related: ['managing-pain', 'facial-nerve-pain', 'other-nerve-pain', 'sleep-disruption'],
  },
  {
    slug: 'maintaining-independence',
    title: 'Maintaining independence',
    summary: 'Keeping control of daily life while symptoms limit some activities – equipment, planning and honest assessment.',
    category: 'daily',
    keywords: ['independence', 'staying independent', 'coping alone', 'daily living aids', 'self care'],
    sources: ['nhs-care-support', 'govuk-equality-act'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Independence is not doing everything unaided – it is deciding how things get done. Aids, planning and asking for the right help at the right time all protect it.',
      },
      {
        t: 'p',
        text: 'Council occupational therapy, equipment, benefit support and workplace adjustments exist precisely for this stage. Using them is strategy, not surrender.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Audit your week honestly' },
      {
        t: 'p',
        text: 'List the activities that currently defeat or endanger you: stairs, cooking, washing, shopping, managing money, getting out. For each, ask: does it need a tool, a method, a person, or a rethink? Most activities have at least one answer that keeps you in control.',
      },
      { t: 'h3', text: 'Tools and methods first' },
      {
        t: 'ul',
        items: [
          'Perching stool for cooking; non-slip mat and grab rail for the shower.',
          'Long-handled reachers; pre-prepared meals on bad days without guilt.',
          'Automatic pill dispensers, phone alarms, standing orders for prescriptions.',
          'Delivery slots, contactless payments, seated shopping trolleys.',
          'Voice assistants for timers, calls and reminders – hands-free when your hands are full or your balance is poor.',
        ],
      },
      { t: 'h3', text: 'People second' },
      {
        t: 'ul',
        items: [
          'Council adult social care assessment (free): can arrange equipment, adaptations or personal care if you meet eligibility.',
          'Family and friends: specific asks (“lift to appointments on Wednesdays”) are easier for them than open-ended offers.',
          'Charities and local groups: transport, befriending, befriending calls, practical support.',
        ],
      },
      { t: 'h3', text: 'Money and paperwork' },
      {
        t: 'ul',
        items: [
          'Benefits: PIP/ADP and Universal Credit health elements exist for functional limits – see the benefits section.',
          'Power of attorney (lasting) if you want someone legally able to act for you in future – better arranged while you are well.',
          'Bill automation to protect against concentration lapses.',
        ],
      },
      { t: 'everyday', text: 'Independence also means accepting one small help early so you do not need three large ones later. The person who installs a rail now keeps showering alone; the person who refuses it until a fall often loses the option temporarily.' },
      { t: 'ask', items: ['Can I have an occupational therapy assessment?', 'What equipment would you recommend for [specific task]?', 'What am I eligible for financially while things are like this?'] },
    ],
    detail: [
      { t: 'h3', text: 'Systems context' },
      {
        t: 'p',
        text: 'Local authority occupational therapy sits under care act frameworks; eligibility depends on assessed needs and local thresholds. Equipment provision ranges from minor aids to major adaptations (often with means testing for adaptations, unlike many minor aids). Benefits and workplace protections are covered elsewhere on this site – the common thread is documenting functional impact rather than diagnosis.',
      },
    ],
    related: ['balance-fall-prevention', 'benefits-overview', 'workplace-rights', 'mental-wellbeing'],
  },
  {
    slug: 'relationships-and-communication',
    title: 'Relationships and communication',
    summary: 'Talking to partners, family and friends about what changed – and what you need from them.',
    category: 'wellbeing',
    keywords: ['relationships', 'communication', 'partner', 'explaining to friends', 'intimacy', 'social'],
    sources: ['fpuk', 'rnid', 'nhs-mental-health'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Honest, specific conversation beats stoic silence: what changed, what is hard, what helps, and what you do not need fixed.',
      },
      {
        t: 'p',
        text: 'Hearing and facial changes alter the mechanics of conversation; fatigue and mood alter patience. Naming these early prevents months of misunderstanding on both sides.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The conversation worth having' },
      {
        t: 'p',
        text: 'Pick a calm moment and keep it practical: “My hearing on the right is gone, so I will ask you to move to my left side. My face looks different when I am tired. Some days I run out of energy by four. None of this means I do not want to be here.” Written down it looks blunt; said once it prevents a hundred small resentments.',
      },
      { t: 'h3', text: 'Practical communication upgrades' },
      {
        t: 'ul',
        items: [
          'Agree a repeat signal (“say it again differently, not louder”).',
          'TV and meals: agree quiet times rather than shouting over noise.',
          'Important topics: face each other in good light, not from the next room.',
          'When either of you is flooded with fatigue or frustration: pause and resume, rather than finishing the fight badly.',
        ],
      },
      { t: 'h3', text: 'When the relationship strains' },
      {
        t: 'ul',
        items: [
          'Carers get tired too – their limits are not a verdict on you.',
          'Partners may feel frightened and hide it; silence looks like distance.',
          'Couples counselling during adjustment is common and useful, not a sign of failure.',
          'If someone consistently dismisses your symptoms, that is information about them – re-evaluate what you share with them.',
        ],
      },
      { t: 'h3', text: 'Intimacy and appearance' },
      {
        t: 'p',
        text: 'Facial change, fatigue, medication side effects and anxiety all affect intimacy. Raising it with a partner or a GP is normal; sexual health and relationship concerns are part of recovery, not separate from it.',
      },
      { t: 'everyday', text: 'Schedule one connection activity a week that does not depend on hearing or energy: a walk side by side, a shared show with subtitles, a cup of tea without phones. Connection is maintained in small, reliable deposits.' },
      { t: 'ask', items: ['Can we access counselling or couples support?', 'Is my medication affecting my mood or libido?', 'Are there peer groups for partners of people with facial palsy?'] },
    ],
    detail: [
      { t: 'h3', text: 'Context' },
      {
        t: 'p',
        text: 'Communication breakdown in hearing loss and facial palsy is well documented as a driver of relationship stress; interventions that train both partners (communication strategies) outperform training the individual alone in several hearing loss studies. Adjustment reactions in both the affected person and their partner are expected phases, not pathology – persistent distress in either warrants support.',
      },
    ],
    related: ['social-isolation', 'anxiety', 'living-with-facial-weakness', 'mental-wellbeing'],
  },
  {
    slug: 'mental-wellbeing',
    title: 'Mental wellbeing after Ramsay Hunt syndrome',
    summary: 'Protecting mood and confidence through recovery and beyond – with clear routes to help.',
    category: 'wellbeing',
    keywords: ['mental health', 'wellbeing', 'confidence', 'mood support', 'adjustment', 'self esteem'],
    sources: ['nhs-mental-health', 'nhs-depression', 'nhs-anxiety'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'A sudden change to your face, hearing or balance hits confidence, identity and future plans. Low mood and anxiety are common, treatable parts of recovery – not character defects.',
      },
      {
        t: 'p',
        text: 'Three layers of support: self-management (routine, connection, activity), peer support (people who get it), and professional help (talking therapies, GP, crisis services when needed). Use them in that order early – before crisis makes the choices for you.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The adjustment curve' },
      {
        t: 'p',
        text: 'Most people move through shock, protest, low ebb, and gradual re-engagement – in loops rather than a straight line. Bad mirror days and grief waves are normal at three months in, not evidence of failure. Knowing the curve exists prevents “I should be over this by now” self-judgement.',
      },
      { t: 'h3', text: 'Self-management that has evidence' },
      {
        t: 'ul',
        items: [
          'Behavioural activation: schedule one meaningful activity daily regardless of mood – action precedes motivation.',
          'Sleep regularity: fixed wake time even after bad nights.',
          'Movement at your capacity: short, regular walks beat heroic efforts.',
          'Limit symptom checking: fixed times, written questions saved for appointments.',
          'Reduce alcohol: it worsens sleep, mood and pain sensitivity while feeling like relief.',
        ],
      },
      { t: 'h3', text: 'Peer support' },
      {
        t: 'p',
        text: 'Facial palsy groups, tinnitus communities and RNID networks offer something professionals cannot: instant legitimacy. “You too?” removes the explaining burden. Lurking is fine; participating when ready is better.',
      },
      { t: 'h3', text: 'Professional help' },
      {
        t: 'ul',
        items: [
          'GP: mood screening, talking therapy referrals, medication where appropriate.',
          'NHS talking therapies (self-referral in most areas) for anxiety and depression.',
          'Psychology within specialist facial palsy or audiology services where available.',
          'Crisis routes: 999, NHS 111, Samaritans 116 123 – use them early if you are struggling; they exist for ordinary bad nights as much as emergencies.',
        ],
      },
      { t: 'everyday', text: 'Keep three anchors on bad days: one person you spoke to, one thing you did that mattered to you, one thing you did for your body. When all three are present, most days hold together.' },
      { t: 'ask', items: ['Can I have a mood and anxiety review?', 'What talking therapies can I self-refer to?', 'Is there psychological support within my specialist service?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Psychological adjustment to facial disfigurement and acquired disability follows documented patterns; stepped care (self-help → guided support → therapy → specialist) matches general mental health guidance. Exercise, behavioural activation and CBT have good evidence for mild–moderate depression and anxiety in physical health conditions. Crisis planning (knowing your numbers and routes) is a standard safety measure and worth setting up while well.',
      },
      { t: 'note', text: 'This site cannot provide emergency mental health care. If you are in crisis, contact 999 or NHS 111 immediately – you deserve real-time help, not a webpage.' },
    ],
    related: ['depression', 'anxiety', 'social-isolation', 'relationships-and-communication', 'sleep-disruption'],
  },
];
