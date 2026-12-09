import type { Topic } from './types';

const R = '2026-12-09';

/** Medical knowledge centre – part B: diagnosis, differentials, timing, treatment, eye care, pain. */
export const KNOWLEDGE_B: Topic[] = [
  {
    slug: 'diagnosis',
    title: 'How Ramsay Hunt syndrome is diagnosed',
    summary:
      'Diagnosis is mainly based on your symptoms and an ear and face examination, supported by hearing tests and sometimes a swab of the blisters.',
    keywords: [
      'diagnosis',
      'how diagnosed',
      'tests',
      'pcr swab',
      'audiometry',
      'house brackmann',
      'ent',
      'examination',
    ],
    sources: ['nhs-bells-palsy', 'nice-shingles', 'pubmed-sweeney-gilden', 'fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'There is no single blood test for Ramsay Hunt syndrome. Doctors diagnose it from the pattern: ear pain, blisters in or around the ear, and weakness of one side of the face – often with hearing or balance symptoms.',
      },
      {
        t: 'p',
        text: 'A doctor will examine your ear and face carefully, and check how well the face moves. A swab or sample from the blisters can confirm the varicella-zoster virus. Hearing tests (audiometry) are important because hearing loss may not be obvious at first.',
      },
    ],
    plain: [
      { t: 'h3', text: 'What the assessment involves' },
      {
        t: 'ul',
        items: [
          '**History:** exactly when symptoms started, the order they appeared, ear pain, rash, hearing change, dizziness, taste change, and your general health.',
          '**Ear examination:** looking into the ear canal with a speculum for blisters or swelling – blisters are often hidden inside.',
          '**Face examination:** asking you to raise eyebrows, close eyes tightly, smile, pucker – to gauge how much movement remains and grade the palsy.',
          '**Hearing check:** tuning forks or, ideally, formal audiometry to measure hearing in each ear.',
          '**Balance check:** eye movements, positioning tests where appropriate, and questions about how steady you feel.',
          '**Swab of blisters:** PCR testing can detect varicella-zoster virus and supports the diagnosis when there is a rash.',
        ],
      },
      { t: 'h3', text: 'What tests may be used' },
      {
        t: 'ul',
        items: [
          '**Audiometry** (hearing test) – baseline and often repeated later, since hearing loss can evolve.',
          '**Viral PCR** from vesicle fluid – confirmatory when blisters are present.',
          '**House-Brackmann grade** or another facial nerve scale – a shared shorthand for severity (grade 1 normal to grade 6 total paralysis).',
          '**Nerve conduction studies / EMG** – sometimes used after the first week or two to estimate how much of the nerve is damaged; not needed in everyone.',
          '**MRI** – not routine, but may be used when the picture is atypical, symptoms are bilateral, or another cause needs excluding.',
        ],
      },
      { t: 'why', text: 'No test can predict your personal recovery. Tests describe how things are now and help rule out other conditions. Anyone offering a scan or blood test that "predicts exactly how you will recover" is going beyond what evidence supports.' },
      { t: 'h3', text: 'Who makes the diagnosis' },
      {
        t: 'p',
        text: 'GPs arrange first-line assessment and often start treatment quickly. You may be referred to ENT (ear, nose and throat), neurology, or an audiology service for hearing tests and follow-up. In the UK, facial palsy services and charities such as Facial Palsy UK can help you find specialist support.',
      },
      { t: 'everyday', text: 'Keep a copy of your diagnosis, any hearing test results, and the date symptoms started. These details matter later – for treatment decisions, for rehab referrals, and for benefit or insurance forms.' },
      { t: 'ask', items: ['Can you record my facial grade so we can compare later?', 'When should I have a hearing test – now and in a few months?', 'Can I have a copy of my letters and test results?'] },
    ],
    detail: [
      { t: 'h3', text: 'Diagnostic reasoning' },
      {
        t: 'p',
        text: 'The clinical diagnosis rests on the combination of acute unilateral facial palsy with vesicles in the auditory canal or pinna, or a clear history of such vesicles. Where vesicles are absent, the diagnosis is less certain; PCR of vesicle material or serology may assist, but serology is complicated by widespread background VZV antibody positivity and is not routinely decisive.',
      },
      {
        t: 'p',
        text: 'Differential diagnosis is covered separately – stroke, Lyme disease, otitis media, diabetes-related facial palsy, other cranial neuropathies and, rarely, tumour must be considered, particularly when the course is atypical, bilateral, recurrent or progressive rather than a single rapid decline.',
      },
      {
        t: 'p',
        text: 'Audiometry should be performed as early as possible and repeated, because initial symptoms underestimate the final degree of hearing involvement in some patients. Vestibular testing (for example caloric or vHIT testing) is used in specialist settings where balance symptoms persist.',
      },
      { t: 'note', text: 'Evidence status: diagnostic criteria for Ramsay Hunt syndrome are not universally standardised across studies, which contributes to the wide variation in published outcomes. Ask what criteria your team is using so your records are clear.' },
    ],
    related: ['early-signs', 'other-conditions-doctors-check', 'why-timely-assessment', 'hearing-loss'],
  },
  {
    slug: 'other-conditions-doctors-check',
    title: 'Other conditions doctors need to rule out',
    summary:
      'Several conditions can look like Ramsay Hunt syndrome at first – including stroke, Bell’s palsy, ear infection and Lyme disease.',
    keywords: [
      'differential diagnosis',
      'misdiagnosis',
      'stroke',
      'lyme',
      'diabetes',
      'other causes facial palsy',
      'rule out',
    ],
    sources: ['nhs-stroke-symptoms', 'nhs-bells-palsy', 'nhs-otitis-media', 'ninds-bells-palsy'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Sudden facial weakness has several possible causes. The important ones doctors consider include stroke, Bell’s palsy, middle ear infection, Lyme disease, diabetes-related nerve problems, and (rarely) growths pressing on the nerve.',
      },
      {
        t: 'p',
        text: 'Getting the right label matters because each has different treatment. Stroke is the urgent one: face weakness with arm weakness or speech difficulty needs 999, not a routine appointment.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Conditions that can look similar' },
      {
        t: 'ul',
        items: [
          '**Stroke or TIA:** can cause face weakness, but usually also arm or leg weakness and speech difficulty, and typically spares the forehead. Sudden onset – this is a 999 emergency.',
          "[[bells-palsy|Bell's palsy]: the same nerve, sudden weakness, no blisters.",
          '**Middle ear infection (otitis media):** can cause facial weakness because the nerve runs through the middle ear. Ear infection treatment is different from antivirals.',
          '**Lyme disease:** transmitted by tick bites, can cause facial palsy, sometimes with other symptoms like a rash or joint pain. More common in certain areas.',
          '**Diabetes and other metabolic causes:** diabetes is associated with facial palsy and can affect how well the nerve recovers.',
          '**Guillain-Barré syndrome and other neurological conditions:** usually affect both sides or include other nerves and limb weakness.',
          '**Growths or cysts pressing on the nerve (rare):** suspected when symptoms come on slowly, come back repeatedly, or affect other nerves too.',
          '**Other viral infections of the ear** and rare infections in immunocompromised people may also be considered.',
        ],
      },
      { t: 'h3', text: 'Why doctors ask so many questions' },
      {
        t: 'p',
        text: 'They are checking the pattern: how fast it started (seconds to minutes for stroke; hours to days for nerve infections), whether other parts of the body are involved, whether the forehead moves, whether there is fever, rash elsewhere, tick exposure, or a history of diabetes. Atypical features prompt tests or referrals.',
      },
      { t: 'why', text: 'The facial nerve is a "final common pathway" for several different problems. The face looks the same from the outside, but the cause changes the treatment completely – which is why careful assessment comes before committing to a diagnosis.' },
      { t: 'everyday', text: 'If you were told one thing early on but the picture changed – blisters appeared, hearing dropped, or tests pointed elsewhere – it is reasonable to ask for the diagnosis to be reviewed. Diagnoses can legitimately evolve.' },
      { t: 'ask', items: ['What else could have caused my symptoms, and how did you rule it out?', 'Do I need tests for Lyme disease or diabetes?', 'Could anything else be contributing to my hearing loss or dizziness?'] },
      { t: 'urgent', text: 'Face weakness plus arm weakness, speech problems, sudden confusion, or a sudden severe headache – call 999 immediately. Do not wait for a GP appointment.' },
    ],
    detail: [
      { t: 'h3', text: 'Clinical discriminators' },
      {
        t: 'p',
        text: 'Upper motor neuron lesions (stroke) typically spare the forehead because the upper facial region receives bilateral cortical input; lower motor neuron lesions (viral facial palsy, including Ramsay Hunt) paralyse the whole hemiface. Exceptions occur – particularly with deep strokes – so the presence of forehead involvement does not exclude stroke, and sudden onset with any additional neurological sign warrants emergency assessment.',
      },
      {
        t: 'p',
        text: 'Bilateral facial palsy (less than 1% of facial palsies) shifts the differential towards Lyme disease, sarcoidosis, Guillain-Barré syndrome, HIV and other systemic causes. Recurrent unilateral palsy raises the question of tumour or other structural lesions and typically merits imaging.',
      },
      {
        t: 'p',
        text: 'In otitis media, facial palsy can result from direct inflammatory effects or cholesteatoma in chronic disease; otoscopy and ENT review are key. Diabetic facial palsy tends to occur in older adults and some studies report less complete recovery, though findings are not uniform.',
      },
      { t: 'note', text: 'Where evidence is limited: no single feature perfectly separates all causes in every case; clinicians rely on combinations of findings and sometimes on follow-up, which is why review appointments matter.' },
    ],
    related: ['diagnosis', 'early-signs', 'why-timely-assessment'],
  },
  {
    slug: 'why-timely-assessment',
    title: 'Why timely medical assessment matters',
    summary:
      'Early assessment protects the eye, allows time-sensitive treatment, confirms the diagnosis and catches urgent alternatives like stroke.',
    keywords: [
      'early treatment',
      'when to see doctor',
      'urgent',
      '72 hours',
      'time matters',
      'eye protection',
      'assessment',
    ],
    sources: ['nice-shingles', 'nhs-shingles', 'nhs-stroke-symptoms', 'pubmed-antivirals-facial-palsy'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Treatment for shingles-related conditions works best when started early – ideally within three days of the rash appearing (and certainly within a week). Antiviral medicine is time-sensitive.',
      },
      {
        t: 'p',
        text: 'Early assessment also protects the eye when the face cannot close properly, confirms whether hearing is affected, and rules out stroke. If you have sudden facial weakness, severe ear pain with blisters, or sudden hearing loss, get assessed the same day.',
      },
    ],
    plain: [
      { t: 'h3', text: 'What early assessment actually buys you' },
      {
        t: 'ol',
        items: [
          '**Treatment window:** antivirals for shingles are most effective when started early, ideally within 72 hours of the rash appearing and no later than a week. NICE advises treating shingles promptly where indicated.',
          '**Eye safety:** if you cannot close your eye fully, the cornea can dry out within hours to days. Early advice on lubricants, ointment and taping prevents a preventable injury to sight.',
          '**Hearing baseline:** a hearing test early gives a reference point. Later tests are compared against it, and time-sensitive causes of hearing loss are excluded.',
          '**Correct diagnosis:** examination can distinguish Ramsay Hunt from Bell’s palsy, stroke and ear infection – each with different management.',
          '**Safety-netting:** you leave knowing which warning signs should bring you back.',
        ],
      },
      { t: 'h3', text: 'What "too late" risks' },
      {
        t: 'p',
        text: 'Delaying does not mean nothing can be done – eye care, pain control, hearing follow-up and rehab all remain available at any stage. But delaying assessment in the first days can mean missing the antiviral window, missing an eye that is not closing properly, and delaying the recognition of stroke.',
      },
      { t: 'why', text: 'Nerve inflammation peaks in the early days. The evidence suggests – without certainty for any individual – that reducing viral replication and swelling early may improve the chance of a better outcome. The eye, meanwhile, is unprotected from the moment blinking fails.' },
      { t: 'h3', text: 'What to do in the first 72 hours' },
      {
        t: 'ul',
        items: [
          'Contact your GP, NHS 111 or an urgent care service the same day with facial weakness, ear blisters or sudden hearing change.',
          'Ask specifically about antiviral treatment and steroids – treatment decisions are for your prescriber.',
          'Start eye protection: lubricating drops during the day, ointment at night, tape the eye closed if advised.',
          'Note the exact date and time symptoms started, and whether the rash has appeared.',
        ],
      },
      { t: 'everyday', text: 'You do not need to argue or diagnose yourself. Describe what you have: “one side of my face has gone weak and my ear hurts” – and ask to be seen today.' },
      { t: 'ask', items: ['Am I within the treatment window for antivirals?', 'Is my eye closing fully – what should I use if not?', 'Which warning signs mean I should call again immediately?'] },
      { t: 'urgent', text: 'Call 999 for possible stroke (FAST). Same-day assessment for sudden facial weakness, sudden hearing loss, blisters near the eye, or severe unexplained ear pain with fever or severe headache.' },
    ],
    detail: [
      { t: 'h3', text: 'The evidence on timing' },
      {
        t: 'p',
        text: 'Guidance on shingles advises antivirals as soon as possible, ideally within 72 hours of rash onset and up to a week after, for people where treatment is indicated. Whether an equivalent window applies to facial palsy without rash is less clear, and clinicians must balance benefit against risk in each case.',
      },
      {
        t: 'p',
        text: 'Randomised trials of antivirals in facial palsy have produced heterogeneous results; subgroup analyses and reviews suggest possible benefit in Ramsay Hunt syndrome more consistently than in Bell’s palsy, but the certainty of evidence is moderate at best and no trial can promise an individual a particular outcome.',
      },
      {
        t: 'p',
        text: 'For sudden sensorineural hearing loss, observational evidence suggests outcomes may be better with earlier treatment, yet trial evidence remains contested – a genuine area of disagreement in the literature that you should discuss with your ENT team rather than assume.',
      },
      { t: 'note', text: 'This is why websites should not claim that a treatment "works" or that delay "ruins" outcomes. The honest position: early assessment is low-risk and potentially high-value; treatment decisions belong with your clinician.' },
    ],
    related: ['treatments-explained', 'diagnosis', 'early-signs', 'eye-care'],
  },
  {
    slug: 'treatments-explained',
    title: 'Treatment: antivirals, steroids and what evidence says',
    summary:
      'Antiviral tablets and steroids are commonly prescribed early. Evidence supports their use in Ramsay Hunt syndrome but does not guarantee recovery for anyone.',
    keywords: [
      'treatment',
      'antiviral',
      'aciclovir',
      'valaciclovir',
      'steroids',
      'prednisolone',
      'evidence',
      'medication',
    ],
    sources: ['nice-shingles', 'nhs-shingles', 'pubmed-sweeney-gilden', 'pubmed-antivirals-facial-palsy'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Treatment usually means antiviral tablets (such as aciclovir or valaciclovir), often combined with a short course of steroids (such as prednisolone), started as early as possible.',
      },
      {
        t: 'p',
        text: 'Evidence suggests these treatments help, on average, when started early – but trials are small, and no treatment can promise you recovery. Eye care, pain relief, hearing and balance follow-up and facial rehabilitation are equally part of treatment.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Antiviral medicine' },
      {
        t: 'p',
        text: 'Antivirals slow the virus’s ability to multiply, giving the immune system time to gain control. They do not delete the virus from your body. Common choices are [[antiviral|aciclovir]] or valaciclovir, taken as tablets (sometimes as a drip in hospital for severe cases or for people with weakened immune systems).',
      },
      {
        t: 'p',
        text: 'For shingles, NICE and the NHS advise prompt treatment where indicated – ideally within 72 hours of the rash appearing. In Ramsay Hunt syndrome, doctors commonly prescribe antivirals together with steroids, particularly when started within the first few days.',
      },
      { t: 'h3', text: 'Steroids (corticosteroids)' },
      {
        t: 'p',
        text: 'A short course of [[corticosteroid|prednisolone]] reduces inflammation and swelling around the nerve. In facial palsy generally, steroids are widely used to improve the chance of good facial recovery when started early. In Ramsay Hunt syndrome they are usually combined with antivirals. Steroids have side effects – your prescriber will discuss dose and duration, and they are not appropriate for everyone.',
      },
      { t: 'why', text: 'The nerve is trapped in bone. Reducing swelling in the first days may reduce pressure on the nerve fibres. This reasoning, plus trial data, is why early treatment is emphasised – but it remains a probabilistic benefit, not a guarantee.' },
      { t: 'h3', text: 'What the evidence does and does not say' },
      {
        t: 'ul',
        items: [
          '**Does say:** trials and reviews support early antiviral treatment in shingles; combined antiviral plus steroid treatment is commonly used in Ramsay Hunt syndrome and some trials show better facial outcomes than antivirals alone.',
          '**Does not say:** that treatment guarantees recovery, that any particular drug will work for you, or that starting late is pointless.',
          '**Is uncertain:** the exact size of benefit, the best dose and duration, and outcomes for hearing and balance specifically – studies are small because the condition is rare.',
        ],
      },
      { t: 'h3', text: 'Treatments that are not established' },
      {
        t: 'p',
        text: 'There is no established treatment that restores a dead nerve instantly. Be cautious about claims of miracle supplements, “virus-clearing” protocols, or clinics offering expensive unproven procedures. If something is not reflected in NICE guidance or peer-reviewed research, treat claims of certainty as a warning sign.',
      },
      { t: 'everyday', text: 'Take the full course as prescribed, attend follow-up, and put equal energy into eye protection, rest, and early rehab planning. Medication is one part of the first fortnight; protecting your eye and your energy are the parts you control.' },
      { t: 'ask', items: ['Which antiviral and steroid dose do you recommend, and for how long?', 'I have [kidney problems / diabetes / other conditions] – is this medicine safe for me?', 'What improvement should I expect by two weeks, and what if there is none?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence overview' },
      {
        t: 'p',
        text: 'Guidance for shingles recommends antivirals for people at risk of complications or with moderate-to-severe symptoms, started as soon as possible (ideally within 72 hours of rash onset, up to 7 days). For facial palsy, Cochrane-level reviews of antivirals have found uncertain overall benefit in Bell’s palsy when pooled, while analyses of Ramsay Hunt syndrome subsets suggest benefit for facial recovery when treated early – though based on small trials with methodological limitations.',
      },
      {
        t: 'p',
        text: 'Steroid trials in Bell’s palsy show improved probability of complete recovery when started early; combined therapy in Ramsay Hunt has been studied in several small randomised trials with generally favourable but not unanimous results. Heterogeneity in dosing (acyclovir 400mg five times daily vs valaciclovir 1g three times daily, commonly 7–10 days) limits direct comparison.',
      },
      {
        t: 'p',
        text: 'Adverse effects to monitor: renal impairment with antivirals (dose adjustment, hydration), steroid-related mood/sleep/glucose effects and longer-term risks with repeated courses. Antivirals do not replace the immune system – recurrence prevention strategies (e.g. vaccine recommendations for older adults) are separate from acute treatment.',
      },
      { t: 'note', text: 'Areas of limited or conflicting evidence: treatment of Ramsay Hunt syndrome without rash; treatment started beyond 72 hours; optimal management of associated hearing loss; prevention of post-herpetic neuralgia specifically in RHS. These are honest gaps, not oversights.' },
    ],
    related: ['why-timely-assessment', 'recovery-timeline', 'managing-pain', 'what-we-know-and-dont-know'],
  },
  {
    slug: 'eye-care',
    figure: 'eye-closure',
    title: 'Protecting your eye',
    summary:
      'When the face cannot close properly or tears dry up, the cornea can be injured. Eye protection is the single most important self-care step.',
    keywords: [
      'eye protection',
      'dry eye',
      'cornea',
      'lagophthalmos',
      'lubricants',
      'taping eye',
      'eye care facial palsy',
    ],
    sources: ['nhs-dry-eyes', 'fpuk', 'nice-shingles'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'If you cannot close your eye fully or do not blink properly, the front of the eye (cornea) dries out and can become scratched or infected. This can threaten your sight.',
      },
      {
        t: 'p',
        text: 'The protection routine is simple: lubricating drops during the day, ointment at night, tape the eye closed if advised, wear glasses outdoors, and get an urgent review if the eye is red, painful or your vision changes.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Why the eye is at risk' },
      {
        t: 'p',
        text: 'Blinking spreads tears evenly and keeps the cornea moist. Tears also contain substances that fight infection. When the facial nerve is affected, two things go wrong: the eyelid does not close fully (lagophthalmos), and tear production may drop because one of the nerve’s jobs is to signal the tear gland.',
      },
      { t: 'why', text: 'A cornea without adequate tears is like unprotected skin left in the wind – it dries, cracks, and becomes vulnerable to infection. Damage can happen overnight while you sleep, which is why night-time protection matters most.' },
      { t: 'h3', text: 'The protection routine' },
      {
        t: 'ol',
        items: [
          '**Daytime:** preservative-free lubricating drops or gel, regularly – more often than feels necessary, because dryness often is not obvious until it hurts.',
          '**Nighttime:** apply a thick eye ointment before sleep, then gently tape the eye closed (skin-friendly tape, following your clinician’s advice).',
          '**Outdoors:** wear glasses or sunglasses to block wind and dust; consider a moisture chamber or eye patch if advised.',
          '**Make-up:** avoid anything inside the lash line until the eye closes fully.',
          '**Check:** look in a mirror – does the eye close when you try? Is it red, gritty, painful, or is vision blurred?',
        ],
      },
      { t: 'h3', text: 'Warning signs' },
      {
        t: 'p',
        text: 'Increasing redness, pain, light sensitivity, persistent blurred vision, or a discharge that does not clear need same-day medical attention. Eye problems in facial palsy can escalate quickly, and an ophthalmologist (eye doctor) may need to see you.',
      },
      { t: 'everyday', text: 'Put drops where you will see them – next to the kettle, by the bed, in your bag. A timer on your phone can help when you are tired. Carrying a small bottle everywhere is not overreacting; it is the standard advice after facial palsy.' },
      { t: 'ask', items: ['Is my eye closing fully – should I tape it at night?', 'Which drops do you recommend – how often?', 'Should I be referred to ophthalmology?'] },
    ],
    detail: [
      { t: 'h3', text: 'Mechanism and evidence' },
      {
        t: 'p',
        text: 'Facial palsy-related exposure keratopathy results from incomplete lid closure and reduced blink amplitude, compounded by diminished reflex tearing from disruption of parasympathetic fibres (greater petrosal nerve). Corneal complications range from superficial punctate keratopathy to ulceration and, rarely, perforation – uncommon with consistent protection but documented when neglected.',
      },
      {
        t: 'p',
        text: 'Management tiers: lubrication (aqueous drops, gels, ointments), moisture chambers or taping, and where exposure persists, temporary weight or spring implants, tarsorrhaphy, or botulinum toxin-induced eyelid closure are used by specialists. The choice depends on severity and duration; most patients recover lid closure as the nerve recovers.',
      },
      { t: 'note', text: 'Evidence status: eye protection in facial palsy is supported by physiological reasoning and clinical consensus; large randomised trials of specific regimens are lacking, but the intervention is low-risk and the consequences of neglect are serious.' },
    ],
    related: ['facial-paralysis', 'dry-eyes', 'difficulty-blinking', 'facial-rehabilitation'],
  },
  {
    slug: 'managing-pain',
    title: 'Managing pain',
    summary:
      'Pain in Ramsay Hunt syndrome can be ear pain, facial pain or nerve pain. Different types respond to different approaches.',
    keywords: [
      'pain',
      'ear pain',
      'neuropathic pain',
      'post herpetic neuralgia',
      'painkillers',
      'nerve pain treatment',
      'burning face',
    ],
    sources: ['nhs-shingles', 'nice-shingles', 'pubmed-sweeney-gilden'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Pain often starts as severe ear and facial pain during the illness, and for some people continues afterwards as nerve pain – burning, shooting or electric-shock sensations.',
      },
      {
        t: 'p',
        text: 'Ordinary painkillers help some types; nerve pain often needs different medicines (such as amitriptyline, gabapentin or pregabalin) prescribed by a doctor. Pain that persists beyond the rash deserves review – it is treatable, not something to endure.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Types of pain you might have' },
      {
        t: 'ul',
        items: [
          '**Acute ear/face pain** during the blisters phase – often intense, described as burning or stabbing.',
          '**Headache** – common in the early illness.',
          '**Post-herpetic neuralgia** – nerve pain continuing after the rash heals, in the same area.',
          '**Later facial nerve pain** – aching or shooting pains that can come and go with recovery, sometimes triggered by movement or touch.',
          '**Pain from other causes** – for example jaw (TMJ) problems, dental pain or migraine, which are not automatically part of Ramsay Hunt syndrome.',
        ],
      },
      { t: 'h3', text: 'What may help' },
      {
        t: 'ul',
        items: [
          'Paracetamol and anti-inflammatory painkillers (if safe for you) for the early pain.',
          'Nerve-specific medicines – prescribed for neuropathic [[neuropathic-pain|pain]] – which take time to work and need careful dosing.',
          'Topical treatments or localised approaches in some cases, on specialist advice.',
          'Cool packs, resting in a quiet dark room, and sleep position adjustments during acute phases.',
          'Pain diaries to show patterns – useful for appointments and for benefit forms.',
        ],
      },
      { t: 'why', text: 'When a nerve is inflamed, its pain signals become amplified – the nerve itself is generating the pain, not ongoing tissue damage. That is why ordinary painkillers often fail for nerve pain, and why the medicines that work are those that calm nerve signalling.' },
      { t: 'h3', text: 'When pain needs urgent review' },
      {
        t: 'p',
        text: 'Sudden severe headache unlike any before, pain with fever and confusion, pain with new weakness or speech problems, or eye pain with vision change – all need urgent assessment rather than a routine pain review.',
      },
      { t: 'everyday', text: 'Persistent pain is exhausting and invisible to others. Recording it – intensity, triggers, what helps – gives you evidence at appointments and helps a prescriber see the pattern rather than a snapshot.' },
      { t: 'ask', items: ['Could some of my pain be nerve pain rather than ordinary pain?', 'Are my painkillers safe with my other medicines?', 'If pain continues past the rash, what are the next options?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Post-herpetic neuralgia is a recognised complication of shingles; risk rises with age and with severity of acute pain. Antivirals started promptly reduce, but do not eliminate, the risk of prolonged pain. For established neuropathic pain, NICE guidance on neuropathic pain supports amitriptyline, duloxetine, gabapentin or pregabalin as options, with the caveat that individual response varies and side effects often limit dosing.',
      },
      {
        t: 'p',
        text: 'Facial nerve pain during recovery may relate to aberrant regeneration or ongoing inflammation; evidence on specific treatments for this pattern in Ramsay Hunt syndrome is limited, and management is often individualised by pain or neurology teams.',
      },
      { t: 'note', text: 'Do not exceed stated doses of paracetamol or combine products with the same active ingredient. Ask a pharmacist if you are unsure – this is a free and quick check.' },
    ],
    related: ['facial-nerve-pain', 'other-nerve-pain', 'treatments-explained', 'sleep-disruption'],
  },
];
