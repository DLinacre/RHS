import type { Topic } from './types';

const R = '2026-12-09';

/**
 * UK benefits and disability support.
 * Sourced from GOV.UK, MyGov.scot, nidirect and Citizens Advice, reviewed 2026-12-09.
 * Amounts and rules change – every topic links to the current official page.
 */
export const BENEFITS: Topic[] = [
  {
    slug: 'benefits-overview',
    title: 'UK benefits and disability support: how it fits together',
    summary:
      'Diagnosis is not the test – function is. An overview of the main support routes and where rules differ across the UK.',
    keywords: [
      'benefits',
      'disability support',
      'pip overview',
      'help with money',
      'uk benefits explained',
      'disabled benefits',
    ],
    sources: ['govuk-pip', 'govuk-uc', 'mygov-adp', 'nidirect-pip', 'citizens-advice-pip'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'In the UK, disability-related support is mostly decided by how your condition affects your daily life – not by the diagnosis on your sick note.',
      },
      {
        t: 'p',
        text: 'The main routes: PIP (or Adult Disability Payment in Scotland) for extra daily costs, Universal Credit with a health element when you cannot work, fit notes for your employer and doctors, and workplace protections under the Equality Act 2010.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The central idea: function over diagnosis' },
      {
        t: 'p',
        text: 'Two people with identical hearing test results can have very different claims, because one still works in a quiet office and the other cannot follow a group conversation in an open plan. Assessors, managers and tribunals are all looking for the same thing: a realistic picture of your day.',
      },
      { t: 'why', text: 'This is why “I have Ramsay Hunt syndrome” on its own does little, and “constant tinnitus means I lose track of instructions and need them written down” does a lot. The second describes effects a decision-maker can weigh.' },
      { t: 'h3', text: 'Main routes of support' },
      {
        t: 'ul',
        items: [
          '**PIP (Personal Independence Payment):** extra money for daily living and mobility difficulties. Not means-tested – you can work and still receive it. [[pip]].',
          '**Adult Disability Payment (Scotland):** replaces PIP for people living in Scotland – similar purpose, different rules and administration.',
          '**Universal Credit with a health condition:** help with living costs when your health affects your ability to work; a work capability assessment decides whether you are treated as having limited capability for work. [[universal-credit-health]].',
          '**Fit notes:** written evidence from your GP or specialist for your employer and for benefit claims.',
          '**Statutory Sick Pay and employer support:** while you are off work.',
          "**Access to Work:** a grant towards practical support so you can keep working.",
          '**Equality Act 2010:** legal protection against discrimination and a right to reasonable adjustments at work. [[workplace-rights]].',
          "**Carer's Allowance:** if someone cares for you intensively and they meet the criteria.",
          '**Council social care:** free assessment of your needs, possible equipment or support.',
        ],
      },
      { t: 'h3', text: 'Where the UK differs' },
      {
        t: 'ul',
        items: [
          '**England and Wales:** PIP applies. Welsh claimants use the same PIP system (information also available in Welsh on GOV.UK).',
          '**Scotland:** new claims for the disability payment go to Adult Disability Payment via Social Security Scotland instead of PIP. If you move between Scotland and England/Wales, you must tell both administrations and claim in the new country – PIP stops 13 weeks after moving to Scotland if you do not claim ADP.',
          '**Northern Ireland:** PIP has its own separate administration and process through nidirect and the NI Social Security Agency, even though the benefit itself is similar.',
          '**Universal Credit** operates UK-wide, but some related rules (for example certain elements of support and devolved benefits) differ between nations.',
        ],
      },
      { t: 'h3', text: 'How to start' },
      {
        t: 'ol',
        items: [
          'Read the official page for the benefit you are considering (links on every topic here).',
          'Get independent advice: Citizens Advice, or specialist disability advisers – free advice beats paid claims-handling services for most people.',
          'Gather evidence: symptom records, function descriptions, letters and test results.',
          'Use our report generator and appointment tools to build your descriptions – then check them against the official descriptors.',
        ],
      },
      { t: 'everyday', text: 'Start collecting now even if you are not claiming soon: a fortnight of tracker entries and a couple of concrete examples (“I had to leave the shop because I could not hear the till”) are the raw material every process will ask for.' },
      { t: 'ask', items: ['Which benefit fits my situation – can an adviser check with me?', 'What evidence should I gather before applying?', 'Are the rules different where I live?'] },
    ],
    detail: [
      { t: 'h3', text: 'Practical notes' },
      {
        t: 'p',
        text: 'Waiting times, assessment providers and descriptors change periodically; always confirm current rules on GOV.UK (or mygov.scot / nidirect in the relevant nation) before submitting. Paid claims-management companies exist but independent advice is free and usually sufficient. Decisions can be challenged: mandatory reconsideration first, then tribunal – where many overturned decisions occur, so an inaccurate first decision is not necessarily the end.',
      },
      { t: 'note', text: 'Honesty rules apply throughout this section: describe your worst realistic days and the help you actually need. Exaggeration is detectable, harmful to your credibility, and wrong. Understatement is equally damaging to you – if you minimise, decision-makers must take you at your word.' },
    ],
    related: ['pip', 'universal-credit-health', 'describing-function', 'workplace-rights'],
  },
  {
    slug: 'pip',
    title: 'Personal Independence Payment (PIP)',
    summary:
      'Daily living and mobility support decided on how your condition affects you – plus Scotland’s Adult Disability Payment.',
    keywords: ['pip', 'personal independence payment', 'daily living', 'mobility part', 'adp', 'adult disability payment'],
    sources: ['govuk-pip', 'govuk-pip-how-much', 'mygov-adp', 'nidirect-pip', 'citizens-advice-pip'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'PIP gives extra money if a long-term condition or disability affects everyday tasks or getting around. It is not means-tested: work, savings and other benefits do not disqualify you.',
      },
      {
        t: 'p',
        text: 'It has two parts – daily living and mobility – scored against official activity descriptions. Scotland uses Adult Disability Payment instead; Northern Ireland runs its own PIP service.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The two parts' },
      {
        t: 'ul',
        items: [
          '**Daily living:** preparing food, eating and drinking, managing medicines or treatments, washing and bathing, using the toilet, dressing and undressing, reading, managing money, communicating, and engaging with other people face to face.',
          '**Mobility:** planning and following journeys, and moving around physically.',
        ],
      },
      { t: 'h3', text: 'How difficulty is judged' },
      {
        t: 'p',
        text: 'For each activity, decision-makers look at whether you can do it, how long it takes, how safely, how much help you need (people or aids), and how often you have difficulty. Crucially, you must have difficulty for more than half the days over a 12-month period for most activities. Safe is a key word: “I can do it, but it is risky” often scores more than “I cannot do it at all”.',
      },
      { t: 'why', text: 'The descriptors are written in everyday language precisely because they assess function. “Talking to other people” includes hearing difficulties in noisy settings, needing written instructions, or avoiding situations because following speech is too tiring – not just physical speech problems.' },
      { t: 'h3', text: 'What a Ramsay Hunt syndrome claim might hinge on' },
      {
        t: 'ul',
        items: [
          'Communicating: following conversation with one ear, needing repetitions, avoiding phone calls.',
          'Engaging socially: leaving situations early because of noise or fatigue.',
          'Preparing food and managing medicines when concentration and balance are impaired.',
          'Washing and dressing: eye protection routines, balance safety, facial care.',
          'Reading: if eye problems or fatigue affect it.',
          'Planning and following journeys: dizziness, hearing cues, anxiety about getting lost or not hearing announcements.',
          'Moving around safely: balance problems, falls risk.',
        ],
      },
      { t: 'h3', text: 'The process, in outline' },
      {
        t: 'ol',
        items: [
          'Claim (online by phone or paper) – you will be asked how your condition affects you, not just what it is.',
          'Assessment: usually with an independent health professional (face to face, phone or video; home visits possible on request).',
          'Decision: written outcome with scoring against descriptors.',
          'If wrong: mandatory reconsideration, then an independent tribunal. Advisers can help at every stage.',
        ],
      },
      { t: 'h3', text: 'Scotland and Northern Ireland' },
      {
        t: 'p',
        text: 'In Scotland, new claims are for [[adult-disability-payment|Adult Disability Payment]] via Social Security Scotland – similar two-part structure, somewhat different rules and no same-name assessment process. In Northern Ireland, PIP is claimed through the NI system on nidirect. Moving between nations changes which system you must be in – tell both administrations promptly.',
      },
      { t: 'everyday', text: 'Before any assessment, write your answers down in the [[describing-function|function-first format]]. Assessors appreciate clarity; your notes reduce the chance of having a bad day decide your claim.' },
      { t: 'ask', items: ['Am I in the right system for where I live (PIP vs ADP)?', 'What evidence should I bring to the assessment?', 'Can an adviser check my form before I submit it?'] },
    ],
    detail: [
      { t: 'h3', text: 'Practical detail' },
      {
        t: 'p',
        text: 'Current rates change annually – check GOV.UK for the up-to-date daily living and mobility amounts (standard and enhanced). Daily activity descriptors include “needs prompting or assistance to be able to engage with other people” and “needs assistance or supervision to be able to communicate” variants; mobility includes “cannot follow the route of a familiar journey without help” and safety-related wording. Scoring bands (0,2, 4, 8, 10 or 12 points depending on activity) determine standard or enhanced rates when thresholds are met.',
      },
      {
        t: 'p',
        text: 'Evidence that helps without being decisive: your own function descriptions (strongest), supporting letters that describe effects rather than repeating the diagnosis, hearing test results showing asymmetry, and examples of prompting or supervision needed. Decision-makers are required to consider all evidence, including written accounts of bad days.',
      },
      { t: 'note', text: 'Avoid “forms pre-filled with generic text”: assessors see hundreds of claims, and template wording obscures your actual situation. Specific, personal, concrete descriptions score better and are honest by construction.' },
    ],
    related: ['benefits-overview', 'describing-function', 'universal-credit-health', 'workplace-rights'],
  },
  {
    slug: 'universal-credit-health',
    title: 'Universal Credit, fit notes and the work capability assessment',
    summary:
      'How health conditions affect Universal Credit: fit notes, WCA, LCW and LCWRA explained plainly.',
    keywords: [
      'universal credit',
      'fit note',
      'work capability assessment',
      'wca',
      'lcw',
      'lcwra',
      'limited capability for work',
      'esa',
    ],
    sources: ['govuk-uc', 'govuk-wca', 'govuk-fit-notes', 'nhs-fit-notes', 'govuk-esa'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'If your health affects your ability to work, Universal Credit has a health element – but it usually requires a fit note and a work capability assessment (WCA) deciding whether you have limited capability for work (LCW) or the higher LCWRA.',
      },
      {
        t: 'p',
        text: 'The assessment looks at what you can do reliably, repeatedly and safely. A fit note from your GP or specialist starts the process; your own description of daily function does most of the persuading.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The pieces' },
      {
        t: 'ul',
        items: [
          '**Universal Credit:** a single payment replacing several older benefits for most people; it includes a standard amount plus elements such as a health element when your capability for work is assessed as limited.',
          '**Fit note (statement of fitness for work):** written advice from a doctor or specialist saying you are not fit for work, or may be fit for work with adjustments. Issued by GP practices and hospitals; digital fit notes are standard.',
          '**Work Capability Assessment (WCA):** the health assessment that decides LCW or LCWRA (or no limited capability). It considers reliability: can you do the activity repeatedly, safely, to an acceptable standard and in reasonable time?',
          '**Limited capability for work (LCW):** you are not expected to look for or start work at that point.',
          '**LCWRA (higher level):** you are also exempt from work-related activity requirements – and the health element is paid at the higher rate from the relevant assessment date.',
          '**ESA (Employment and Support Allowance):** an older benefit still in payment for some people; the health assessment principles are similar.',
        ],
      },
      { t: 'h3', text: 'How a Ramsay Hunt syndrome history might appear in a WCA' },
      {
        t: 'ul',
        items: [
          'Concentration: unable to sustain attention on tasks reliably (relevant to “engaging with ordinary activities” and work-related activity).',
          'Fatigue: needs rest days; cannot work full days reliably.',
          'Hearing and communication: needs written instructions; cannot use phones reliably; cannot cope with busy environments.',
          'Balance and safety: cannot move around safely in unfamiliar places; risk of falls.',
          'Tinnitus and pain: distractibility and sleep disruption affecting function.',
          'Anxiety in social settings: relevant to engaging with other people descriptors.',
        ],
      },
      { t: 'h3', text: 'The process' },
      {
        t: 'ol',
        items: [
          'Report your health condition when you claim, and keep fit notes up to date (the system expects them while you are assessed).',
          'Complete the health questionnaire accurately and in your own words – use [[describing-function|function-based descriptions]].',
          'Attend the assessment (phone, video or face to face) with your notes and evidence.',
          'Read the decision: it states which activities you scored on. If it is wrong, request a mandatory reconsideration promptly, then appeal to a tribunal if needed.',
        ],
      },
      { t: 'h3', text: 'While the assessment is pending' },
      {
        t: 'p',
        text: 'Your obligations depend on your fit note and any existing decisions – people with fit notes stating “not fit for work” are not normally required to search for work during that period. If the decision says you can work when you cannot, say so early: work search requirements can be challenged and adjusted.',
      },
      { t: 'everyday', text: 'Keep a weekly one-line record of what work activity you could not do and why (“Thursday: could not complete a two-hour online course; headache and tinnitus after one hour”). Records beat recall at assessments.' },
      { t: 'ask', items: ['Am I up to date with my fit note?', 'Have I described function rather than diagnosis in my questionnaire?', 'What are my work search requirements while I wait?'] },
    ],
    detail: [
      { t: 'h3', text: 'Technical notes' },
      {
        t: 'p',
        text: 'LCWRA is determined by points scored on physical and mental health descriptors for work capability; where both apply, the higher outcome stands. The health element rate for LCWRA exceeds the standard UC health rate; ESA support group equivalents exist in the legacy system. Changes of circumstance (improvement or deterioration) must be reported, as awards can be revised. Scotland has some devolved flexibility in parts of the UC system; check current guidance for your nation.',
      },
      { t: 'note', text: 'Rules and rates change: this page reflects sources reviewed on 2026-12-09. Always confirm the current position on GOV.UK or with an adviser before relying on a specific figure or requirement.' },
    ],
    related: ['benefits-overview', 'describing-function', 'pip', 'workplace-rights'],
  },
  {
    slug: 'describing-function',
    title: 'Describing how your condition affects you',
    summary:
      'The difference between “I have tinnitus” and a description a decision-maker can actually use.',
    keywords: [
      'function description',
      'how to describe symptoms',
      'daily living examples',
      'what assessors want',
      'real world effects',
      'impact statements',
    ],
    sources: ['govuk-pip', 'citizens-advice-pip'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: '“I have tinnitus” states a diagnosis. “Constant tinnitus affects my concentration, sleep, ability to follow conversations and ability to complete everyday activities” states function – which is what decisions are made on.',
      },
      {
        t: 'p',
        text: 'The formula: what happens, how often, how long, what help you need, and what goes wrong without that help. Use your real days – never a polished version of someone else’s.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The formula' },
      {
        t: 'ol',
        items: [
          '**What:** the concrete task (“following a work meeting”).',
          '**Problem:** the specific barrier (“speech from my right side is missed; notes are slow to write while listening”).',
          '**Frequency:** “most days”, “more than half the time”, “about three days a week”.',
          '**Help or consequence:** “I need the agenda in writing” or “I leave meetings having missed key actions”.',
        ],
      },
      { t: 'h3', text: 'Examples across daily life' },
      {
        t: 'note',
        text: 'These are illustrations of the format – not scripts. Replace every example with your own true experience; assessors and tribunals can tell the difference, and honesty is both required and more persuasive.',
      },
      {
        t: 'ul',
        items: [
          '**Hearing and communication:** “I hear only from my left ear. In a group I miss questions and have to ask people to repeat – usually several times, which makes meetings exhausting.”',
          '**Understanding speech:** “Instructions given verbally do not land. I write everything down or ask for email confirmation; without that I make mistakes.”',
          '**Concentration:** “After one hour of screen work my concentration breaks – tinnitus and fatigue take over. I need the task split into blocks.”',
          '**Following instructions:** “I cannot reliably follow multi-step spoken instructions, especially with background noise, so I check written steps twice.”',
          '**Preparing food:** “I cut food on one side only because I cannot feel the weak side well; using the hob while dizzy has caused near-accidents, so I sit to prepare meals.”',
          '**Washing and dressing:** “The eye routine adds twenty minutes morning and night; balance means I need a rail to step into the shower safely.”',
          '**Moving around safely:** “I have lost count of near-falls on stairs in the dark. I use a night light and hold the rail; unfamiliar places are worse.”',
          '**Managing fatigue:** “I plan one activity per day. Doing two means the next day is lost to exhaustion.”',
          '**Engaging with other people:** “I avoid busy social situations because following conversation is impossible and explaining myself repeatedly is humiliating. I see friends one to one instead.”',
        ],
      },
      { t: 'h3', text: 'Bad days, good days and honesty' },
      {
        t: 'p',
        text: 'Write about your typical and difficult days, not your best day. If you have good days, say so (“on good days I can manage X; this happens about two days a week”). Consistency between what you write and what you show at assessment matters more than intensity. Never copy a sample word for word, never invent symptoms, and never claim help you do not need – exaggeration risks refusal, and worse, it makes your real difficulties look invented.',
      },
      { t: 'h3', text: 'Where to put it' },
      {
        t: 'ul',
        items: [
          'Benefit forms: in your own words in each relevant activity box.',
          'Assessment appointments: as notes you read from if nerves interfere.',
          'GP letters: ask for function, not just diagnosis (“what can they not do safely?”).',
          'Workplace: a short adjustment list rather than a medical history.',
        ],
      },
      { t: 'everyday', text: 'Practise the one-sentence version: “My [symptom] means I cannot [task] reliably, so I need [help], and without it [consequence].” If you can say that sentence for each area of your life, you are ready for any form.' },
      { t: 'ask', items: ['Does my GP letter describe function as well as diagnosis?', 'Have I covered the “safely, repeatedly, in reasonable time” wording?', 'Can an adviser review my draft before I send it?'] },
    ],
    detail: [
      { t: 'h3', text: 'Why this works' },
      {
        t: 'p',
        text: 'Descriptors are written as functional tasks with modifiers (safely, repeatedly, to an acceptable standard, within a reasonable time) and frequency thresholds. Evidence that maps directly onto those words can be scored; narrative about illness severity often cannot. This is not a trick – it is matching your evidence to the framework decisions are legally made under.',
      },
      { t: 'note', text: 'If you use speech-to-text or notes during an assessment because of hearing or fatigue, say so out loud: asking for an adjustment during the process itself demonstrates your needs better than any paragraph could.' },
    ],
    related: ['pip', 'universal-credit-health', 'symptom-tracker', 'report-generator'],
  },
  {
    slug: 'workplace-rights',
    title: 'At work: rights, adjustments and Access to Work',
    summary:
      'Equality Act protections, reasonable adjustments, fit notes and Access to Work – keeping your job sustainable.',
    keywords: [
      'workplace adjustments',
      'equality act',
      'reasonable adjustments',
      'access to work',
      'disclosure at work',
      'disability at work',
      'fit note work',
    ],
    sources: ['govuk-equality-act', 'govuk-access-to-work', 'govuk-fit-notes', 'govuk-sick-pay'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'If your condition has a substantial and long-term effect on normal activities, the Equality Act 2010 may treat it as a disability – giving you protection from discrimination and a right to reasonable adjustments.',
      },
      {
        t: 'p',
        text: 'Adjustments are concrete: quiet space, written instructions, changed hours, equipment. Access to Work may fund practical support. Fit notes document periods of limited capability.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Equality Act basics' },
      {
        t: 'ul',
        items: [
          'Disability under the Act: a physical or mental impairment with a substantial and long-term adverse effect on normal daily activities – “long-term” generally means lasting (or likely to last) 12 months or recurring.',
          'Reasonable adjustments: employers must remove disadvantages where reasonable (extra time to learn tasks, equipment, quiet workspace, altered hours, written instructions, phased return).',
          'Discrimination can be direct (less favourable treatment because of disability) or indirect (a rule that disproportionately disadvantages disabled people without justification).',
          'You do not need to disclose your whole diagnosis – you need to disclose enough to get the adjustments you require.',
        ],
      },
      { t: 'h3', text: 'Realistic adjustment examples for Ramsay Hunt syndrome effects' },
      {
        t: 'ul',
        items: [
          '**Hearing/communication:** agenda and actions in writing; one-to-one rather than group briefings; captions on video calls; permission to position with your hearing side to the speaker.',
          '**Concentration/fatigue:** protected focus blocks; fewer context switches; break patterns; reduced hours temporarily or permanently.',
          '**Balance/dizziness:** home working where possible; seat with support; avoiding ladders or lone working at height.',
          '**Eye care/facial symptoms:** screen settings (larger text, reduced glare); time for eye routines; avoiding dusty environments.',
          '**Anxiety/social:** predictable schedules; notice of changes; a named contact.',
        ],
      },
      { t: 'h3', text: 'Fit notes and Statutory Sick Pay' },
      {
        t: 'p',
        text: 'A fit note tells your employer you are unfit for work, or “may be fit for work” with suggestions. Discuss adjustments before a return. If you are off work, Statutory Sick Pay may apply for the qualifying period – check your contract and GOV.UK. Return-to-work conversations work best with a short written list of what you can and cannot do now.',
      },
      { t: 'h3', text: 'Access to Work' },
      {
        t: 'p',
        text: 'A government grant scheme that can pay for practical support so you can keep working: assistive technology, equipment, support workers, travel to work where public transport is not viable, and similar costs. You apply directly; the grant is based on your needs and work, not on benefits receipt. Examples relevant here: captioning software, remote microphones, noise-reducing equipment.',
      },
      { t: 'h3', text: 'Disclosure – deciding what to say' },
      {
        t: 'p',
        text: 'There is no single right answer. Practical minimum: “I have a health condition affecting my hearing and balance. Here are the adjustments that let me work safely.” Written confirmation of agreed adjustments protects everyone. If an employer refuses obvious reasonable adjustments without justification, that is when formal advice (ACAS, Citizens Advice, employment adviser) becomes worthwhile.',
      },
      { t: 'everyday', text: 'Keep your own paper trail: dates of requests, agreed adjustments, and anything that helps. Memory and employment situations are poor partners.' },
      { t: 'ask', items: ['Could we agree these adjustments in writing?', 'Would occupational health review my situation?', 'Am I eligible for Access to Work – how do I apply?', 'What does my fit note need to say for a safe return?'] },
    ],
    detail: [
      { t: 'h3', text: 'Process notes' },
      {
        t: 'p',
        text: 'Equality Act claims are pursued through employment tribunal after early conciliation (ACAS); time limits apply and are short, so advice should be sought promptly if things go wrong. Access to Work decisions and available support change periodically – confirm current offers on GOV.UK. Reasonableness of adjustments is judged on factors like cost, practicability and effect on the employer’s operation; most adjustments requested in hearing loss and fatigue cases are low-cost (writing, positioning, schedules).',
      },
      { t: 'note', text: 'Not medical advice: employment situations vary. For anything adversarial, get advice from ACAS (free), Citizens Advice, or a solicitor specialising in employment law.' },
    ],
    related: ['benefits-overview', 'concentration-at-work', 'pip', 'describing-function'],
  },
];
