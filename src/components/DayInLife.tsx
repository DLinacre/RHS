'use client';

import { useState } from 'react';

interface Scenario {
  id: string;
  title: string;
  situation: string;
  hiddenEffort: string;
  whatHelps: string[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'wake-tinnitus',
    title: 'Waking after a broken night',
    situation:
      'You wake at 4am with the ringing still there – maybe louder because everything else is quiet. Going back to sleep takes an hour of lying rigid with your jaw clenched.',
    hiddenEffort:
      'The hidden effort is not “being tired” – it is spending the whole morning acting normal while your brain runs a continuous, high-attention soundtrack at full volume, and you are already out of energy before the day has started.',
    whatHelps: [
      'A consistent bedtime and wake time, even at weekends',
      'Sound masking at low level (fan, rain app) – not silence, not loud noise',
      'Telling one person what your mornings are like',
      'Saving demanding tasks for your better-energy hours',
    ],
  },
  {
    id: 'conversation-noise',
    title: 'Conversation in a noisy room',
    situation:
      'Someone is speaking to you across a busy kitchen. The words arrive, but your brain is working every syllable like a puzzle – and three people are talking over each other.',
    hiddenEffort:
      'Listening after inner-ear damage is genuine cognitive work. You are reading lips, guessing from context and filtering noise simultaneously. By the time everyone else has relaxed, you are mentally exhausted – not because you are rude or distracted, but because the processing load is real.',
    whatHelps: [
      'One person at a time, facing you, in good light',
      'Background noise down – TV off, one conversation only',
      'Asking people to repeat key points rather than everything',
      'A quiet corner in restaurants; sitting with your good ear to the speaker',
    ],
  },
  {
    id: 'tv-speech',
    title: 'Watching television',
    situation:
      'The picture is fine. The voices are mush. You keep asking “what did they say?” or turning subtitles on – or both, always both.',
    hiddenEffort:
      'Understanding speech through a loudspeaker is one of the hardest listening tasks for damaged hearing – compressed, no lip-reading, no room cues. The fatigue is disproportionate to how “relaxing” TV is supposed to be.',
    whatHelps: [
      'Subtitles or closed captions as standard – not a confession of defeat',
      'Dialogue-boost mode if your TV has it (many new models do)',
      'A soundbar or listening device positioned closer to you',
      'Sitting on the same side as your better-hearing ear',
    ],
  },
  {
    id: 'concentrate-tinnitus',
    title: 'Trying to concentrate with constant tinnitus',
    situation:
      'You sit down to read one page. The ringing fills every pause between lines. You re-read the same sentence four times.',
    hiddenEffort:
      'Tinnitus hijacks attention. Every silence becomes a slot for the sound to occupy. Concentration after inner-ear inflammation problems is slower and shallower – not a character flaw, not a lack of discipline.',
    whatHelps: [
      'Low-level background sound while working (not silence)',
      'Short focus blocks (25 minutes) with real breaks',
      'Reading on paper rather than a glowing screen at night',
      'Telling colleagues/or family that your focus window is limited',
    ],
  },
  {
    id: 'walking-balance',
    title: 'Walking outside',
    situation:
      'Uneven pavement. A kerb you misjudged. Turning your head to check traffic feels like the ground moved. You hold the railing on stairs – always, without thinking.',
    hiddenEffort:
      'Balance supervision never switches off. Inner-ear damage means your brain is doing constant error-correction between what your eyes see, what your body feels and what your balance organs report – and it costs glucose, attention and nerve.',
    whatHelps: [
      'Good lighting and clear walkways at home; rails fitted',
      'Walking poles or a stick when unsteady – this is clever, not weak',
      'Avoiding busy or uneven routes when you are at your worst',
      'Vestibular rehabilitation exercises via your physiotherapy or audiology team',
    ],
  },
  {
    id: 'household-tasks',
    title: 'Everyday household jobs',
    situation:
      'Loading the dishwasher takes twice as long. Making dinner means sitting down halfway through. The floor needs sweeping and you simply cannot – today.',
    hiddenEffort:
      'Fatigue in RHS is not sleepiness – it is a nervous system running permanent repair work. Household tasks have no recovery-friendly pacing built in, so the cost of “simple” jobs accumulates invisibly until you crash.',
    whatHelps: [
      'Pacing: energy is a budget, spend it on what matters most today',
      'Sitting to prep food, shower chairs, perch stools',
      'Breaking one big job into three small ones across the day',
      'Letting others help without guilt – you would do the same for them',
    ],
  },
  {
    id: 'facial-weakness',
    title: 'Facial weakness and expressions',
    situation:
      'Your smile is lopsided. People ask if you are angry, sad or tired. You stopped smiling in photos. Drinking from a cup dribbles.',
    hiddenEffort:
      'Every laugh, grimace or raised eyebrow is computed, not spontaneous. Eating means chewing on one side, catching drips, checking nothing got stuck. Social interaction – the thing humans are built for – now costs calculation.',
    whatHelps: [
      'Facial rehabilitation exercises (neuromuscular retraining) with a specialist',
      'Eye protection: lubricant, night taping or moisture chamber if the eye does not close',
      'Photos taken angles you like; mirror practice for expressions that feel natural',
      'Telling people close to you: “the face is slow, not the feelings”',
    ],
  },
  {
    id: 'explaining-invisible',
    title: 'Explaining invisible illness',
    situation:
      '“But you look fine.” You try to explain tinnitus, fatigue, brain fog and one deaf ear in thirty seconds. The words run out. They nod politely and change the subject.',
    hiddenEffort:
      'This is emotional labour layered on top of every other effort. Invisible illness must be continuously justified. The explanation itself takes energy, and the repeated failure of others to “get it” is genuinely isolating.',
    whatHelps: [
      'A simple one-line script: “It looks fine on the outside but the nerve damage is real – it affects my hearing, balance, energy and face.”',
      'Showing someone this website – a picture beats an explanation',
      'Writing things down for doctors and family instead of saying it aloud',
      'Accepting that some people won’t fully get it – your experience is still real',
    ],
  },
  {
    id: 'appointment-explain',
    title: 'The medical appointment',
    situation:
      'You get ten minutes. Your notes are scattered across three months. You forget the worst symptom the moment the doctor asks. You leave and remember it in the car park.',
    hiddenEffort:
      'Communicating complex, fluctuating symptoms under time pressure is cognitively brutal – especially with concentration problems. The appointment exists to serve you, and you spend it managing the interaction itself.',
    whatHelps: [
      'A written list in priority order: the one thing you must not forget goes first',
      'This site’s appointment preparation tool: tick symptoms, print the summary',
      'Bringing a family member or friend to remember and advocate',
      'Asking for the plan in writing before you leave',
    ],
  },
  {
    id: 'employment',
    title: 'Working with unpredictable fatigue',
    situation:
      'Monday you perform well. Wednesday you can barely open your eyes. Your manager cannot see the difference between “lazy” and “nerve-repair crash”. Deadline season arrives.',
    hiddenEffort:
      'RHS fatigue is non-linear – good days and collapse days are not correlated with effort, which makes planning work, disclosure and performance conversations genuinely hard. Masking at work borrows against energy you do not have.',
    whatHelps: [
      'Reasonable adjustments at work: flexible hours, home working, written instructions, quiet workspace',
      'A fit note when needed; Access to Work grants for equipment and support',
      'Regular pattern reviews with your manager – not one heroic disclosure',
      'Rest before, not after, the demanding thing',
    ],
  },
];

export function DayInLife() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const active = SCENARIOS.find((s) => s.id === activeId)!;

  return (
    <div className="day-layout">
      <div className="day-tabs" role="tablist" aria-label="Everyday situations" aria-orientation="vertical">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            role="tab"
            id={`daytab-${s.id}`}
            aria-selected={activeId === s.id}
            aria-controls={`daypanel-${s.id}`}
            className="day-tab"
            onClick={() => setActiveId(s.id)}
          >
            <span className="day-tab__num" aria-hidden="true">{i + 1}</span>
            <span>{s.title}</span>
          </button>
        ))}
      </div>

      <div
        className="card day-panel"
        role="tabpanel"
        id={`daypanel-${active.id}`}
        aria-labelledby={`daytab-${active.id}`}
      >
        <h2 style={{ marginTop: 0, fontSize: '1.4rem' }}>{active.title}</h2>
        <h3 className="day-h3">The situation</h3>
        <p>{active.situation}</p>
        <h3 className="day-h3">The hidden effort</h3>
        <p>{active.hiddenEffort}</p>
        <h3 className="day-h3">What genuinely helps</h3>
        <ul>
          {active.whatHelps.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <p className="small muted" style={{ marginBottom: 0 }}>
          This is one person’s possible experience – not a script for yours. Some people with RHS
          have mild or few of these difficulties; others have more. If yours are severe, please
          speak to your GP or specialist team.
        </p>
      </div>
    </div>
  );
}
