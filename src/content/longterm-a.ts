import type { Guide } from './types';

const R = '2026-12-09';

/** Long-term living centre – part A: hearing, tinnitus and balance guides. */
export const LONGTERM_A: Guide[] = [
  {
    slug: 'living-with-hearing-loss',
    title: 'Living with permanent hearing loss',
    summary: 'Practical strategies when hearing in one ear has not returned.',
    category: 'hearing',
    keywords: ['permanent hearing loss', 'cope with hearing loss', 'deaf one ear', 'hearing strategies'],
    sources: ['rnid', 'nhs-hearing-loss'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'If hearing has not returned, the goal shifts from recovery to adaptation: better environments, honest communication with the people around you, and the right devices where they genuinely help.',
      },
      {
        t: 'p',
        text: 'Most of the wins are environmental – position, noise, lighting, technology – rather than medical. None of this requires you to “try harder” to hear.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Control the environment first' },
      {
        t: 'ul',
        items: [
          'Reduce background noise before trying to talk: close windows, turn off the TV or move away from it.',
          'Choose seats with your better ear towards the speaker and your back to the noise.',
          'Good lighting matters – you will be lip-reading more than you realise.',
          'One conversation at a time. Group conversations need structure: take turns, or meet people separately.',
        ],
      },
      { t: 'h3', text: 'Tell people what helps' },
      {
        t: 'p',
        text: 'A short script beats repeated frustration: “I have hearing loss in my right ear, so please face me and speak from my left side.” People adjust within days once they know. At work, a similar line plus a quiet meeting space is usually enough.',
      },
      { t: 'h3', text: 'Technology that earns its place' },
      {
        t: 'ul',
        items: [
          'Phone on speaker or the good ear; calls on the deaf side are a waste of energy.',
          'TV subtitles – permanently, not just when it is loud.',
          'Video call captions; loops in shops and counters where available.',
          'Doorbell and alarm systems that flash or vibrate.',
          'A single earbud on the hearing side for calls and audio, if appropriate for your hearing.',
        ],
      },
      { t: 'why', text: 'Adaptation works because it removes the unfair parts of the task. You are not failing to hear – the environment is doing half the work against you, and you are simply taking it back.' },
      { t: 'everyday', text: 'Pick one situation that consistently defeats you (the weekly shop, the family kitchen, work meetings) and change two variables in it this week. Small environmental wins compound faster than willpower.' },
      { t: 'ask', items: ['Should I have my hearing aid settings reviewed?', 'Is there assistive technology funding I could use?', 'What workplace adjustments would be reasonable for my role?'] },
    ],
    detail: [
      { t: 'h3', text: 'Why effort adds up' },
      {
        t: 'p',
        text: 'Listening effort with one ear recruits more attention and working memory for the same conversation. That is measurable as fatigue – a real physiological cost, not a personality change. Reducing noise and visual load reduces the cost directly. This is also why people with single-sided deafness often do fine at dinner one-to-one but collapse after a noisy event.',
      },
      { t: 'note', text: 'Honest limit: no strategy restores two-eared hearing. The aim is reliable communication with minimum exhaustion – which is achievable in most settings with the adjustments above.' },
    ],
    related: ['single-sided-deafness', 'background-noise', 'understanding-hearing-aids', 'hearing-treatment-rehab'],
  },
  {
    slug: 'living-with-single-sided-deafness',
    title: 'Living with single-sided deafness',
    summary: 'The specific daily realities of hearing from one ear only.',
    category: 'hearing',
    keywords: ['ssd', 'one ear deaf life', 'single sided deaf', 'unilateral'],
    sources: ['rnid', 'nhs-hearing-loss'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Single-sided deafness changes three things most: speech in noise, knowing where sounds come from, and hearing on your “bad” side.',
      },
      {
        t: 'p',
        text: 'Each has workarounds. Devices help in some situations. Most people build a set of habits within months that makes daily life workable – though the adjustment is real and deserves patience.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The three big challenges' },
      {
        t: 'ul',
        items: [
          '**Speech in noise:** with one input channel, there is no filtering mechanism. Quiet venues and structured turns solve most of it.',
          '**Localisation:** you cannot judge side and depth the way two ears do. Check over the affected shoulder before moving; get eyes involved.',
          '**The dead side:** phone calls, hearing alarms and traffic from that direction all need redesign.',
        ],
      },
      { t: 'h3', text: 'Day-to-day systems' },
      {
        t: 'ul',
        items: [
          'Always know where your good ear points – in meetings, on the pavement, in the car.',
          'Ask colleagues to send agendas and action points in writing; you will catch spoken detail less reliably under load.',
          'Use visual cues: watch speakers, notice who is talking, follow group chat threads for context.',
          'Sleep position: good ear up if you need to hear the room.',
          'Workplace: request a seat at meetings and reduce open-plan noise where possible (see workplace rights).',
        ],
      },
      { t: 'h3', text: 'Devices – the honest summary' },
      {
        t: 'p',
        text: 'CROS/BiCROS helps in quiet and one-to-one; it does not fix noisy rooms. Bone-anchored and implant options exist for suitable candidates with variable results. Captioning and visual alerts are free, immediate and often more useful than expensive gear. Try the cheap solutions first.',
      },
      { t: 'everyday', text: 'The people who cope best usually do two things: they stop apologising for asking people to face them, and they build one reliable tech setup (phone, TV, alerts) instead of chasing every new gadget.' },
      { t: 'ask', items: ['What hearing do I actually have on the poor side – any usable reserve?', 'Would CROS help my specific situations?', 'Can occupational therapy recommend equipment for home or work?'] },
    ],
    detail: [
      { t: 'h3', text: 'Why it feels worse than an audiogram suggests' },
      {
        t: 'p',
        text: 'Standard audiograms measure detection thresholds in quiet. They do not measure the binaural benefits lost – squelch (the brain’s ability to use two ears to separate speech from noise), summation and localisation. Studies consistently show SSD listeners perform substantially worse in speech-in-noise than their quiet thresholds imply, which validates the lived experience of “my test says near-normal, yet I cannot follow the pub conversation”.',
      },
    ],
    related: ['hearing-loss', 'background-noise', 'locating-sounds', 'captions-and-speech-recognition'],
  },
  {
    slug: 'managing-constant-tinnitus',
    title: 'Managing constant tinnitus',
    summary: 'A realistic long-term plan: sound enrichment, attention training, sleep, mood and support.',
    category: 'hearing',
    keywords: ['tinnitus management', 'coping with tinnitus', 'tinnitus help', 'ringing won stop'],
    sources: ['bta', 'rnid', 'nhs-tinnitus'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Most people do not eliminate tinnitus – they stop it dominating. The route: sound enrichment, broken attention loops, protected sleep, treated mood, and accurate information.',
      },
      {
        t: 'p',
        text: 'Progress is often measured in “I forgot about it for an hour”, not in silence. That is a genuine, measurable improvement.',
      },
    ],
    plain: [
      { t: 'h3', text: 'The four pillars' },
      {
        t: 'ol',
        items: [
          '**Sound enrichment:** low-level background sound most of the day – quiet radio, rain sounds, a fan. Not to drown the tinnitus; to give the brain something else to process.',
          '**Attention training:** notice the sound, label it neutrally (“that is my tinnitus”), return attention to what you were doing. Each return is a repetition. Meditation apps help some people; structured CBT helps more who are distressed.',
          '**Sleep:** the sound must not be the loudest thing in a silent room at 2am. See [[sleep-with-tinnitus]].',
          '**Mood and stress:** anxiety turns the volume knob up. Treating it is treating the tinnitus, indirectly but effectively.',
        ],
      },
      { t: 'h3', text: 'Things to stop doing' },
      {
        t: 'ul',
        items: [
          'Testing your hearing against the sound constantly (“is it louder now?”) – this is the attention loop.',
          'Total silence – it guarantees the sound dominates.',
          'Chasing cures online – supplements and miracle devices lack reliable evidence and cost money and hope.',
          'Cancelling every plan because of tinnitus – avoidance teaches the brain the sound is dangerous.',
        ],
      },
      { t: 'why', text: 'Tinnitus distress correlates with how threatening the brain considers the sound, not simply its loudness. Threat falls through safety signals: sleep achieved, conversations handled, a specialist saying “this is not dangerous”.' },
      { t: 'everyday', text: 'A workable daily minimum: background sound from waking, one deliberate attention exercise (notice, label, redirect), caffeine and alcohol reviewed (both can increase perception in some people), and lights-out sound ready before bed.' },
      { t: 'ask', items: ['Can I be referred to a tinnitus service?', 'Should my hearing aids be programmed to help with tinnitus?', 'Are my mood and sleep problems being addressed alongside it?'] },
    ],
    detail: [
      { t: 'h3', text: 'What the evidence supports' },
      {
        t: 'p',
        text: 'CBT for tinnitus has the strongest evidence for reducing distress and improving quality of life, with effects that hold at follow-up. Sound therapy and hearing aids are supported where hearing loss coexists, mainly by reducing the contrast between internal and external sound. Medications are not recommended for tinnitus itself; treatments aimed at specific causes (e.g. vascular, middle ear) are exceptional and specialist-led.',
      },
      { t: 'note', text: 'Common misconception: “habituation means the sound disappears.” In most successful cases the sound persists but loses priority – the same way you stop noticing a fridge. That is the goal, and it is a good outcome.' },
    ],
    related: ['tinnitus', 'sleep-with-tinnitus', 'hyperacusis', 'anxiety'],
  },
  {
    slug: 'understanding-hearing-aids',
    figure: 'hearing-pathway',
    title: 'Understanding hearing aids',
    summary: 'What hearing aids do, what they cannot do, and how to get the most from them.',
    category: 'hearing',
    keywords: ['hearing aid', 'aid options', 'will hearing aid help', 'audiology nhs'],
    sources: ['nhs-hearing-loss', 'rnid'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Hearing aids amplify sound. They work well when some usable hearing remains; they do not repair the nerve or restore normal hearing.',
      },
      {
        t: 'p',
        text: 'Realistic expectations, a proper fitting, and time to adjust (weeks to months) separate good outcomes from disappointing ones. If one aid does not suit you, say so – alternatives and settings can be changed.',
      },
    ],
    plain: [
      { t: 'h3', text: 'What they can do' },
      {
        t: 'ul',
        items: [
          'Make speech audible again in the frequency ranges you have lost.',
          'Reduce the effort of listening – often the biggest early win.',
          'Provide background sound that helps mask tinnitus.',
          'Stream phone calls and TV audio directly (many modern models).',
        ],
      },
      { t: 'h3', text: 'What they cannot do' },
      {
        t: 'ul',
        items: [
          'Restore hearing that the nerve no longer carries – amplification has limits.',
          'Fully solve speech-in-noise when the underlying processing is damaged.',
          'Work if you have no usable hearing on that side (that is what CROS or implant assessment is for).',
          'Help on day one – adaptation takes weeks, and the first fortnight often feels strange.',
        ],
      },
      { t: 'h3', text: 'Getting them right' },
      {
        t: 'ol',
        items: [
          'Insist on a proper audiogram and a fitting based on it.',
          'Return for adjustments – most people need at least one tweak appointment.',
          'Wear them daily from the start (short periods at first if overwhelmed).',
          'Ask about tinnitus programs and Bluetooth if those matter to you.',
          'If pain, persistent muffling or no benefit after a fair trial: raise it with audiology rather than putting them in a drawer.',
        ],
      },
      { t: 'everyday', text: 'Hearing aids are tools, not cures: pair them with the environmental strategies (position, noise control, captions). People who do both get better results than people who rely on the device alone.' },
      { t: 'ask', items: ['Is my hearing suitable for aids – what benefit should I realistically expect?', 'How many adjustment appointments are included?', 'What are my options if these do not work for me?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence and variation' },
      {
        t: 'p',
        text: 'Hearing aid outcomes vary with degree and configuration of loss, speech processing ability, fitting quality and adaptation time; self-reported benefit in NHS audiology populations is generally good for mild–moderate loss and more variable for severe or asymmetric loss. For single-sided deafness, standard amplification on the poor side is ineffective – CROS routing or implant pathways apply instead. Reassessing hearing after RHS is important because the loss may still be changing.',
      },
      { t: 'note', text: 'Watch for upselling: reputable services explain limits. Private top-ups can be worth it for specific features, but NHS provision meets clinical need for most people – ask what is available before paying.' },
    ],
    related: ['hearing-loss', 'hearing-rehabilitation', 'hearing-treatment-rehab', 'living-with-hearing-loss'],
  },
  {
    slug: 'hearing-rehabilitation',
    figure: 'hearing-pathway',
    title: 'Hearing rehabilitation',
    summary: 'Retraining the brain to use what hearing remains – classes, practice and assistive tech.',
    category: 'hearing',
    keywords: ['hearing rehab', 'auditory training', 'hearing therapy', 'rehabilitation hearing'],
    sources: ['rnid', 'entuk'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Hearing rehabilitation is structured practice: using your hearing (or your remaining hearing) in progressively harder situations, with strategies and support.',
      },
      {
        t: 'p',
        text: 'It can include group programmes, one-to-one audiology support, communication tactics, assistive devices and, increasingly, apps for auditory practice. It does not regenerate the nerve – it improves the use of what you have.',
      },
    ],
    plain: [
      { t: 'h3', text: 'What a programme may include' },
      {
        t: 'ul',
        items: [
          'Education: how hearing works, what your test means, why noise is hard.',
          'Communication tactics: repair strategies (“say that again, I missed the name”), positioning, topic management.',
          'Listening practice: structured exercises, sometimes app-based, sometimes in groups.',
          'Device optimisation: aids, loops, streamers, captioning set up properly.',
          'Tinnitus integration where both are present.',
        ],
      },
      { t: 'h3', text: 'Why practice matters' },
      {
        t: 'p',
        text: 'When input is degraded, the brain’s interpretation becomes less automatic. Practice rebuilds efficiency: you learn to use context, lips and residual sound together. It is the same principle as physiotherapy for a limb – structure, repetition, progression.',
      },
      { t: 'everyday', text: 'Homework that works: one “difficult” listening situation per week at a manageable level (a quiet café before a busy one), with a specific tactic chosen in advance and a note about what helped.' },
      { t: 'ask', items: ['Is there an NHS hearing therapy or aural rehabilitation service locally?', 'What practice do you recommend for my specific loss?', 'How should we measure whether it is working?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Auditory training shows modest benefits for speech-in-noise performance in hearing loss populations, with heterogeneity in programmes and outcomes. Communication strategy training is well established in aural rehabilitation. Post-RHS specific trials are lacking; programmes are adapted from broader hearing loss evidence, which is a reasonable extrapolation for most people.',
      },
    ],
    related: ['understanding-hearing-aids', 'background-noise', 'hearing-treatment-rehab', 'living-with-hearing-loss'],
  },
  {
    slug: 'background-noise',
    title: 'Conversations and background noise',
    summary: 'Why noise breaks conversations – and the practical fixes that restore them.',
    category: 'hearing',
    keywords: ['background noise', 'cant hear in noise', 'conversation noise', 'restaurant hearing', 'speech in noise'],
    sources: ['rnid', 'nhs-hearing-loss'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Background noise is the most common complaint after hearing changes: the words are there, but they arrive through a wall of clatter.',
      },
      {
        t: 'p',
        text: 'The fixes are environmental and behavioural: control the noise, control the position, control the group size – and use captions and written backup where they exist.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Why it is so hard' },
      {
        t: 'p',
        text: 'With two healthy ears, the brain uses timing and level differences to separate a voice from clatter. With one good ear, or damaged processing, that separation tool is reduced – so the noise competes directly with the speech.',
      },
      { t: 'h3', text: 'Before you go in' },
      {
        t: 'ul',
        items: [
          'Pick quieter venues: ask for the back room, outside seating, weekday mornings.',
          'Book and mention access needs (“a quiet table please”).',
          'Eat beforehand if the goal is conversation, not dining theatre.',
          'Take turns: one speaker at a time is easier than three.',
        ],
      },
      { t: 'h3', text: 'While you are there' },
      {
        t: 'ul',
        items: [
          'Position: good ear to the speaker, back to the kitchen, faces in light.',
          'Watch faces – lip-reading supplies what the ears miss.',
          'Ask for repeats without guilt; ask people to say names again rather than guessing.',
          'Step out for a reset when overload hits; returning is easier than pushing through to collapse.',
        ],
      },
      { t: 'h3', text: 'At work and home' },
      {
        t: 'ul',
        items: [
          'Meetings: agenda in writing, fewer people, one speaker, captions for video calls.',
          'Home: turn off the TV when talking; soft furnishings dampen echo.',
          'Speech-to-text apps on phones can transcribe live conversation – useful in hard settings.',
        ],
      },
      { t: 'everyday', text: 'The sentence that frees most people: “I hear you fine one-to-one – crowds are the problem.” It reframes the issue as the room, not the person, and usually changes how others accommodate you.' },
      { t: 'ask', items: ['Would a remote microphone or my hearing aid’s noise setting help?', 'Can I be referred for communication strategy support?', 'Are there assistive listening options for my workplace?'] },
    ],
    detail: [
      { t: 'h3', text: 'Clinical context' },
      {
        t: 'p',
        text: 'Speech-in-noise difficulty with normal quiet thresholds is described as hidden hearing loss / cochlear synaptopathy in research – an area of active study with no established clinical treatment as of this review. Post-RHS, the cause is more often straightforward (asymmetric loss, reduced binaural processing). Assessment should quantify it: speech-in-noise testing exists in NHS audiology and clarifies how much of the problem is peripheral versus central.',
      },
    ],
    related: ['single-sided-deafness', 'hearing-rehabilitation', 'living-with-hearing-loss', 'captions-and-speech-recognition'],
  },
  {
    slug: 'locating-sounds',
    title: 'Difficulty locating where sounds come from',
    summary: 'Why direction sense falters with one working ear, and how to compensate safely.',
    category: 'hearing',
    keywords: ['sound localization', 'cant tell where sound', 'direction hearing', 'cant locate sound'],
    sources: ['rnid'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Your brain calculates sound direction by comparing timing and volume between two ears. Lose one side and that calculation degrades – especially left/right and behind you.',
      },
      {
        t: 'p',
        text: 'Compensation is mostly visual and habit-based: turning your head, checking mirrors, rearranging where you stand or sit. Safety changes (traffic, alarms) are the priority.',
      },
    ],
    plain: [
      { t: 'h3', text: 'What changes' },
      {
        t: 'ul',
        items: [
          'Left-right errors are common, particularly for similar-sounding sources.',
          'Sounds behind you may seem to come from the deaf side or from ahead.',
          'Distance judgement gets vaguer.',
          'In quiet with visual cues, you compensate automatically; in the dark or in crowds, gaps appear.',
        ],
      },
      { t: 'h3', text: 'Safety first' },
      {
        t: 'ul',
        items: [
          'Roads: assume you will not hear traffic from the affected side – look, and consider crossing with your good ear to the traffic.',
          'Cycling: same rule; bright clothing and lights help others, mirrors help you.',
          'Alarms: visual or bed-shaking alarms rather than sound-only.',
          'Work with machinery: position yourself so the danger zone is on your hearing side.',
        ],
      },
      { t: 'h3', text: 'Everyday compensation' },
      {
        t: 'ul',
        items: [
          'Turn your head deliberately toward sounds of interest – scanning replaces the lost automatic comparison.',
          'Use eyes: keep the room in view; sit where you can see entrances.',
          'Ask people to get your attention by name before speaking from behind.',
          'Apps can alert you to doorbells, alarms and baby cries via vibration or flashing.',
        ],
      },
      { t: 'everyday', text: 'Test yourself once in a safe environment (a quiet room, someone walking around you) to learn your error pattern. Knowing you reliably misjudge “behind on the left” lets you build the habit of checking there.' },
      { t: 'ask', items: ['Should I have formal localisation or spatial hearing testing?', 'Are there alerting devices you would recommend?', 'Do I need advice for driving or operating machinery?'] },
    ],
    detail: [
      { t: 'h3', text: 'Why compensation works at all' },
      {
        t: 'p',
        text: 'Localisation relies on interaural time differences (low frequencies) and interaural level differences (high frequencies), plus spectral cues from the pinna. With one ear, level-difference cues vanish and head-shadow effects dominate; the brain can learn to use residual monaural and spectral information plus eye-head coordination, which is why some functional recovery of “where is that?” happens with experience – but never fully to two-eared levels.',
      },
      { t: 'note', text: 'Evidence status: training can improve performance in spatial tasks for some listeners; magnitude varies and complete restoration is not expected.' },
    ],
    related: ['single-sided-deafness', 'balance-fall-prevention', 'living-with-single-sided-deafness'],
  },
  {
    slug: 'sleep-with-tinnitus',
    title: 'Sleep difficulties caused by tinnitus',
    summary: 'Night-time sound strategies and routines that get you off the tinnitus-sleep merry-go-round.',
    category: 'hearing',
    keywords: ['tinnitus sleep', 'cant sleep ringing', 'night tinnitus', 'sleep noise'],
    sources: ['bta', 'nhs-insomnia', 'nhs-tinnitus'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Tinnitus feels loudest at night because there is nothing else to hear. The fix is to make sure there is always something else to hear – and to stop monitoring it in the dark.',
      },
      {
        t: 'p',
        text: 'Layered approaches work best: bedtime sound, a wind-down routine, treating any pain or anxiety, and daytime habits that reduce night-time arousal.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Set up the night' },
      {
        t: 'ol',
        items: [
          'Choose your sound source before lights out: pillow speaker, small radio, phone app with a sleep timer (rain, waves, static – avoid music with lyrics if it engages your brain).',
          'Volume: just loud enough that it is clearly audible, not loud enough to mask everything – you want attention off the tinnitus, not a new loud noise.',
          'Position: good ear up if you listen for the room; comfortable position that avoids neck strain.',
          'If lying still makes it worse, read (paper or dim screen) until sleepy rather than white-knuckling in bed.',
        ],
      },
      { t: 'h3', text: 'The daytime groundwork' },
      {
        t: 'ul',
        items: [
          'Keep background sound going through the evening – silence before bed primes the contrast.',
          'Caffeine after midday and alcohol close to bedtime both fragment sleep for many people.',
          'Exercise earlier in the day; evening movement raises arousal.',
          'Worry time earlier: write tomorrow’s concerns down at 8pm, not at 1am.',
        ],
      },
      { t: 'why', text: 'The brain checks for threat in quiet: “is it still there? Is it louder?” Sound gives it something neutral to process, and the checking loop loses its object. Sleep then comes from reduced arousal, not from exhausting yourself fighting the sound.' },
      { t: 'everyday', text: 'Expect a fortnight of consistency before judging the approach. If sleep remains broken after that with persistent tinnitus, ask for CBT for insomnia – it has the strongest evidence of any insomnia treatment.' },
      { t: 'ask', items: ['Can I be assessed for CBT for insomnia?', 'Should anything else – pain, anxiety, medication – be reviewed for my sleep?', 'Are my hearing aids able to provide night-time sound?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Sound enrichment at or just above the tinnitus percept is widely used and reduces night-time contrast; comparative trials are limited but harms are negligible. CBT-I outperforms sleep hygiene alone in guideline reviews. Sedating antihistamines and “OTC sleep aids” are discouraged as routine solutions because of tolerance, next-day effects and limited long-term evidence.',
      },
      { t: 'note', text: 'If sleep loss persists beyond a few weeks, it stops being a symptom and becomes a driver of every other problem – fatigue, mood, pain sensitivity. Treat it as a priority in its own right.' },
    ],
    related: ['managing-constant-tinnitus', 'sleep-disruption', 'fatigue-and-stamina', 'anxiety'],
  },
  {
    slug: 'vestibular-rehabilitation-exercises',
    figure: 'balance-system',
    title: 'Retraining your balance',
    summary: 'What vestibular exercises involve, how to do them safely, and when to get guidance.',
    category: 'balance',
    keywords: ['vestibular exercises', 'balance exercises', 'dizziness exercises', 'vrt', 'retrain balance'],
    sources: ['nhs-balance-problems', 'nhs-vertigo'],
    reviewed: R,
    urgent:
      'Start exercises only when your doctor or physiotherapist confirms they are appropriate for you. If exercises trigger severe vomiting, new neurological symptoms, or you fall: stop and seek advice.',
    quick: [
      {
        t: 'p',
        text: 'Vestibular exercises deliberately provoke mild, controlled dizziness so the brain learns to trust the balance signals it has. They are the closest thing to treatment for ongoing unsteadiness.',
      },
      {
        t: 'p',
        text: 'They are simple but specific: head movements, gaze stability, balance stances – done regularly for weeks. Guidance from a physiotherapist sets the right level; too easy does nothing, too aggressive puts you off (or on the floor).',
      },
    ],
    plain: [
      { t: 'h3', text: 'The principles' },
      {
        t: 'ul',
        items: [
          '**Gaze stability:** hold focus on a target while moving your head side to side or up and down – slow at first, speed up as it tolerates.',
          '**Habituation:** repeat movements that trigger symptoms (within safe limits) so the response fades.',
          '**Balance practice:** stance work – feet together, tandem (heel-to-toe), eventually on softer surfaces with eyes open then closed as advised.',
          '**Walking practice:** head turns while walking, varied speeds, eventually crowded environments.',
        ],
      },
      { t: 'h3', text: 'Doing it safely' },
      {
        t: 'ol',
        items: [
          'Clear the space: no loose rugs, a chair or counter within reach.',
          'Do exercises near support; have someone nearby early on.',
          'Mild-to-moderate symptom increase during exercises is expected; severe or prolonged worsening is not – stop and check with your therapist.',
          'Little and often beats one long session: 5–10 minutes, two to three times daily is typical.',
          'Track progress weekly (how long you can hold a stance, how far you can turn your head) rather than daily – good days and bad days confuse the picture.',
        ],
      },
      { t: 'why', text: 'After one ear gives different information, the brain stops trusting it and leans on vision and touch. Exercises remove some of that backup on purpose, forcing recalibration – which is why they provoke symptoms before they help.' },
      { t: 'everyday', text: 'Habit stacking works: gaze stability while the kettle boils; stance work while brushing teeth; head turns while waiting for the microwave. Consistency beats duration.' },
      { t: 'ask', items: ['Which exercises are right for my stage?', 'How often and how long?', 'When should I reassess if I am not improving?', 'Is it safe for me to drive while doing these?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence' },
      {
        t: 'p',
        text: 'Vestibular rehabilitation is supported by multiple randomised trials in unilateral vestibular hypofunction for reducing dizziness and improving balance, with programme design (gaze stabilisation vs habituation vs balance training) tailored to the deficit. In post-viral recovery, earlier commencement is generally encouraged once acute severe symptoms allow. Specific trials in RHS populations are limited – extrapolation from broader vestibular evidence is standard clinical practice.',
      },
      { t: 'note', text: 'Falls risk: if unsteadiness is significant, do not begin unsupported balance work. Ask for a physiotherapy assessment first – it is quicker than a fall.' },
    ],
    related: ['balance-difficulties', 'vertigo', 'balance-fall-prevention', 'dizziness'],
  },
  {
    slug: 'balance-fall-prevention',
    title: 'Balance problems and fall prevention',
    summary: 'Home changes, strength, vision and honest risk assessment to keep you steady.',
    category: 'balance',
    keywords: ['falls', 'fall prevention', 'unsteady home safety', 'tripping'],
    sources: ['nhs-balance-problems'],
    reviewed: R,
    quick: [
      {
        t: 'p',
        text: 'Falls risk rises when balance, vision, strength and medication all pull in the wrong direction. Most home safety gains are cheap and immediate.',
      },
      {
        t: 'p',
        text: 'Fix the environment first, review the medication second, rebuild strength and balance third – and ask for a falls assessment rather than waiting for the first fall.',
      },
    ],
    plain: [
      { t: 'h3', text: 'Home audit (an hour, top to bottom)' },
      {
        t: 'ul',
        items: [
          'Rugs: non-slip backing or remove. Cables: taped down or routed away.',
          'Lighting: night lights between bed and toilet; light switches accessible; motion lights on stairs.',
          'Bath: non-slip mat, grab rail, consider a shower chair if standing is hard.',
          'Stairs: handrails both sides where possible, contrasting strips on step edges.',
          'Reach: keep daily items at waist-to-shoulder height; use a sturdy step stool with a rail, not a chair.',
          'Footwear: well-fitting, grippy soles; avoid slippers that slip off.',
        ],
      },
      { t: 'h3', text: 'Body and medication' },
      {
        t: 'ul',
        items: [
          'Leg strength and balance training (with physio guidance) – the strongest modifiable factor.',
          'Vision check: current glasses, cataracts, depth perception.',
          'Medication review with pharmacist: blood pressure tablets, sedatives and anything causing dizziness interact badly with balance loss.',
          'Hydration and prompt treatment of any urinary or other infection (confusion + unsteadiness in older adults is a classic pair).',
        ],
      },
      { t: 'h3', text: 'Planning for the moment of a wobble' },
      {
        t: 'ul',
        items: [
          'Learn the safe way to fall: aim for soft surfaces, protect the head, do not break the fall rigidly with an outstretched wrist (physio can teach this).',
          'Wear a personal alarm or use a smartwatch fall detection if you live alone.',
          'Keep a phone on you at home – not on a shelf three rooms away.',
        ],
      },
      { t: 'everyday', text: 'A “two-hand rule” on stairs and a “one-hand free” rule when carrying things down changes risk more than any supplement. And if you feel a fall coming: lower yourself deliberately rather than fighting it.' },
      { t: 'ask', items: ['Can I have a falls risk assessment?', 'Would physiotherapy help my strength and balance?', 'Could any of my medicines be making me unsteady?'] },
    ],
    detail: [
      { t: 'h3', text: 'Evidence notes' },
      {
        t: 'p',
        text: 'Falls prevention evidence strongly supports exercise and strength/balance programmes (multifactorial assessment plus intervention reduces fall rates in at-risk groups), home hazard modification where hazards are identified, medication review, and vision assessment. Personal alarms reduce time on the floor after a fall, which matters clinically (hours on the floor predict complications).',
      },
    ],
    related: ['balance-difficulties', 'vestibular-rehabilitation-exercises', 'fatigue-and-stamina'],
  },
];
