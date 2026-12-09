import type { Topic } from './types';

const R = '2026-12-09';

/**
 * Medical knowledge centre – part A.
 * Written against the sources listed on each topic and reviewed on 2026-12-09.
 */
export const KNOWLEDGE_A: Topic[] = [
  {
    slug: 'what-is-ramsay-hunt-syndrome',
    figure: 'ramsay-hunt-signs',
    title: 'What is Ramsay Hunt syndrome?',
    summary:
      'A rare complication of the chickenpox virus reactivating near the facial nerve, causing ear pain, blisters and facial weakness on one side.',
    keywords: [
      'ramsay hunt',
      'what is ramsay hunt',
      'herpes zoster oticus',
      'facial nerve',
      'shingles of the ear',
      'chickenpox virus',
      'vzv',
      'definition',
    ],
    sources: ['nhs-shingles', 'nice-shingles', 'pubmed-sweeney-gilden', 'fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Ramsay Hunt syndrome happens when the chickenpox (varicella-zoster) virus, which stays dormant in your body after childhood chickenpox, reactivates and affects the facial nerve near your ear.',
      },
      {
        t: 'p',
        text: 'It usually causes severe ear pain, blisters in or around the ear, and weakness or paralysis of one side of the face. It can also affect hearing, taste and balance. It is not contagious in the way people often fear, and it is not the same as ordinary shingles elsewhere on the body or as Bell’s palsy.',
      },
      {
        t: 'p',
        text: 'It is uncommon, and it affects different people very differently. Some people recover well; others are left with lasting hearing, facial or balance problems. No one can predict exactly how an individual will recover.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The short version' },
      {
        t: 'p',
        text: 'You had chickenpox – probably as a child. The virus (varicella-zoster) never left your body. It settled quietly in nerve tissue near your ear. Years later it reactivated. Because of where it reactivated, it inflamed the facial nerve, and that is Ramsay Hunt syndrome.',
      },
      { t: 'h3', text: 'The relationship with shingles' },
      {
        t: 'p',
        text: 'Ramsay Hunt syndrome is a form of [[shingles]]. Shingles is the name for the varicella-zoster virus reactivating anywhere along a nerve. When it reactivates around the ear and involves the facial nerve, doctors call it [[herpes zoster oticus]] – shingles of the ear – and when facial weakness or paralysis is present, the diagnosis is Ramsay Hunt syndrome.',
      },
      {
        t: 'p',
        text: 'So the same virus, the same basic process, just in a particular place. Ordinary shingles on your chest or back does not affect the facial nerve and does not cause facial paralysis. That is the key difference from shingles elsewhere on the body.',
      },
      { t: 'h3', text: 'Why the face, ear, hearing and balance all get involved' },
      {
        t: 'p',
        text: 'The [[facial-nerve]] travels through a narrow bony tunnel right past the inner ear. The nerves for hearing and balance ([[eighth-cranial-nerve]]) run alongside it, and the virus sits in a bend of the facial nerve close to the ear. When the virus reactivates, the swelling and inflammation can affect the facial nerve itself and sometimes the neighbouring hearing and balance structures too.',
      },
      { t: 'why', text: 'It is not that the virus "attacks the face". It reactivates where the nerve ganglion sits – in a cramped bony channel beside the ear. Swelling in a tight space affects whatever else is nearby, which is why ear symptoms, hearing changes and dizziness can appear alongside facial weakness.' },
      { t: 'h3', text: 'Why it is often mistaken for Bell’s palsy' },
      {
        t: 'p',
        text: 'Both conditions suddenly weaken one side of the face, because both affect the facial nerve. The main difference is that Ramsay Hunt syndrome usually produces ear pain and blisters, while Bell’s palsy does not. The blisters can be subtle, inside the ear canal or behind the ear, so they are easy to miss – which is why doctors are taught to look carefully at the ear. Early on, before blisters appear, the two can look very similar.',
      },
      {
        t: 'p',
        text: 'The distinction matters because treatment timing and outlook differ slightly, and because blistering changes what treatments are considered. See [[rhs-vs-bells-palsy]].',
      },
      { t: 'h3', text: 'Why it differs from ordinary shingles' },
      {
        t: 'p',
        text: 'Ordinary shingles usually causes a painful rash in a band on one side of the trunk, with blisters that crust over. Ramsay Hunt syndrome is shingles in a specific, high-stakes location: the nerves around the ear and face. That location is what brings facial paralysis, hearing loss, taste changes and vertigo into the picture – risks that shingles on the skin does not carry.',
      },
      { t: 'h3', text: 'It affects different people differently' },
      {
        t: 'p',
        text: 'Some people have a mild episode: a few blisters, temporary weakness, full recovery. Others have severe facial paralysis, lasting deafness in one ear, constant [[tinnitus]], disabling [[vertigo]] or long-term pain. Age, how quickly treatment starts, how severe the initial nerve damage is and your own health all play a part – but none of them can predict one person’s outcome with certainty.',
      },
      { t: 'everyday', text: 'A diagnosis explains a lot: the fatigue, the difficulty following conversation, the strange taste, the exhaustion after social situations. It does not mean you will recover in a particular way, and it does not mean every new symptom is part of it. New or changing symptoms deserve their own assessment.' },
      { t: 'ask', items: ['Which parts of my ear and face are affected?', 'Has my hearing been tested?', 'Do I need eye protection advice?', 'What treatment do you recommend, and how soon should it start?'] },
    ],
    detail: [
      { t: 'h3', text: 'The medical picture' },
      {
        t: 'p',
        text: 'Ramsay Hunt syndrome is defined by latency reactivation of varicella-zoster virus (VZV) in the [[geniculate ganglion]] – the sensory ganglion of the facial nerve – producing the triad of ear pain, vesicular eruption in the ear, and facial palsy. Involvement of the vestibulocochlear nerve accounts for sensorineural hearing loss and vestibular symptoms, and variants exist where hearing loss or vertigo dominate or where rash is absent ("zoster sine herpete"), though the latter is harder to diagnose confidently.',
      },
      {
        t: 'p',
        text: 'Pathologically the nerve shows inflammatory infiltration, oedema and sometimes haemorrhage within the bony fallopian canal. Because the facial nerve is trapped in a rigid canal, inflammation raises pressure and can compromise blood flow – the same mechanical reasoning used to explain facial palsy in general. Herpes zoster oticus without facial involvement is sometimes distinguished from Ramsay Hunt syndrome in the literature, but usage varies between sources.',
      },
      { t: 'why', text: 'The nerve runs its entire course through bone. There is no room for it to swell, so inflammation translates directly into compression of the nerve fibres – which is why function can be lost quickly and why early treatment is thought to matter.' },
      {
        t: 'p',
        text: 'Evidence quality note: because the syndrome is rare, most treatment evidence comes from small randomised trials and observational series, often grouped with Bell’s palsy studies. Estimates of recovery vary widely between studies. This site does not quote single recovery percentages as fact because the underlying studies differ in definition, treatment timing and how recovery was measured.',
      },
      {
        t: 'p',
        text: 'See also [[how-the-virus-reactivates]], [[the-facial-nerve]], [[hearing-and-balance]] and [[rhs-vs-bells-palsy]].',
      },
    ],
    urgent:
      'Sudden face weakness with arm weakness or speech difficulty can be a stroke – call 999. New sudden hearing loss needs assessment within days. Severe eye symptoms need urgent review.',
    related: ['rhs-vs-bells-palsy', 'early-signs', 'diagnosis', 'why-timely-assessment'],
  },
  {
    slug: 'how-the-virus-reactivates',
    figure: 'nerve-path',
    title: 'How the virus reactivates',
    summary:
      'After chickenpox, the varicella-zoster virus stays dormant in nerve tissue. Later it can reactivate as shingles – and near the facial nerve, as Ramsay Hunt syndrome.',
    keywords: [
      'varicella zoster',
      'chickenpox',
      'virus reactivation',
      'dormant',
      'latency',
      'immune system',
      'triggers',
      'shingles cause',
    ],
    sources: ['nhs-shingles', 'nice-shingles', 'pubmed-sweeney-gilden'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'The varicella-zoster virus causes chickenpox. After you recover, it does not disappear – it hides in nerve tissue, kept in check by your immune system.',
      },
      {
        t: 'p',
        text: 'Later in life, often when immunity is lower or under strain, the virus can wake up and travel along a nerve. That is shingles. When it wakes up in the facial nerve near the ear, the result is Ramsay Hunt syndrome.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Chickenpox first, shingles later' },
      {
        t: 'p',
        text: 'Almost everyone who had chickenpox carries the varicella-zoster virus for life. It retreats into clusters of nerve cells – called ganglia – and stays there quietly, sometimes for decades. Your immune system keeps it suppressed.',
      },
      { t: 'h3', text: 'Reactivation' },
      {
        t: 'p',
        text: 'When immune defences dip, the virus can become active again. It multiplies and travels along the nerve to the skin or mucosa the nerve supplies, which is why shingles appears in a band on one side of the body, along the path of a single nerve.',
      },
      { t: 'why', text: 'The immune system does not erase the virus; it contains it. Anything that lowers those defences – ageing, illness, stress, some treatments – can let it through. This is why shingles and Ramsay Hunt syndrome are more common in older adults and in people with weakened immune systems.' },
      { t: 'h3', text: 'Why it chose the facial nerve' },
      {
        t: 'p',
        text: 'The virus had been resting in the [[geniculate ganglion]], a small bend of the facial nerve close to the ear. When it reactivated there, inflammation of that nerve caused the ear pain, blisters and facial weakness of [[ramsay-hunt-syndrome]].',
      },
      { t: 'h3', text: 'Can you catch it from someone?' },
      {
        t: 'p',
        text: 'You cannot catch Ramsay Hunt syndrome or shingles from another person. But someone with active shingles blisters can pass the chickenpox virus to a person who has never had chickenpox or the vaccine – that person would develop chickenpox, not shingles. People with active facial or ear blisters are usually advised to avoid close contact with pregnant women, newborns and people with seriously weakened immune systems until the blisters have crusted over.',
      },
      { t: 'everyday', text: 'You did nothing wrong to cause this. Reactivation is a normal biological event that becomes more likely with age. It is not a sign that your health has failed.' },
      { t: 'ask', items: ['Could my immune system be contributing? Do I need any checks?', 'Am I still infectious, and to whom?', 'Should anyone in my household be assessed?'] },
    ],
    detail: [
      { t: 'h3', text: 'In a little more depth' },
      {
        t: 'p',
        text: 'Following primary varicella infection, VZV establishes latency in sensory ganglia – classically dorsal root ganglia, but also cranial nerve ganglia including the trigeminal and geniculate ganglia. Reactivation involves viral gene expression, replication and centripetal or centrifugal axonal transport, producing dermatomal disease. Cell-mediated immunity is the main control mechanism; its decline with age (immunosenescence) is the single most consistent risk factor for shingles.',
      },
      {
        t: 'p',
        text: 'Why one ganglion reactivates rather than another is not precisely known. Studies of ganglionic viral load and immune surveillance are limited, and there is no reliable way to predict which nerve will be involved.',
      },
      {
        t: 'p',
        text: '“Zoster sine herpete” – reactivation with nerve symptoms but no rash – is described in the literature, particularly with PCR or serology evidence, but diagnosis without objective confirmation is difficult and the concept remains debated.',
      },
      { t: 'note', text: 'Evidence status: the link between chickenpox, shingles and the virus is well established. Predicting or preventing reactivation in a specific individual is not currently possible, and claims of supplements or treatments that "clear the virus" are not supported by evidence.' },
    ],
    related: ['what-is-ramsay-hunt-syndrome', 'early-signs', 'treatments-explained'],
  },
  {
    slug: 'the-facial-nerve',
    figure: 'nerve-path',
    title: 'The facial nerve: what it does and why it matters',
    summary:
      'The facial nerve controls facial expression, taste, tears and a protective muscle in the ear. Understanding it explains most Ramsay Hunt symptoms.',
    keywords: [
      'facial nerve',
      'seventh cranial nerve',
      'anatomy',
      'facial expression',
      'taste',
      'tears',
      'stapedius',
      'nerves face',
    ],
    sources: ['ninds-bells-palsy', 'fpuk', 'pubmed-sweeney-gilden'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'The facial nerve (the seventh cranial nerve) does much more than move your face. It carries signals for expression, taste on the front of the tongue, tears and the tiny muscle that protects your ear from loud sounds.',
      },
      {
        t: 'p',
        text: 'It leaves the brain, travels through a narrow bony tunnel past the middle and inner ear, then branches out across the face. That tunnel is why ear disease and facial nerve problems are so closely linked – and why swelling there causes trouble.',
      },
    ],
    plain: [
      { t: 'h3', text: 'What the facial nerve actually does' },
      {
        t: 'ul',
        items: [
          'Moves the muscles of facial expression – smiling, blinking, frowning, closing the lips.',
          'Carries taste sensation from the front two-thirds of the tongue.',
          'Helps produce tears (via the lacrimal gland) and saliva.',
          'Controls the [[stapedius-muscle]], the tiny muscle that dampens loud sounds in the middle ear.',
          'Carries some sensation from part of the ear.',
        ],
      },
      { t: 'h3', text: 'Its journey past the ear' },
      {
        t: 'p',
        text: 'The nerve exits the brainstem, passes through the internal auditory canal alongside the hearing and balance nerves, reaches the [[geniculate ganglion]] in a bony bend, then continues through a canal that runs right through the temporal bone – literally a tunnel inside the bone next to your ear – before emerging to branch across the face.',
      },
      { t: 'why', text: 'Because the nerve’s long course is encased in bone, there is no room for it to expand when it swells. Inflammation compresses the nerve against the bone, which interferes with the signals travelling along it. That is the central mechanical idea behind facial paralysis from infection, and it is why the ear is so often involved.' },
      { t: 'h3', text: 'Why one symptom leads to another' },
      {
        t: 'p',
        text: 'Each function maps onto a symptom: muscle control failing → facial weakness; taste fibres involved → food tastes odd; tear production failing → dry, sore eye; stapedius muscle failing → sounds feel uncomfortably loud ([[hyperacusis]]); nerve irritation → pain.',
      },
      { t: 'h3', text: 'Upper and lower face' },
      {
        t: 'p',
        text: 'The nerve supplies the whole side of the face. In a facial nerve problem (lower motor neuron), the forehead is usually affected too – you cannot wrinkle that side of the forehead or raise the eyebrow. In a stroke (upper motor neuron), the forehead is typically spared, because the forehead receives supply from both sides of the brain. This difference helps doctors, but it is not perfect in every case, so sudden face weakness should always be checked urgently rather than self-diagnosed.',
      },
      { t: 'everyday', text: 'This is why one nerve can produce such a strange mixture of problems: face, taste, ear protection, tears. When people say “my face, my eye, my ear and my taste all changed at once”, that is the facial nerve explaining all four.' },
      { t: 'ask', items: ['How severely is my facial nerve affected (is there a grade)?', 'Is my eye closing properly?', 'Is the stapedius muscle involved – why do loud sounds hurt?'] },
    ],
    detail: [
      { t: 'h3', text: 'Anatomy in more detail' },
      {
        t: 'p',
        text: 'The facial nerve has a long intracranial and intratemporal course often described in segments: cisternal, canalicular, labyrinthine (through the fallopian canal to the geniculate ganglion), tympanic, mastoid and extracranial. Its motor root exits at the cerebellopontine angle, travels with the vestibulocochlear nerve through the internal auditory meatus, and gives rise to the greater petrosal nerve (lacrimation) at the geniculate ganglion before the nerve turns posteriorly through the tympanic and mastoid segments.',
      },
      {
        t: 'p',
        text: 'Branches of the stapedial nerve (to stapedius) and chorda tympani (taste, submandibular/sublingual salivary glands) arise in the middle ear segment. The nerve then exits the stylomastoid foramen and divides within the parotid gland into temporal, zygomatic, buccal, marginal mandibular and cervical branches.',
      },
      {
        t: 'p',
        text: 'Clinically, House-Brackmann grading (1 normal to 6 total paralysis) remains widely used, though regional grading systems exist. Electroneurography/EMG performed days to weeks after onset can inform prognosis by estimating axonal loss – timing matters, because degeneration takes days to declare itself.',
      },
      { t: 'note', text: 'Where evidence is limited: precise predictions of which functions recover, and how quickly, remain unreliable for individuals. Tests can estimate severity but not guarantee an outcome.' },
    ],
    related: ['what-is-ramsay-hunt-syndrome', 'hearing-and-balance', 'facial-rehabilitation', 'synkinesis'],
  },
  {
    slug: 'hearing-and-balance',
    figure: 'hearing-pathway',
    title: 'Why hearing and balance get affected',
    summary:
      'The hearing and balance nerves run beside the facial nerve, so inflammation there can cause hearing loss, tinnitus, vertigo and unsteadiness.',
    keywords: [
      'hearing loss',
      'vestibular nerve',
      'eighth nerve',
      'inner ear',
      'vertigo',
      'why hearing affected',
      'balance nerve',
      'cochlea',
    ],
    sources: ['nhs-hearing-loss', 'nhs-vertigo', 'pubmed-sweeney-gilden', 'rnid'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'The nerves for hearing and balance sit immediately next to the facial nerve inside the same narrow bony tunnel by the ear.',
      },
      {
        t: 'p',
        text: 'When the virus inflames that area, it can affect those neighbouring structures too. That is why hearing changes, [[tinnitus]], [[vertigo]] and unsteadiness often appear together with facial weakness.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The neighbourhood' },
      {
        t: 'p',
        text: 'Sound travels down the ear canal, makes the eardrum vibrate, and passes through three tiny bones in the middle ear into the [[cochlea]] in the inner ear. There, tiny hair cells convert vibrations into nerve signals. Those signals travel along the hearing nerve to the brain.',
      },
      {
        t: 'p',
        text: 'Next to the cochlea are the fluid-filled canals of the [[vestibular-system]], which tell your brain how your head is moving. The hearing and balance nerves merge into one nerve bundle that runs right beside the facial nerve through the bony canal.',
      },
      { t: 'h3', text: 'Why inflammation spreads to them' },
      {
        t: 'p',
        text: 'The virus reactivates in tissue that is packed into a space only millimetres wide. Inflammation, swelling and pressure there can affect the cochlea, the vestibular system and the nerves themselves – depending on exactly where the inflammation is strongest.',
      },
      { t: 'why', text: 'It is a proximity effect, not a separate disease. The structures share a very small amount of space, so one inflamed area spills over onto its neighbours.' },
      { t: 'h3', text: 'What that can mean in practice' },
      {
        t: 'ul',
        items: [
          'Hearing may drop suddenly in the affected ear – from muffled hearing to near-deafness on that side.',
          'Tinnitus may appear as ringing, buzzing or hissing in the ear.',
          'Vertigo – a spinning sensation – may start suddenly and can be severe, with nausea and vomiting.',
          'Balance may stay poor for days or weeks after the spinning stops.',
          'Loud sounds may feel uncomfortable because the protective stapedius muscle is affected ([[hyperacusis]]).',
          'The two ears may send mismatched signals, making sounds seem doubled or out of tune ([[diplacusis]]).',
        ],
      },
      { t: 'everyday', text: 'Hearing loss on one side changes how you cope in noisy rooms; dizziness changes how safely you can move around; tinnitus affects concentration and sleep. These are real functional effects, not imagination – and they are common reasons people need support long after the acute illness settles.' },
      { t: 'ask', items: ['Can I have a hearing test (audiometry) now and again in a few months?', 'Is my dizziness from the inner ear, and what is the risk of falling?', 'Could my hearing loss be permanent – what are my options if it is?'] },
    ],
    detail: [
      { t: 'h3', text: 'Mechanisms in more detail' },
      {
        t: 'p',
        text: 'Sensorineural hearing loss in Ramsay Hunt syndrome may result from direct viral involvement of the cochlea or vestibulocochlear nerve, from inflammation or vascular compromise in the internal auditory canal, or from the effect of associated labyrinthine inflammation. Conductive components can coexist if middle ear inflammation or eustachian tube dysfunction is present; audiometry distinguishes the two.',
      },
      {
        t: 'p',
        text: 'Vestibular symptoms reflect involvement of the vestibular nerve or labyrinth. Findings on examination can include nystagmus; where the presentation is atypical or severe, imaging and specialist assessment help exclude other causes.',
      },
      {
        t: 'p',
        text: 'Prognostic data are limited and heterogeneous. Some series report high rates of hearing recovery, others report a meaningful minority with permanent loss; figures differ with how and when hearing was measured. This site therefore does not present a single percentage as established fact.',
      },
      { t: 'urgent', text: 'Sudden hearing loss – a rapid drop in hearing over hours to days – needs urgent assessment, ideally within days, because treatment decisions are time-sensitive. New severe vertigo with weakness, double vision, slurred speech or severe headache needs emergency assessment to exclude stroke.' },
    ],
    related: ['hearing-loss', 'tinnitus', 'vertigo', 'balance-difficulties', 'why-timely-assessment'],
  },
  {
    slug: 'rhs-vs-bells-palsy',
    figure: 'nerve-path',
    title: 'Ramsay Hunt syndrome vs Bell’s palsy',
    summary:
      'Both weaken one side of the face. The key differences are blisters and ear pain, the likely outlook, and treatment considerations.',
    keywords: [
      'bell palsy difference',
      'bells palsy vs ramsay hunt',
      'facial palsy causes',
      'misdiagnosis',
      'vesicles',
      'ear pain',
    ],
    sources: ['nhs-bells-palsy', 'ninds-bells-palsy', 'pubmed-sweeney-gilden', 'fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Bell’s palsy and Ramsay Hunt syndrome both suddenly weaken one side of the face, because both affect the facial nerve. That is why they are often confused.',
      },
      {
        t: 'p',
        text: 'The differences: Ramsay Hunt usually has severe ear pain and blisters in or around the ear; Bell’s palsy does not. Ramsay Hunt is also more likely to involve hearing and balance, and the chance of full recovery is generally considered lower – but outcomes vary hugely for both.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Side-by-side' },
      {
        t: 'ul',
        items: [
          '**Face:** both cause sudden weakness or paralysis of one side of the face.',
          '**Ear pain:** common and often severe in Ramsay Hunt; not a feature of Bell’s palsy.',
          '**Blisters:** present in or around the ear in Ramsay Hunt (may be inside the ear canal and easy to miss); absent in Bell’s palsy.',
          '**Hearing and balance:** commonly affected in Ramsay Hunt; not part of Bell’s palsy itself (though ear symptoms can occur).',
          '**Cause:** both involve the facial nerve; Ramsay Hunt is caused by varicella-zoster virus reactivation, while the cause of Bell’s palsy is often unclear (it is associated with viral inflammation, sometimes herpes simplex).',
          '**Usual outlook:** on average, incomplete recovery is more common after Ramsay Hunt than after Bell’s palsy – but averages do not predict an individual’s result.',
        ],
      },
      { t: 'h3', text: 'Why the confusion is understandable' },
      {
        t: 'p',
        text: 'Early in Ramsay Hunt, blisters may not have appeared yet, and the face looks identical to Bell’s palsy. Blisters inside the ear canal are hidden from casual view. Doctors are specifically advised to examine the ear carefully in any facial palsy, precisely because of this trap. It is also possible for the rash to be very sparse or, rarely, absent.',
      },
      { t: 'why', text: 'Both conditions affect the same nerve at a similar location in its bony canal. The virus differs (varicella-zoster in Ramsay Hunt; in Bell’s palsy the evidence points variously to herpes simplex and other causes), but the mechanics of nerve swelling and compression are similar.' },
      { t: 'h3', text: 'Does the difference change anything?' },
      {
        t: 'p',
        text: 'It can influence treatment choices: doctors may be more inclined to combine [[antiviral|antiviral medicine]] with [[corticosteroid|steroids]] when varicella-zoster involvement is suspected or confirmed, and monitoring may include hearing tests and balance assessment. Eye care, follow-up and rehabilitation advice apply to both.',
      },
      { t: 'h3', text: 'What if I was told it was Bell’s palsy at first?' },
      {
        t: 'p',
        text: 'It happens often. If blisters appeared later, or hearing/ear symptoms developed, the diagnosis may have been updated. It is worth asking your doctor or ENT specialist whether the diagnosis has been reviewed, and whether a hearing test has been done.',
      },
      { t: 'everyday', text: 'Knowing which condition you had matters for understanding your symptoms and your rehab – not for blame. If your records say Bell’s palsy but you had ear blisters or hearing loss, ask for a review.' },
      { t: 'ask', items: ['Was there any blistering when my ear was examined?', 'Should my diagnosis be reviewed given my ear or hearing symptoms?', 'Do I need a hearing test and balance review?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Trials of antivirals in facial palsy have produced mixed results overall. Analyses that separate Bell’s palsy from Ramsay Hunt syndrome generally find stronger support for antivirals in Ramsay Hunt, where viral reactivation is demonstrable, than in Bell’s palsy, where a viral aetiology is presumed rather than proven. Steroids are widely used in acute facial palsy; combined therapy is common in Ramsay Hunt practice, though the size of benefit and the optimal regimen remain subjects of ongoing research.',
      },
      {
        t: 'p',
        text: 'Prognostic comparisons are confounded by age and severity: Ramsay Hunt cohorts tend to be older with more severe initial palsy, which independently worsens outcomes. Studies therefore differ in how much of the poorer outlook is attributable to the syndrome itself.',
      },
      { t: 'note', text: 'This site does not quote a single "recovery rate" for either condition because published figures vary widely with definitions, follow-up length and treatment timing.' },
    ],
    related: ['what-is-ramsay-hunt-syndrome', 'diagnosis', 'other-conditions-doctors-check', 'recovery-timeline'],
  },
  {
    slug: 'early-signs',
    figure: 'ramsay-hunt-signs',
    title: 'Early symptoms and what to look for',
    summary:
      'Ear pain and blisters, sudden facial weakness, hearing changes, dizziness and taste disturbance are the classic early signs.',
    keywords: [
      'early symptoms',
      'first signs',
      'ear pain',
      'blisters',
      'facial weakness',
      'vertigo',
      'taste',
      'prodrome',
    ],
    sources: ['nhs-shingles', 'nhs-bells-palsy', 'nice-shingles', 'fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'The classic early signs are severe ear pain (sometimes with a rash or blisters in/around the ear) followed by weakness of one side of the face. Hearing changes, dizziness and taste disturbance can appear around the same time.',
      },
      {
        t: 'p',
        text: 'Symptoms usually start on one side only. Ear pain can come first, days before the rash or weakness. Because early signs overlap with ordinary ear problems and Bell’s palsy, sudden facial weakness, sudden hearing loss or severe ear pain with blisters should be assessed urgently.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The usual sequence' },
      {
        t: 'ol',
        items: [
          'A period of pain, burning or tingling on one side of the ear, face or head – sometimes with headache and generally feeling unwell.',
          'Painful blisters that appear in the ear canal, on the outer ear, or in front of the ear. They may be hidden inside the ear and only seen with an ear speculum.',
          'Weakness or paralysis of one side of the face – difficulty closing the eye, smiling evenly, or holding the mouth straight.',
          'Around the same time: hearing loss or muffled hearing, [[tinnitus]], [[vertigo]] or unsteadiness, and [[dysgeusia|taste changes]] on the affected side.',
        ],
      },
      { t: 'h3', text: 'Symptom by symptom' },
      {
        t: 'ul',
        items: [
          '**Ear pain (otalgia):** often intense, and may precede everything else by two to three days. It can persist after the rash heals.',
          '**Blisters:** small, painful, fluid-filled spots that crust over in a week or two. Rarely, they are very sparse or absent.',
          '**Facial weakness:** ranging from slight asymmetry to complete inability to move one side. Eye closure often fails first and matters most for eye safety.',
          '**Hearing changes:** muffled hearing, blocked feeling, sudden loss, or sounds distorted.',
          '**Tinnitus:** new ringing, buzzing or hissing in the affected ear.',
          '**Dizziness/vertigo:** spinning sensations, nausea, unsteadiness – sometimes severe enough to prevent standing.',
          '**Taste disturbance:** food may taste bland, metallic or strange, usually on the front of the tongue on the affected side.',
          '**Eye symptoms:** dryness, soreness, light sensitivity – from reduced blinking and reduced tear production.',
          '**Pain:** ear pain, facial pain, or later nerve-type pain in the face or ear.',
        ],
      },
      { t: 'h3', text: 'Variations in presentation' },
      {
        t: 'p',
        text: 'Not everyone follows the textbook. Some have hearing loss or vertigo with little rash; some have facial weakness that is initially mild then worsens; some develop symptoms days apart. Children and younger adults often have milder illness; older or immunocompromised people can be more severely affected. Rarely, both sides are affected, which needs urgent specialist assessment.',
      },
      { t: 'why', text: 'The order and intensity depend on exactly which branches of the nerve are most inflamed and how strong the local immune response is. There is a range of normal presentations – which is why doctors rely on examination and tests rather than a fixed symptom checklist.' },
      { t: 'everyday', text: 'In the first days, the priorities are: get medical assessment promptly, protect the eye, control pain, and rest. Everything else – rehab, hearing devices, long-term coping – comes later. Do not try to push through the acute phase.' },
      { t: 'ask', items: ['Could this be Ramsay Hunt syndrome, and what tests confirm it?', 'How soon should treatment start?', 'What are the red flags I should watch for at home?'] },
      { t: 'urgent', text: 'Call 999 or go to A&E for: face weakness with arm weakness or speech difficulty (FAST), sudden severe headache, confusion, or new weakness elsewhere. Seek urgent help (same day) for: new sudden hearing loss, severe eye pain or vision changes, blisters near the eye, or dizziness so severe you cannot stand.' },
    ],
    detail: [
      { t: 'h3', text: 'Clinical description' },
      {
        t: 'p',
        text: 'Symptoms generally begin unilaterally over hours to days. Pain in the ear (otalgia) commonly precedes vesicles by 2–3 days. Vesicles appear on the pinna, external auditory canal, or hard palate; facial palsy usually follows within days. Vestibular symptoms occur in a substantial minority of cases, and sensorineural hearing loss may be present at onset or develop later.',
      },
      {
        t: 'p',
        text: 'Incomplete forms exist: paresis rather than full paralysis, mild rash, or predominantly cochleovestibular presentations. In immunocompromised patients, dissemination and more severe or bilateral disease are described, warranting a lower threshold for urgent specialist involvement.',
      },
      { t: 'note', text: 'Distinguishing "rare but serious" from "common and harmless": ear pain with a normal-looking eardrum is common and often viral; the combination of ear pain plus facial weakness, blisters, hearing change or vertigo is not routine and should be assessed quickly.' },
    ],
    related: ['diagnosis', 'why-timely-assessment', 'facial-paralysis', 'hearing-loss', 'vertigo'],
  },
];
