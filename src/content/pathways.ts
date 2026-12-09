import type { Pathway, QuizQuestion } from './types';

const R = '2026-12-09';

const q = (id: string, question: string, options: string[], correct: number, explain: string): QuizQuestion => ({
  id,
  question,
  options,
  correct,
  explain,
});

/**
 * The twelve starting options on the homepage, each leading to a guided
 * pathway. Steps either reference existing library topics (`ref`) or carry
 * their own written content (`topic`).
 */
export const PATHWAYS: Pathway[] = [
  {
    slug: 'just-diagnosed',
    title: "I've just been diagnosed.",
    blurb: 'What the diagnosis means, what matters in the first days, and what happens next.',
    icon: 'compass',
    steps: [
      {
        slug: 'what-the-diagnosis-means',
        title: "What the diagnosis means",
        blurb: 'What Ramsay Hunt syndrome is in plain language, and what it is not.',
        ref: 'what-is-ramsay-hunt-syndrome',
      },
      {
        slug: 'your-first-days',
        title: "Your first days: what matters now",
        blurb: 'Treatment timing, eye protection, rest and the few things worth doing straight away.',
        topic: {
          slug: 'your-first-days',
          title: "Your first days: what matters now",
          summary:
            'Four priorities after diagnosis: treatment timing, eye protection, rest, and keeping your records.',
          keywords: ['first days', 'newly diagnosed', 'what to do now', 'starting out'],
          sources: ['nice-shingles', 'nhs-shingles', 'fpuk'],
          reviewed: R,
          quick: [
            {
              t: 'p',
              text: 'Four things matter in the first days: take the treatment you have been prescribed, protect your eye, rest properly, and keep every letter and test result.',
            },
            {
              t: 'p',
              text: 'You do not need to understand everything today. The detail can wait; the eye protection and treatment cannot.',
            },
          ],
          plain: [
            { t: 'h3', text: '1. Treatment' },
            {
              t: 'p',
              text: 'If you have been prescribed antivirals (and possibly steroids), start them as directed and finish the course. If you were not offered treatment and you are within the first days, it is reasonable to ask your GP or pharmacist whether treatment is appropriate for you – decisions depend on your individual situation.',
            },
            { t: 'h3', text: '2. Your eye' },
            {
              t: 'p',
              text: 'Check right now: can you close that eye fully? If not, begin lubricating drops during the day, ointment at night, and tape it closed if advised. See [[eye-care]] for the full routine. Eye protection is the single most important thing you control yourself.',
            },
            { t: 'h3', text: '3. Rest – real rest' },
            {
              t: 'p',
              text: 'Your body is fighting an infection and repairing a nerve. Sleep badly managed, pain unmanaged, and a busy house all slow you down. This is the time to lower the bar on everything that is not essential. Ask for help early – people are usually more willing than you expect.',
            },
            { t: 'h3', text: '4. Paperwork' },
            {
              t: 'p',
              text: 'Keep a folder: diagnosis letters, hearing test results, prescription details, the date symptoms started, and names of clinicians. Later – for appointments, rehabilitation referrals, insurance and benefits – this folder saves hours of chasing.',
            },
            { t: 'h3', text: '5. The people around you' },
            {
              t: 'p',
              text: 'Tell one or two people close to you what is happening. You do not owe everyone an explanation, but trying to act normal while frightened and in pain is exhausting. If you have children, honest simple words beat a cover-up – see [[explaining-to-children]].',
            },
            { t: 'everyday', text: 'A workable daily minimum: eye drops, medication, food, water, one short walk if balance allows, and something pleasant that does not require concentration. Everything else can wait.' },
            { t: 'ask', items: ['Am I within the treatment window?', 'Is my eye closing fully?', 'What are my warning signs for coming back sooner?'] },
            { t: 'urgent', text: 'Same day for: worsening facial weakness, eye pain or redness, sudden hearing change, or severe unsteadiness. 999 for: face weakness with arm weakness or speech difficulty, sudden confusion or severe headache.' },
          ],
          detail: [
            { t: 'h3', text: 'Why these four' },
            {
              t: 'p',
              text: 'Treatment timing and eye protection are the two levers with the clearest evidence and the clearest downside if missed. Rest and records do not change nerve biology directly, but they change everything downstream: energy for rehabilitation, and the quality of information available at every appointment that follows.',
            },
            { t: 'note', text: 'If you are reading this in the middle of the night because you cannot sleep – put on quiet sound for the tinnitus, set one alarm for the morning, and write tomorrow’s one question on paper. It will still be true in the morning; you do not have to solve tonight.' },
          ],
          related: ['eye-care', 'treatments-explained', 'explaining-to-children'],
        },
      },
      {
        slug: 'treatment-explained',
        title: "Treatment, explained",
        blurb: 'Antivirals, steroids, eye care and pain relief – what the evidence does and does not say.',
        ref: 'treatments-explained',
      },
      {
        slug: 'what-happens-next',
        title: "What happens next",
        blurb: 'The recovery timeline, follow-up appointments and hearing tests to expect.',
        ref: 'recovery-timeline',
      },
      {
        slug: 'questions-for-your-team',
        title: "Questions for your team",
        blurb: 'A short list worth asking at your next appointment.',
        topic: {
          slug: 'questions-for-your-team',
          title: "Questions for your team",
          summary: 'A practical question list for the first few appointments after diagnosis.',
          keywords: ['questions to ask', 'appointment', 'diagnosis questions', 'first appointment'],
          sources: ['fpuk', 'nhs-shingles'],
          reviewed: R,
          quick: [
            {
              t: 'p',
              text: 'You do not have to invent questions under pressure. Here are the ones most people wish they had asked early – take this list with you.',
            },
          ],
          plain: [
            { t: 'h3', text: 'About diagnosis and tests' },
            {
              t: 'ask',
              items: [
                'Can you confirm what my diagnosis is written as in my notes?',
                'Do I need a hearing test now, and when should it be repeated?',
                'Is there any sign my symptoms could be something else?',
              ],
            },
            { t: 'h3', text: 'About treatment' },
            {
              t: 'ask',
              items: [
                'What treatment do you recommend, and is it still worth starting now?',
                'What improvement should I expect, and by when?',
                'What should make me call back sooner rather than later?',
              ],
            },
            { t: 'h3', text: 'About your eye and face' },
            {
              t: 'ask',
              items: [
                'Is my eye closing fully – should I be taping it at night?',
                'When should facial rehabilitation start, and who arranges it?',
              ],
            },
            { t: 'h3', text: 'About support' },
            {
              t: 'ask',
              items: [
                'Will I be referred to ENT, audiology or a facial palsy service?',
                'Is there anything I should be doing about work or driving right now?',
                'Who do I contact between appointments if something changes?',
              ],
            },
            { t: 'everyday', text: 'Write your top three questions at the top of a page. Appointments fly; three written questions guarantee you get the essentials covered. Our appointment preparation tool can build this list for you.' },
          ],
          detail: [
            { t: 'note', text: 'Tip: ask for a copy of your clinic letters. They are your records too, and they contain the wording that later appears in benefit and insurance forms.' },
          ],
          related: ['diagnosis', 'treatments-explained', 'eye-care'],
        },
      },
    ],
    quiz: [
      q(
        'jd-1',
        'What is the most urgent self-care priority in the first days?',
        ['Waiting to see if the face improves on its own', 'Protecting the eye if it does not close fully', 'Starting intense facial exercises', 'Avoiding all light and sound'],
        1,
        'Eye protection comes first. If the eye cannot close, the cornea can dry out and become damaged – drops by day, ointment and taping at night. Everything else in the first week is important, but nothing is as time-critical as protecting the eye.'
      ),
      q(
        'jd-2',
        'Why does the date your symptoms started matter?',
        ['It decides whether you are ill', 'Treatment for shingles-related conditions works best when started early, ideally within days', 'It is only needed for insurance', 'Doctors use it to predict recovery exactly'],
        1,
        'Antiviral treatment for shingles is most effective when started early – ideally within 72 hours of the rash appearing. The date also helps your team make sense of your records. No one can predict recovery exactly from it.'
      ),
      q(
        'jd-3',
        'Which of these should bring you back sooner than your next routine appointment?',
        ['A slow, steady improvement in facial movement', 'Eye pain, redness or blurred vision', 'Mild tiredness after a busy day', 'Food tasting slightly different'],
        1,
        'Eye symptoms need same-day attention because the cornea can deteriorate quickly. The other options are common and not emergencies – though any new or worsening symptom is worth mentioning at your next contact.'
      ),
    ],
  },
  {
    slug: 'understand-what-happened',
    title: "I want to understand what happened to me.",
    blurb: 'The virus, the nerve, the ear – how it all fits together, without the jargon.',
    icon: 'book',
    steps: [
      { slug: 'the-virus', title: "The virus behind it", blurb: 'Chickenpox, shingles and reactivation.', ref: 'how-the-virus-reactivates' },
      { slug: 'the-facial-nerve', title: "The facial nerve", blurb: 'What the nerve does and why the ear gets involved.', ref: 'the-facial-nerve' },
      { slug: 'hearing-and-balance', title: "Hearing and balance", blurb: 'Why neighbouring structures are affected too.', ref: 'hearing-and-balance' },
      { slug: 'not-bells-palsy', title: "Why it is not Bell’s palsy", blurb: 'The differences that matter.', ref: 'rhs-vs-bells-palsy' },
      { slug: 'how-it-was-diagnosed', title: "How it was diagnosed", blurb: 'Examinations, tests and the conditions doctors rule out.', ref: 'diagnosis' },
    ],
    quiz: [
      q(
        'uw-1',
        'What causes Ramsay Hunt syndrome?',
        ['A new infection you caught recently', 'The chickenpox virus reactivating near the facial nerve', 'A problem with the eardrum', 'Stress alone, with no virus involved'],
        1,
        'The varicella-zoster virus – the same one that caused chickenpox – reactivates in nerve tissue near the ear. Stress may play a role in lowering immune defences, but the virus is the cause.'
      ),
      q(
        'uw-2',
        'Why can it affect hearing, balance and taste as well as facial movement?',
        ['It is three separate diseases', 'The affected nerve and structures sit millimetres apart in the ear', 'Because facial problems always damage the brain', 'It does not – those symptoms are unrelated'],
        1,
        'The facial nerve travels through a narrow bony tunnel next to the hearing and balance nerves, and taste fibres run along it. Inflammation in that tight space can affect all of them at once.'
      ),
      q(
        'uw-3',
        'How is Ramsay Hunt syndrome different from Bell’s palsy?',
        ['It always affects both sides', 'It is caused by a virus and usually involves ear pain or blisters', 'It only affects children', 'There is no difference at all'],
        1,
        'Both weaken one side of the face, but Ramsay Hunt is caused by varicella-zoster reactivation and typically brings severe ear pain and blisters. That distinction matters for treatment and for hearing and balance monitoring.'
      ),
    ],
  },
  {
    slug: 'hearing-loss-deafness',
    title: "I'm struggling with hearing loss or deafness.",
    blurb: 'Understanding your hearing test, what devices can and cannot do, and how to cope in conversation.',
    icon: 'ear',
    steps: [
      { slug: 'hearing-loss', title: "Hearing loss explained", blurb: 'What it means and how it relates to Ramsay Hunt.', ref: 'hearing-loss' },
      { slug: 'one-deaf-ear', title: "Living with one deaf ear", blurb: 'Why single-sided deafness is harder than it sounds.', ref: 'single-sided-deafness' },
      { slug: 'hearing-rehab', title: "Tests, aids and rehabilitation", blurb: 'Audiology, hearing aids, CROS and their honest limits.', ref: 'hearing-treatment-rehab' },
      { slug: 'in-noise', title: "Hearing in background noise", blurb: 'Practical strategies for the hardest situations.', ref: 'background-noise' },
      { slug: 'locating-sounds', title: "Finding where sounds come from", blurb: 'Why direction gets tricky, and how to compensate.', ref: 'locating-sounds' },
    ],
    quiz: [
      q(
        'hl-1',
        'Why is hearing loss on one side harder than it sounds?',
        ['It is not really hard at all', 'The brain loses the two-ear comparison used to filter noise and locate sound', 'It always means total deafness in both ears', 'It only affects people who ignore it'],
        1,
        'Two ears let the brain compare timing and volume. Without that comparison, speech in noise and finding where sounds come from both become much harder – even though the other ear hears fine on its own.'
      ),
      q(
        'hl-2',
        'What can a CROS hearing system realistically do?',
        ['Restore normal two-eared hearing', 'Send sound from the deaf side to the hearing ear, which helps mainly in quieter situations', 'Cure single-sided deafness', 'Replace the need for any communication strategies'],
        1,
        'CROS systems route sound from the poor side to the better ear. That helps with one-to-one talk and quiet settings; it does not restore true binaural hearing, so background noise remains challenging.'
      ),
      q(
        'hl-3',
        'When should a sudden drop in hearing be assessed?',
        ['Within days – it is time-sensitive', 'Only if it lasts a year', 'It never needs assessment', 'Only if it happens in both ears'],
        0,
        'Sudden hearing loss needs assessment within days because treatment decisions are time-sensitive. Contact your GP, ENT service or NHS 111 promptly rather than waiting.'
      ),
    ],
  },
  {
    slug: 'constant-tinnitus',
    title: "I have constant tinnitus.",
    blurb: 'Why the sound is there, why it gets louder when you focus on it, and what actually helps.',
    icon: 'sound',
    steps: [
      { slug: 'what-tinnitus-is', title: "What tinnitus is", blurb: 'The sound with no source – and why it starts.', ref: 'tinnitus' },
      { slug: 'sleeping-with-tinnitus', title: "Sleeping with tinnitus", blurb: 'Night-time strategies that actually work.', ref: 'sleep-with-tinnitus' },
      { slug: 'tinnitus-and-mood', title: "Tinnitus and mood", blurb: 'When the sound starts to wear you down.', ref: 'anxiety' },
      { slug: 'sound-sensitivity', title: "When sounds are too loud", blurb: 'Hyperacusis: why ordinary noise hurts.', ref: 'hyperacusis' },
      { slug: 'living-with-tinnitus', title: "The long-term picture", blurb: 'Habituation, sound enrichment and support.', ref: 'managing-constant-tinnitus' },
    ],
    quiz: [
      q(
        'ti-1',
        'Where does the sound of tinnitus come from?',
        ['A noise in the room you cannot identify', 'The auditory system itself, often after hearing is reduced', 'Your imagination', 'Only from earwax'],
        1,
        'Tinnitus is generated inside the auditory system. After hearing is damaged, the brain can increase its own gain – which is why the “volume” of tinnitus often rises with stress or silence.'
      ),
      q(
        'ti-2',
        'What usually makes tinnitus feel worse?',
        ['Quiet rooms and focusing on it', 'Engaging activity and gentle background sound', 'Consistent sleep', 'Talking to someone about it'],
        0,
        'Silence and attention turn up the perceived volume. Gentle background sound and absorbing activity both help the brain reweight the signal – that is the basis of sound enrichment.'
      ),
      q(
        'ti-3',
        'Is there a guaranteed cure for tinnitus?',
        ['Yes, several', 'No – but many treatments reduce its impact on sleep, mood and concentration', 'Yes, only if you buy the right supplement', 'No, so nothing can be done'],
        1,
        'No treatment reliably eliminates tinnitus for everyone. What has good evidence: hearing aids where hearing loss exists, sound therapy, CBT-informed support, and treating sleep and mood. Impact can fall a long way even when the sound remains.'
      ),
    ],
  },
  {
    slug: 'facial-paralysis-nerve-damage',
    title: "I have facial paralysis or nerve damage.",
    blurb: 'Protecting the eye, understanding recovery and synkinesis, and rehabilitating the face.',
    icon: 'face',
    steps: [
      { slug: 'facial-paralysis', title: "Facial paralysis", blurb: 'What it means and how it affects daily life.', ref: 'facial-paralysis' },
      { slug: 'protecting-the-eye', title: "Protecting your eye", blurb: 'The routine that prevents serious problems.', ref: 'eye-care' },
      { slug: 'facial-rehab', title: "Facial rehabilitation", blurb: 'Exercises, timing and specialist physiotherapy.', ref: 'facial-rehabilitation' },
      { slug: 'synkinesis-guide', title: "Synkinesis explained", blurb: 'When movements become linked – and what helps.', ref: 'synkinesis' },
      { slug: 'long-term-nerve-damage', title: "When damage is long-term", blurb: 'Managing life after the recovery window.', ref: 'facial-nerve-damage' },
    ],
    quiz: [
      q(
        'fp-1',
        'What is the first priority when facial movement is reduced?',
        ['Intensive exercises', 'Eye protection', 'Cosmetic camouflage', 'Avoiding all mirrors'],
        1,
        'Eye protection comes before everything else: lubrication by day, ointment and taping at night. Exercises matter, but not at the cost of a damaged cornea.'
      ),
      q(
        'fp-2',
        'What is synkinesis?',
        ['A second infection', 'Nerve regrowth that links movements, like the eye closing when you smile', 'A type of skin rash', 'Permanent paralysis'],
        1,
        'As nerve fibres regrow, some reach the wrong muscles – so one intended movement triggers another. It is a sign of healing, it is common, and specialist physiotherapy plus sometimes injections can manage it.'
      ),
      q(
        'fp-3',
        'When is facial exercise most likely to help?',
        ['It must never be done', 'At the right stage, ideally guided by a facial physiotherapist', 'As hard as possible from day one', 'Only after a year with no guidance'],
        1,
        'Timing and quality matter more than intensity. Aggressive or poorly targeted exercise can reinforce wrong patterns. A facial physiotherapist sets the right stage and exercises for you.'
      ),
    ],
  },
  {
    slug: 'dizziness-balance',
    title: "I experience dizziness or balance problems.",
    blurb: 'Understanding vertigo, staying safe, and retraining the balance system.',
    icon: 'balance',
    steps: [
      { slug: 'vertigo-explained', title: "Vertigo explained", blurb: 'The spinning sensation and its causes.', ref: 'vertigo' },
      { slug: 'dizziness-types', title: "Types of dizziness", blurb: 'Why “dizzy” can mean several different things.', ref: 'dizziness' },
      { slug: 'balance-unsteady', title: "Feeling unsteady", blurb: 'Why balance suffers and how it recovers.', ref: 'balance-difficulties' },
      { slug: 'exercises-balance', title: "Retraining your balance", blurb: 'Vestibular exercises and everyday safety.', ref: 'vestibular-rehabilitation-exercises' },
      { slug: 'fall-prevention', title: "Preventing falls", blurb: 'Home changes and honest risk assessment.', ref: 'balance-fall-prevention' },
    ],
    quiz: [
      q(
        'db-1',
        'What is the difference between vertigo and light-headedness?',
        ['They are identical', 'Vertigo is a false sensation of spinning or movement; light-headedness feels like fainting', 'Light-headedness is more serious', 'Vertigo only occurs at night'],
        1,
        'Vertigo is the specific spinning or rolling sensation from balance-signal mismatch. Light-headedness is the faint, floaty feeling often related to blood pressure or breathing. Describing which one you have helps your doctor find the cause.'
      ),
      q(
        'db-2',
        'What helps the balance system recover?',
        ['Complete bed rest until it stops', 'Gradual movement and vestibular exercises that retrain the brain', 'Avoiding turning your head ever again', 'Waiting without any follow-up'],
        1,
        'The brain needs practice using the balance information it has. Structured vestibular exercises and gradual return to normal movement speed up compensation; prolonged rest delays it.'
      ),
      q(
        'db-3',
        'When does dizziness become an emergency?',
        ['It never does', 'When it comes with weakness, speech or vision changes, or you cannot stand', 'Only when it lasts more than a year', 'Only when it happens indoors'],
        1,
        'Dizziness or vertigo with weakness, slurred speech, double vision, severe headache or inability to stand can signal a stroke or other serious cause – call 999. New severe vertigo with hearing loss or facial weakness needs same-day assessment.'
      ),
    ],
  },
  {
    slug: 'fatigue-concentration',
    title: "I'm struggling with fatigue and concentration.",
    blurb: 'Why energy vanishes, how to pace yourself, and structures that protect your focus.',
    icon: 'brain',
    steps: [
      { slug: 'fatigue', title: "Fatigue and stamina", blurb: 'Why rest does not fix post-viral exhaustion.', ref: 'fatigue-and-stamina' },
      { slug: 'pacing', title: "Pacing yourself", blurb: 'Avoiding the boom-and-bust cycle.', ref: 'activity-pacing' },
      { slug: 'concentration', title: "Concentration and focus", blurb: 'Why attention fails – and how to shore it up.', ref: 'concentration-problems' },
      { slug: 'sleep-recovery', title: "Sleep and recovery", blurb: 'Protecting the foundation of everything else.', ref: 'sleep-disruption' },
      { slug: 'cognitive-at-work', title: "Thinking at work", blurb: 'Practical adjustments while you recover.', ref: 'concentration-at-work' },
    ],
    quiz: [
      q(
        'fc-1',
        'What is the main risk of pushing through extreme fatigue?',
        ['Nothing – more effort is always better', 'The boom-and-bust cycle: overdoing it then crashing for days', 'Improved fitness', 'Better sleep'],
        1,
        'Overdoing it on good days reliably produces crashes that set you back further. Pacing means planning rest before you start, not stopping only when you collapse.'
      ),
      q(
        'fc-2',
        'Why does concentration suffer so much after this illness?',
        ['It means your intelligence has dropped', 'Attention is consumed by fatigue, sleep loss, listening effort and worry', 'You are simply not trying hard enough', 'It only happens to older people'],
        1,
        'Concentration is a limited resource. When hearing, symptom-monitoring, pain and poor sleep eat into it, less remains for the task in front of you. It is load, not intelligence – and it usually improves as the drivers are treated.'
      ),
      q(
        'fc-3',
        'Which strategy is most likely to help at work?',
        ['Working longer hours to catch up', 'Written lists, single-tasking and agreed adjustments', 'Hiding all symptoms and hoping', 'Multitasking to save time'],
        1,
        'External structures – lists, alarms, quiet time, agreed adjustments – do the work your attention cannot. Many people find a temporary adjustment (quiet space, written instructions) is enough to keep working safely.'
      ),
    ],
  },
  {
    slug: 'long-term-symptoms',
    title: "I'm experiencing long-term symptoms.",
    blurb: 'Why some problems persist, what is known about long-term recovery, and what helps now.',
    icon: 'clock',
    steps: [
      { slug: 'why-persist', title: "Why symptoms persist", blurb: 'The mechanisms behind ongoing problems.', ref: 'why-symptoms-persist' },
      { slug: 'plateau', title: "Recovery and plateaus", blurb: 'What timelines really look like.', ref: 'recovery-timeline' },
      { slug: 'factors', title: "What influences recovery", blurb: 'The factors research identifies – and what it cannot predict.', ref: 'factors-influencing-recovery' },
      { slug: 'known-unknowns', title: "What is known and not known", blurb: 'An honest view of long-term evidence.', ref: 'what-we-know-and-dont-know' },
      { slug: 'life-long-term', title: "Living well long-term", blurb: 'Shifting from recovery to management.', ref: 'maintaining-independence' },
    ],
    quiz: [
      q(
        'lt-1',
        'What is the most useful shift in thinking once the acute phase is over?',
        ['“I should have recovered by now”', '“My body is done healing – now I need the right support”', '“Nothing more can be done”', '“Every new symptom must be the syndrome”'],
        1,
        'Moving from recovery mode to management mode opens practical options: devices, physiotherapy, pain treatment, workplace adjustments, benefits advice. “Nothing can be done” is not accurate – the tools simply change.'
      ),
      q(
        'lt-2',
        'Can a website or test predict your individual long-term outcome?',
        ['Yes, with modern tools', 'No – research describes group tendencies, not individual futures', 'Yes, if you pay enough', 'Only your consultant can, with certainty'],
        1,
        'Studies report averages across groups, and published figures vary widely. No test or website can determine what will happen to you – and anyone claiming otherwise is overstepping the evidence.'
      ),
      q(
        'lt-3',
        'A new symptom appears two years later. What is the sensible approach?',
        ['Assume it is part of the syndrome and ignore it', 'Assess it as a new symptom – see your GP', 'Wait five years before mentioning it', 'Search online until it matches something'],
        1,
        'New or changing symptoms deserve their own assessment. Some will be related; some will not. Either way, checking is how the right thing gets found.'
      ),
    ],
  },
  {
    slug: 'explaining-to-my-doctor',
    title: "I want help explaining my condition to my doctor.",
    blurb: 'Turn scattered notes into a clear appointment: priorities, questions and evidence.',
    icon: 'clipboard',
    steps: [
      {
        slug: 'getting-clear',
        title: "Getting clear about your symptoms",
        blurb: 'What to record so nothing important gets lost.',
        topic: {
          slug: 'getting-clear',
          title: "Getting clear about your symptoms",
          summary: 'A simple way to organise what you experience before an appointment.',
          keywords: ['recording symptoms', 'symptom diary', 'appointment preparation', 'notes'],
          sources: ['fpuk'],
          reviewed: R,
          quick: [
            {
              t: 'p',
              text: 'Before an appointment, write down: your top three problems, when they started, how often they happen, what makes them better or worse, and how they affect your day.',
            },
            {
              t: 'p',
              text: 'That five-line structure is enough. Our symptom tracker and report generator do this for you if you would rather not start from a blank page.',
            },
          ],
          plain: [
            { t: 'h3', text: 'The five-line structure' },
            {
              t: 'ol',
              items: [
                '**What:** “Constant ringing in my right ear; left side of face does not move properly.”',
                '**When it started:** “Ear pain started 3 March; face weakness 5 March; hearing test 12 March.”',
                '**Pattern:** “Tinnitus is worst at night. Fatigue crashes every third day.”',
                '**Triggers and relief:** “Busy rooms make everything worse. Short walks help.”',
                '**Impact:** “I stopped going to my weekly choir; I cannot follow group conversations.”',
              ],
            },
            { t: 'h3', text: 'What to bring' },
            {
              t: 'ul',
              items: [
                'A one-page summary (the appointment assistant can generate this).',
                'Your letter folder: diagnosis, hearing results, clinic letters.',
                'A list of medicines and doses, including anything bought over the counter.',
                'Your top three questions, written down.',
                'Someone you trust if you want support in the room.',
              ],
            },
            { t: 'everyday', text: 'Appointments are short and adrenaline makes you forget. The person who writes things down gets better care – not because doctors prefer paper, but because shared facts beat remembered impressions.' },
            { t: 'ask', items: ['Can we go through my list top to bottom?', 'Could you write in my notes what we agreed?', 'What happens if this does not improve by the next review?'] },
          ],
          detail: [
            { t: 'note', text: 'If you struggle to speak clearly because of facial weakness or hearing loss, say so at the start: “My hearing is better on my left side – please face me.” That single sentence changes the whole appointment.' },
          ],
          related: ['diagnosis', 'fatigue-and-stamina'],
        },
      },
      {
        slug: 'questions-and-priorities',
        title: "Questions and priorities",
        blurb: 'How to decide what matters most when time is short.',
        topic: {
          slug: 'questions-and-priorities',
          title: "Questions and priorities",
          summary: 'Choose the three things you most need from the appointment.',
          keywords: ['priorities', 'questions for doctor', 'appointment', 'advocacy'],
          sources: ['citizens-advice-pip'],
          reviewed: R,
          quick: [
            {
              t: 'p',
              text: 'Decide in advance: what do you want to leave with? A referral, a treatment decision, a fit note, an answer about driving – name it before you walk in.',
            },
          ],
          plain: [
            { t: 'h3', text: 'Pick three outcomes' },
            {
              t: 'p',
              text: 'Example set: (1) hearing test referral and repeat date; (2) eye review because closure is still incomplete; (3) fit note for two more weeks. Write them at the top of your page and return to them if the conversation wanders.',
            },
            { t: 'h3', text: 'Questions that unlock detail' },
            {
              t: 'ul',
              items: [
                '“What are we watching for, and when do we reassess?”',
                '“What would make you refer me to a specialist?”',
                '“Is there anything I am doing that could be making this worse?”',
                '“What does a good outcome look like for me realistically?”',
              ],
            },
            { t: 'h3', text: 'If you disagree or feel unheard' },
            {
              t: 'p',
              text: '“Can you help me understand why we are not doing X?” is collaborative and harder to deflect than confrontation. If an appointment goes badly, you can request another with a different clinician – that is a legitimate step, not a complaint.',
            },
            { t: 'everyday', text: 'Practise your first sentence out loud in the car or hallway: the first thirty seconds set the agenda. A clear opening (“I have three things I need to cover today”) keeps you in control of the clock.' },
          ],
          detail: [
            { t: 'note', text: 'For benefit or workplace meetings, the same structure applies with a different emphasis: function over diagnosis. See our UK benefits section for how to describe real-world effects.' },
          ],
          related: ['benefits-overview', 'appointment-preparation'],
        },
      },
      {
        slug: 'using-your-records',
        title: "Using your records",
        blurb: 'How the tracker, reports and appointment tools fit together.',
        topic: {
          slug: 'using-your-records',
          title: "Using your records",
          summary: 'Turn weeks of tracker entries into a one-page appointment summary.',
          keywords: ['reports', 'tracker', 'export', 'records', 'appointment summary'],
          sources: [],
          reviewed: R,
          quick: [
            {
              t: 'p',
              text: 'The tracker records daily symptoms on this device. The report generator turns your answers into documents you can print. The appointment assistant builds a checklist and summary.',
            },
            {
              t: 'p',
              text: 'Everything stays in your browser – nothing is uploaded. Bring printed copies or show the screen at your appointment.',
            },
          ],
          plain: [
            { t: 'h3', text: 'A suggested workflow' },
            {
              t: 'ol',
              items: [
                'Record symptoms in the tracker for one to two weeks before the appointment.',
                'Generate a GP appointment summary from the report generator and edit the wording until it sounds like you.',
                'Use the appointment assistant to pick symptoms, questions and records to bring.',
                'Print or copy the result; keep one copy for yourself.',
              ],
            },
            { t: 'h3', text: 'Privacy in one paragraph' },
            {
              t: 'p',
              text: 'Your entries are stored in your browser on this device only. There is no account, no server copy and no analytics on your health data. You can export everything as a file and delete it all at any time from the privacy page or your dashboard.',
            },
            { t: 'everyday', text: 'If you share a device, remember that local storage is per-browser. Private browsing leaves nothing behind; a shared family computer stores data until you clear it.' },
          ],
          detail: [
            { t: 'note', text: 'Feature note: report generation uses only what you type. It never invents symptoms, dates or medical history – and you can edit the document before printing.' },
          ],
          related: ['symptom-tracker', 'report-generator', 'appointment-preparation', 'privacy'],
        },
      },
    ],
    quiz: [
      q(
        'ed-1',
        'What is the best way to describe a symptom to a doctor?',
        ['“It is fine, I suppose”', '“Constant ringing in my right ear, worst at night, affects my sleep and meetings”', '“Everything is terrible”', 'Let the doctor guess from your face'],
        1,
        'Specific, concrete description with pattern and impact gives clinicians what they need. Vague or minimising language leads to vague plans.'
      ),
      q(
        'ed-2',
        'Why write your questions down before the appointment?',
        ['Doctors only read writing', 'Adrenaline makes you forget; written questions guarantee the essentials get covered', 'It is a legal requirement', 'It makes the appointment longer'],
        1,
        'Appointments are short and nerves interfere with recall. Three written questions at the top of a page mean you leave having asked them.'
      ),
      q(
        'ed-3',
        'Where does your symptom tracker data live?',
        ['On a company server', 'In your browser on this device only', 'In your medical records automatically', 'Shared with advertisers'],
        1,
        'Tracker entries are stored locally in your browser. Nothing is transmitted to us or to third parties, and you can export or delete it whenever you choose.'
      ),
    ],
  },
  {
    slug: 'benefits-and-support',
    title: "I need help understanding benefits and disability support.",
    blurb: 'PIP and its Scottish alternative, Universal Credit, assessments, fit notes and workplace rights.',
    icon: 'document',
    steps: [
      { slug: 'benefits-overview', title: "How the system fits together", blurb: 'Diagnosis versus functional assessment, and where to start.', ref: 'benefits-overview' },
      { slug: 'pip', title: "PIP and Adult Disability Payment", blurb: 'Daily living and mobility, and how decisions are made.', ref: 'pip' },
      { slug: 'universal-credit', title: "Universal Credit and health", blurb: 'Fit notes, work capability assessments, LCW and LCWRA.', ref: 'universal-credit-health' },
      { slug: 'describing-your-day', title: "Describing a real day", blurb: 'From “I have tinnitus” to what it actually does to you.', ref: 'describing-function' },
      { slug: 'workplace-rights', title: "At work: your rights", blurb: 'Reasonable adjustments, the Equality Act and Access to Work.', ref: 'workplace-rights' },
    ],
    quiz: [
      q(
        'bs-1',
        'Do you need a diagnosis to get PIP?',
        ['Yes – the diagnosis is what is assessed', 'No – what matters is how your condition affects your everyday tasks and mobility', 'Only diagnoses from hospital count', 'Diagnosis guarantees an award'],
        1,
        'PIP is assessed on functional impact – how you manage daily tasks and getting around, safely, in reasonable time, and how often. A diagnosis alone neither qualifies you nor excludes you.'
      ),
      q(
        'bs-2',
        'What is the difference between LCW and LCWRA?',
        ['Nothing', 'LCW means you are not expected to look for work; LCWRA is the higher level, also exempting you from work-related activity', 'LCW is for employment only', 'LCWRA is a medical diagnosis'],
        1,
        'Both are decisions from the work capability assessment. LCWRA is the more severe category, with greater protection from work-related requirements and access to the higher health element of Universal Credit.'
      ),
      q(
        'bs-3',
        'Which statement describes functional impact well?',
        ['“I have tinnitus.”', '“Constant tinnitus affects my concentration, sleep and ability to follow conversations at work.”', '“My doctor knows about it.”', '“It is on my sick note.”'],
        1,
        'Assessors and tribunals work from real-world effects: what you can do, how long it takes, what goes wrong and how often. A diagnosis label alone tells them very little about your day.'
      ),
    ],
  },
  {
    slug: 'family-or-carer',
    title: "I'm a family member or carer.",
    blurb: 'What is happening to your person, how to help without taking over, and how to explain it to children.',
    icon: 'heart',
    steps: [
      { slug: 'what-it-is', title: "What the condition is", blurb: 'A short, clear explanation you can share.', ref: 'family-overview' },
      { slug: 'invisible-symptoms', title: "Why you cannot see the struggle", blurb: 'Tinnitus, fatigue, hearing and hidden symptoms.', ref: 'invisible-symptoms' },
      { slug: 'communicating', title: "Communicating well together", blurb: 'Practical changes that reduce frustration for everyone.', ref: 'family-communication' },
      { slug: 'supporting-independence', title: "Supporting without taking over", blurb: 'How to help in ways that keep confidence intact.', ref: 'supporting-independence' },
      { slug: 'children', title: "Explaining it to children", blurb: 'A reassuring, honest script for different ages.', ref: 'explaining-to-children' },
    ],
    quiz: [
      q(
        'fc2-1',
        'Someone with Ramsay Hunt syndrome looks well but says they are exhausted. What is likely?',
        ['They are exaggerating', 'Invisible symptoms – tinnitus, hearing effort, nerve pain and sleep loss – genuinely drain energy', 'They need more sleep than everyone else permanently', 'It is only a mood issue'],
        1,
        'Fatigue after this illness has real drivers that cannot be seen: a brain working harder to hear, constant internal sound, disrupted sleep, pain and the effort of holding a conversation. Looking well does not mean being well.'
      ),
      q(
        'fc2-2',
        'What is the most helpful thing to say to someone struggling to follow a group conversation?',
        ['“You should just concentrate harder”', '“Shall we move somewhere quieter?” – then actually move', '“Everyone misses things”', 'Nothing – it will embarrass them'],
        1,
        'Concrete, low-fault action beats reassurance. Moving to a quieter spot, facing them, and reducing background noise solves the actual problem without making it a character issue.'
      ),
      q(
        'fc2-3',
        'How should you talk to a child about the condition?',
        ['Hide everything from them', 'Simple, honest, reassuring words matched to their age', 'Give them all the medical detail at once', 'Let them overhear adults worrying'],
        1,
        'Children cope better with accurate, simple explanations than with secrecy or overwhelming detail. Name the symptoms plainly, reassure them about what will happen, and invite questions.'
      ),
    ],
  },
  {
    slug: 'just-want-to-learn',
    title: "I just want to learn more.",
    blurb: 'Browse the medical library, glossary and sources at your own pace.',
    icon: 'search',
    steps: [
      { slug: 'overview', title: "Start with the basics", blurb: 'What Ramsay Hunt syndrome is.', ref: 'what-is-ramsay-hunt-syndrome' },
      { slug: 'signs', title: "Early signs and diagnosis", blurb: 'How it shows up and how it is confirmed.', ref: 'early-signs' },
      { slug: 'treatment', title: "Treatment and evidence", blurb: 'What works, what might, and what is unknown.', ref: 'treatments-explained' },
      { slug: 'symptoms-lib', title: "Explore the symptom library", blurb: 'Twenty-four symptoms in depth.', ref: 'symptoms-index' },
      { slug: 'glossary-and-sources', title: "Glossary and sources", blurb: 'Every term and every reference behind this site.', ref: 'sources-list' },
    ],
    quiz: [
      q(
        'jl-1',
        'Where should you check whether a health claim on this site is supported?',
        ['The sources page and the links on each topic', 'The comments section', 'Social media', 'It is always automatically true'],
        0,
        'Every medical topic lists its sources and a review date. The sources page collects them all, with links to NHS, NICE, GOV.UK, charities and research.'
      ),
      q(
        'jl-2',
        'What does “reviewed 9 December 2026” mean on a page?',
        ['The page was written in 2026 and will never change', 'The content was checked against its listed sources on that date', 'It is a medical guarantee', 'The author’s birthday'],
        1,
        'It is a transparency marker: the information was verified against its sources on that date. Medicine moves, so pages with older review dates deserve extra caution.'
      ),
      q(
        'jl-3',
        'How is this site’s medical information meant to be used?',
        ['As a replacement for your doctor', 'As education to help you understand and prepare – decisions stay with you and your clinicians', 'As a diagnosis tool', 'As a prescription service'],
        1,
        'This is an educational patient-support resource. It cannot examine you, and treatment decisions must be made with qualified professionals who know your history.'
      ),
    ],
  },
];

export const PATHWAY_MAP: Record<string, Pathway> = Object.fromEntries(
  PATHWAYS.map((p) => [p.slug, p])
);
