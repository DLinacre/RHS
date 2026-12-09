import type { Topic } from './types';

const R = '2026-12-09';

/** Family, carers and children. */
export const FAMILY: Topic[] = [
  {
    slug: 'family-overview',
    title: 'For family, friends and carers',
    summary:
      'What Ramsay Hunt syndrome is, what your person is going through, and how to support them well.',
    keywords: ['family', 'carer', 'supporting someone', 'partner', 'friends', 'what is ramsay hunt'],
    sources: ['fpuk', 'nhs-shingles', 'rnid', 'nhs-care-support'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Ramsay Hunt syndrome is a rare complication of the chickenpox virus that can weaken one side of the face and affect hearing, balance, taste and energy – often suddenly and visibly.',
      },
      {
        t: 'p',
        text: 'The person may look fine in a photo and still be exhausted, in pain, unable to follow the room, or frightened about their future. Believing them, asking what helps, and protecting their independence are the foundations of good support.',
      },
    ],
    plain: [
      { t: 'h3', text: 'What has happened, in one paragraph' },
      {
        t: 'p',
        text: 'After chickenpox, the virus stayed dormant in nerve tissue. It reactivated beside the facial nerve near the ear, causing inflammation. That can produce ear pain and blisters, facial weakness or paralysis, hearing loss, tinnitus, dizziness, taste changes and profound fatigue. Treatment starts early; recovery takes months and varies widely.',
      },
      { t: 'h3', text: 'What they may be experiencing' },
      {
        t: 'ul',
        items: [
          'A changed reflection in the mirror – and grief about that, even if they do not say it.',
          'A world that has become harder to hear: one ear out, noise overwhelming, conversations exhausting.',
          'Constant internal sound (tinnitus) nobody else can hear.',
          'Dizziness or unsteadiness that makes stairs and pavements feel risky.',
          'Pain in the ear or face, sometimes burning or shooting.',
          'Tiredness that sleep does not fix, and concentration that fails mid-sentence.',
          'Fear: about recovery, about work money, about how they look, about being a burden.',
        ],
      },
      { t: 'why', text: 'Invisible symptoms are not exaggerations. Measurable things – hearing loss on one side, a nerve that does not conduct properly, balance signals that conflict – produce real exhaustion and real risk. “But you look well” is one of the most common complaints people with this condition report, and one of the most painful.' },
      { t: 'h3', text: 'How to help well' },
      {
        t: 'ul',
        items: [
          'Ask, do not assume: “What would help right now?” beats both doing everything for them and doing nothing.',
          'Protect their eye routine and appointments – these are medical, not cosmetic.',
          'Handle noise: choose quieter venues, face them when speaking, turn the TV down for conversation.',
          'Share the load of explanations – they should not have to perform their illness for every visitor.',
          'Keep them in charge of decisions wherever possible; offer, do not take over.',
          'Look after yourself: carer fatigue is real, and support exists for you too.',
        ],
      },
      { t: 'h3', text: 'Contagion question' },
      {
        t: 'p',
        text: 'They cannot give you Ramsay Hunt syndrome or shingles. If they have active blisters, someone who never had chickenpox or the vaccine could catch chickenpox from them – avoid contact with pregnant people, newborns and severely immunocompromised people until blisters have crusted over.',
      },
      { t: 'everyday', text: 'The most useful sentence you can learn: “Tell me what a good day looks like and what a bad day looks like.” Then calibrate your help to the actual pattern instead of guessing from appearances.' },
      { t: 'ask', items: ['What does a good day look like for you right now?', 'What should I never do?', 'Who else should be in the loop – family, work, GP?'] },
    ],
    detail: [
      { t: 'h3', text: 'For carers' },
      {
        t: 'p',
        text: 'Informal carers commonly report exhaustion, isolation and financial strain during long recoveries. Practical protections: register as a carer with the GP (it flags your needs too), ask about carer’s assessment from the local council, check eligibility for Carer’s Allowance where care is intensive, and use respite where available. Supporting someone with facial palsy and hearing loss also involves communication adaptations that benefit the whole household.',
      },
    ],
    related: ['invisible-symptoms', 'family-communication', 'supporting-independence', 'explaining-to-children'],
  },
  {
    slug: 'invisible-symptoms',
    title: 'Why you cannot see the struggle',
    summary:
      'Tinnitus, fatigue, hearing effort and nerve pain are real without showing – understanding hidden symptoms.',
    keywords: ['invisible illness', 'looks well', 'hidden symptoms', 'tiring', 'not visible', 'understanding'],
    sources: ['rnid', 'bta', 'nhs-fatigue', 'fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Many of the hardest symptoms leave no visible mark: constant tinnitus, one-sided deafness, fatigue, pain, poor concentration and dizziness.',
      },
      {
        t: 'p',
        text: 'They are measurable and exhausting even when nothing looks wrong. Taking them seriously costs nothing; dismissing them costs trust – and often causes people to stop asking for help until they collapse.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The hidden list' },
      {
        t: 'ul',
        items: [
          '**Tinnitus:** a ringing or buzzing that never switches off. People describe it as “a radio I cannot turn off” – and it is loudest at night, when there is nothing else to hear.',
          '**Hearing loss on one side:** looks normal. The reality: group conversations are a guessing game, and the room itself is exhausting because the brain works overtime to fill the gap.',
          '**Fatigue:** not “a bit tired”. It is reaching the wall at 3pm, or losing a whole day after a busy one. Sleep often does not restore it fully.',
          '**Nerve pain:** burning or shooting pain with a normal-looking face.',
          '**Concentration:** losing the thread mid-conversation; re-reading the same email four times.',
          '**Dizziness:** invisible until someone grabs a doorframe – but it changes how someone walks and what routes they choose.',
          '**Emotional strain:** watching a face that does not move the way it used to, in every photo and shop window.',
        ],
      },
      { t: 'h3', text: 'Why “you look fine” hurts' },
      {
        t: 'p',
        text: 'It forces a choice: perform wellness to keep the peace, or argue about reality when they already have no energy. Over time people stop telling the truth, then stop showing up. The alternative is simple: accept that function varies independently of appearance.',
      },
      { t: 'why', text: 'Recovery from nerve injury, hearing loss and post-viral fatigue is largely invisible work – it happens inside, over months. External observers only see the starting line and the occasional bad moment, never the effort in between.' },
      { t: 'h3', text: 'What helps instead' },
      {
        t: 'ul',
        items: [
          '“What do you need right now?” – specific, respectful, quick.',
          'Believe symptom reports without demanding proof.',
          'Adjust the environment (noise, light, seating) without being asked twice.',
          'Notice patterns: some days and times are worse – plan around them together.',
          'Praise function, not bravado: “you made it to the appointment” matters more than “you look great”.',
        ],
      },
      { t: 'everyday', text: 'A good rule for friends and family: if you would not say “just ignore your broken leg” to someone, do not say “just ignore the ringing” to them. Same physics of belief, different visibility.' },
      { t: 'ask', items: ['What is the hardest invisible part for you?', 'What should I watch for that others might miss?', 'When do you need me to take over without being asked?'] },
    ],
    detail: [
      { t: 'h3', text: 'Why fatigue looks like laziness' },
      {
        t: 'p',
        text: 'Post-viral and neurological fatigue has documented physiological components: disrupted sleep architecture, increased effort costs of sensory processing, and reduced exercise tolerance. It fluctuates with activity in ways that look inconsistent to outsiders (“you managed a shop yesterday”) – the correct interpretation is that yesterday’s shop cost today’s energy, not that today’s rest is optional.',
      },
    ],
    related: ['family-overview', 'fatigue-and-stamina', 'tinnitus', 'family-communication'],
  },
  {
    slug: 'family-communication',
    title: 'Communicating well together',
    summary: 'Practical changes that make conversations work when hearing, speech or energy are affected.',
    keywords: ['communication tips', 'talking to someone deaf', 'hearing conversation', 'family communication', 'avoid arguments'],
    sources: ['rnid', 'fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Most communication breakdowns after this condition are environmental, not personal: bad lighting, background noise, talking from the wrong side, and rushing.',
      },
      {
        t: 'p',
        text: 'Face them in good light, cut the noise, speak normally (not loudly), and agree a “say again” signal. Small structural changes prevent most of the arguments.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Setting up a conversation' },
      {
        t: 'ul',
        items: [
          'Reduce noise first: TV off or down, move away from the kitchen, close the window.',
          'Face them and stay in the light – lips and expression carry a lot of the message.',
          'Position: their better hearing ear towards you. Ask which side that is; it may switch as they recover.',
          'One speaker at a time. Multi-party conversations need turn-taking, especially in groups.',
        ],
      },
      { t: 'h3', text: 'During the conversation' },
      {
        t: 'ul',
        items: [
          'Normal volume and pace – shouting distorts lip patterns and feels aggressive.',
          'Say names before addressing someone (“Jo, can you…”), so attention can shift.',
          'Agree a repeat signal (“hold on, say that again please”) so interruptions feel planned, not rude.',
          'When giving instructions: short steps, written backup if it matters. Assume nothing landed until confirmed.',
          'Check understanding without condescension: “Have I got that right: Tuesday, ten o’clock?”',
        ],
      },
      { t: 'h3', text: 'When it gets tense' },
      {
        t: 'p',
        text: 'Mishearing looks like not listening; not answering looks like ignoring; asking to repeat looks like impatience. Name the mechanism instead of the motive: “I am not ignoring you – my right ear is out and the room is loud.” If fatigue has hit its limit, postpone important discussions rather than having them badly.',
      },
      { t: 'h3', text: 'Technology that helps' },
      {
        t: 'ul',
        items: [
          'Captions for TV and video calls (everyone benefits – subtitles become invisible within a week).',
          'Text messages or family group chats for logistics; voice notes when tone matters.',
          'Written notes for household tasks and appointments.',
          'Speech-to-text apps in hard environments (see captions guide).',
        ],
      },
      { t: 'everyday', text: 'Weekly five-minute check-in: “What is working in how we talk? What is not?” Small course-corrections prevent the slow accumulation of resentment that neither person can locate afterwards.' },
      { t: 'ask', items: ['Which side should I sit on?', 'Is now a good time for something important?', 'Would it help if I wrote that down?'] },
    ],
    detail: [
      { t: 'h3', text: 'Why fatigue changes communication' },
      {
        t: 'p',
        text: 'Under cognitive load, speech processing degrades: people with hearing loss show larger fatigue effects on speech-in-noise performance as listening effort accumulates. That is why evening conversations after a full day are harder than morning ones for no visible reason. Scheduling important discussions accordingly is an evidence-aligned accommodation, not an indulgence.',
      },
    ],
    related: ['invisible-symptoms', 'background-noise', 'captions-and-speech-recognition', 'supporting-independence'],
  },
  {
    slug: 'supporting-independence',
    title: 'Supporting without taking away independence',
    summary: 'Offering help in ways that keep the person in charge of their own life and recovery.',
    keywords: ['carer help', 'independence', 'taking over', 'how to help', 'care balance'],
    sources: ['nhs-care-support', 'fpuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Help offered as a choice keeps dignity; help imposed as control erodes it. The difference is usually one sentence: “want me to…?” instead of doing it for them.',
      },
      {
        t: 'p',
        text: 'Let them do the things they can do safely, even if it takes longer. Step in for safety and energy protection, not for speed or appearances.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The principles' },
      {
        t: 'ol',
        items: [
          '**Ask first:** “Would you like help with that, or are you happy doing it?”',
          '**Explain the why:** “I am suggesting I drive because your dizziness was bad this morning” – not “you should not be driving”.',
          '**Split tasks, not roles:** take over a task occasionally rather than all tasks permanently; the person keeps ownership of their domain.',
          '**Protect the hard wins:** if they are doing their eye routine or exercises independently, guard that time from interruption.',
          '**Let natural consequences exist (when safe):** doing things their way, at their pace, preserves competence. Correcting them constantly teaches helplessness.',
          '**Review openly:** “Is my help still helpful?” – needs change week to week during recovery.',
        ],
      },
      { t: 'h3', text: 'When to step in firmly' },
      {
        t: 'ul',
        items: [
          'Safety: falls risk, unsafe driving during active vertigo, an unprotected eye.',
          'Overdoing: they are on their third good day of pushing – a gentle boundary now prevents a crash.',
          'Appointments and medication: if memory is affected, set up shared reminders rather than nagging.',
          'Mood: withdrawal that lasts for weeks, or talk of hopelessness – that needs professional help, not just encouragement.',
        ],
      },
      { t: 'h3', text: 'Your own oxygen mask' },
      {
        t: 'p',
        text: 'Carers who run on empty become resentful or unwell – both hurt the person they support. Book your own breaks, keep one activity that is yours, and accept practical help (meals, lifts, rota with siblings). Asking for a carer’s assessment from the council is a right, not a favour.',
      },
      { t: 'everyday', text: 'One ritual that protects independence: at the start of each week, ask “what are you keeping control of this week, and where do you want backup?” It keeps roles deliberate instead of drifting.' },
      { t: 'ask', items: ['Where do you want my help, and where do you not?', 'What should I do if I think you are overdoing it?', 'How will we know if we need more formal support?'] },
    ],
    detail: [
      { t: 'h3', text: 'Context' },
      {
        t: 'p',
        text: 'Person-centred and supported decision-making approaches are embedded in care guidance; preserving autonomy during recovery is associated with better engagement in rehabilitation and lower carer strain in chronic condition literature. Formal support routes (carer’s assessment, respite, occupational therapy) exist precisely to keep the informal arrangement sustainable.',
      },
    ],
    related: ['family-overview', 'maintaining-independence', 'family-communication', 'mental-wellbeing'],
  },
  {
    slug: 'explaining-to-children',
    title: 'Explaining it to children',
    summary: 'A reassuring, honest script parents can adapt for different ages – no jargon, no false promises.',
    keywords: ['children', 'kids explanation', 'child friendly', 'telling children', 'explain face', 'explain to child'],
    sources: ['fpuk', 'nhs-shingles'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Children cope best with simple truth: “a virus has made one side of my face weak for a while. It is not catching, it is not your fault, and the doctors are helping.”',
      },
      {
        t: 'p',
        text: 'Reassure, invite questions, and let them see some of the reality – sealed-off households make children imagine far worse things than the truth.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The core script (ages roughly 5–10)' },
      {
        t: 'quote',
        text: '“You know how you had chickenpox when you were little? The virus that caused it stayed quietly in my body. Sometimes it wakes up – like a cold sore, but near my ear. It made one side of my face go weak, and it can make my ear ring and make me feel dizzy. It is not catching to you. The doctors are helping it get better, and it might take some weeks or months. If my face looks a bit funny, that is why – it is not scary, and it is not your fault.”',
      },
      { t: 'h3', text: 'By age band' },
      {
        t: 'ul',
        items: [
          '**Under 5:** short and concrete. “Mummy’s face is poorly on one side. It will get better slowly.” Keep routines as normal as possible; they mostly read your calm, not your words.',
          '**5–10:** the core script above, plus practical effects: “I might need you to speak from this side,” “I might get tired sooner at the park.”',
          '**11–14:** add more detail – the nerve, the recovery uncertainty, the eye drops. They can handle nuance; they resent being managed out of it.',
          '**Teenagers:** treat them as informed allies. Ask what they have heard from friends; correct myths directly.',
        ],
      },
      { t: 'h3', text: 'Answering hard questions' },
      {
        t: 'ul',
        items: [
          '“Will you die?” – “No. This is not a deadly illness. It is slow and annoying, but the doctors expect me to get better, even if it takes time.”',
          '“Can I catch it?” – “No, you cannot catch this from me.” (If you have active blisters, keep basic hygiene, and avoid newborns and pregnant people – but children who had chickenpox or the vaccine are not at risk from shingles in ordinary contact.)',
          '“Why does your face look like that?” – “One side is resting more than the other while the nerve heals. It might look uneven for a while.”',
          '“Are you sad?” – “Sometimes I get frustrated. It helps when you [sit with me / tell me about your day].”',
        ],
      },
      { t: 'h3', text: 'What to avoid' },
      {
        t: 'ul',
        items: [
          'Promising timelines you cannot control (“two weeks and I will be fine”). Say “the doctors think months, and we will know more at each check-up”.',
          'Hiding everything: children sense distress and fill gaps with worse stories.',
          'Making them carers: age-appropriate help is fine; emotional caregiving is not.',
          'Blaming: never let them hear that it is “because Mummy was stressed”.',
        ],
      },
      { t: 'everyday', text: 'Keep one normal anchor running – Saturday pancakes, bedtime stories, the dog walk. Continuity reassures children more than explanations do.' },
      { t: 'ask', items: ['Is there anything my child has asked that I should follow up on?', 'Should the school be told, and what is useful for them?', 'Are there child-friendly resources you recommend?'] },
    ],
    detail: [
      { t: 'h3', text: 'Notes for adults supporting a child through this' },
      {
        t: 'p',
        text: 'Children’s understanding of illness develops with age; they often worry about contagion and about their own bodies more than adults expect. Naming those worries explicitly (“lots of children wonder if they can catch it”) invites disclosure. If a child shows persistent anxiety, sleep disturbance or withdrawal, school counselling or family GP discussion is appropriate – paediatric psychology input exists in some areas through child health services.',
      },
      { t: 'note', text: 'This script is a template, not a performance. Use your own words; children respond to authenticity more than accuracy of phrasing.' },
    ],
    related: ['family-overview', 'family-communication', 'invisible-symptoms', 'social-isolation'],
  },
];
