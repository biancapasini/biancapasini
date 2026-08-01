/* mirr-data.jsx, design tokens + seed data for the mirr.to V1 prototype */

const T = {
  // amber accent
  amber:    '#F5A623',
  amberDeep:'#D4891A',
  amberSoft:'#FFC85C',
  // ── surface levels (formalized architecture, light) ──
  paper:    '#FBF8F1',   // L0 true background
  creamCard:'#FFFFFF',   // L1 elevated card
  peach:    '#F7EFE0',   // L2 secondary elevated
  sand:     '#F3E7CF',   // L2 alt
  cream:    '#FFF4E0',   // warm tint / text on dark-ink CTAs
  overlay:  '#FDF6E9',   // L3 overlay layer (sheets)
  // ink
  ink:      '#1A1814',
  inkSoft:  '#3D3A34',
  stone:    '#6B6358',
  // depth via border + luminance, not shadow
  line:     'rgba(26,24,20,0.10)',
  lineSoft: 'rgba(26,24,20,0.06)',
  // functional / polyvagal
  green:    '#4C8759',
  greenSoft:'rgba(76,135,89,0.14)',
  red:      '#B23A2E',
  redSoft:  'rgba(178,58,46,0.13)',
  blue:     '#5D7DA3',
  blueSoft: 'rgba(93,125,163,0.14)',
  plum:     '#7C64A0',
  plumSoft: 'rgba(124,100,160,0.14)',
  // type — Syne headers, Inter Tight body, DM Mono numerals (kept)
  serif: '"Syne", system-ui, sans-serif',
  sans:  '"Inter Tight", system-ui, sans-serif',
  mono:  '"DM Mono", monospace',
};

// polyvagal state map: api enum -> display
const ANS = {
  ventral_vagal: { label: 'Regulated', color: T.green, soft: T.greenSoft, blurb: 'Calm and connected. Your nervous system feels safe, the state where you do your best thinking.' },
  sympathetic:   { label: 'Alert',     color: T.amberDeep, soft: '#FBE3BE', blurb: 'Activated and mobilised. Useful in short bursts, costly if it lingers. Your body is bracing.' },
  dorsal_vagal:  { label: 'Withdrawn', color: T.blue, soft: T.blueSoft, blurb: 'Conserving energy and pulling inward. A sign you may be depleted, time to recover, not push.' },
  transitioning: { label: 'Shifting',  color: T.plum, soft: T.plumSoft, blurb: 'Moving between states. Your body is recalibrating right now.' },
};

// root-cause taxonomy: enum -> display label + plain explanation
const ROOT_CAUSE = {
  anticipatory_threat:      { label: 'Anticipatory Threat', color: T.plum,  blurb: 'Your body starts responding to an event before it begins, predicting the stress from past experience (Barrett, 2017).' },
  cognitive_load_cascade:   { label: 'Cognitive Load',      color: T.amberDeep, blurb: 'Too much to hold at once. Working memory overloads and your system tips into strain (Sweller, 1988).' },
  authority_neuroception:   { label: 'Authority Response',  color: T.red,   blurb: 'The presence of a senior figure is read by your nervous system as higher stakes (Porges, 1994).' },
  compound_attendee_effect: { label: 'Social Complexity',   color: T.blue,  blurb: 'More people, more signals to track. Group dynamics raise the physiological cost.' },
  temporal_depletion:       { label: 'Time Pressure',       color: T.amberDeep, blurb: 'Late in the day your reserves are lower, so the same event lands harder.' },
  flow_state:               { label: 'Flow',                color: T.green, blurb: 'Deep, absorbing work in a regulated state, where your HRV actually rises.' },
};

const USER = { name: 'Bia', baseline: 64, restingHr: 58 };

// today's calendar
const EVENTS = [
  { id:'e1', time:'09:00', title:'Team standup',        type:'standup',   attendees:6, status:'past',    hrv:62, delta:-2,  feel:'Barely touched you' },
  { id:'e2', time:'11:30', title:'1:1 with the CFO',     type:'one_on_one',attendees:2, status:'past',    hrv:50, delta:-14, patternId:'p3', authority:true, feel:'Left you tense' },
  { id:'e3', time:'14:00', title:'Board meeting',        type:'board',     attendees:9, status:'next',    hrv:null, delta:-17, patternId:'p1', highStakes:true, feel:'Usually your hardest hour' },
  { id:'e4', time:'16:30', title:'Deep work block',      type:'deep_work', attendees:1, status:'future',  hrv:null, delta:9,  patternId:'p4', feel:'Where you find your flow' },
];

// detected patterns (insights feed)
const PATTERNS = [
  { id:'p1', name:'Board meetings', event:'board', delta:-17, confidence:86, level:'strong', n:6, rootCause:'anticipatory_threat', lastSeen:'2 days ago', preActivation:true,
    history:[{d:'Apr 2', hrv:-19},{d:'Mar 25', hrv:-16},{d:'Mar 11', hrv:-18},{d:'Feb 26', hrv:-15},{d:'Feb 12', hrv:-17}] },
  { id:'p4', name:'Afternoon deep work', event:'deep_work', delta:9, confidence:91, level:'strong', n:7, rootCause:'flow_state', lastSeen:'yesterday', positive:true,
    history:[{d:'Apr 4', hrv:11},{d:'Apr 1', hrv:8},{d:'Mar 28', hrv:10},{d:'Mar 24', hrv:7},{d:'Mar 20', hrv:9}] },
  { id:'p3', name:'1:1 with the CFO', event:'one_on_one', delta:-14, confidence:76, level:'strong', n:5, rootCause:'authority_neuroception', lastSeen:'today',
    history:[{d:'today', hrv:-14},{d:'Mar 27', hrv:-13},{d:'Mar 13', hrv:-15},{d:'Feb 28', hrv:-12},{d:'Feb 14', hrv:-16}] },
  { id:'p2', name:'Back-to-back leadership blocks', event:'leadership', delta:-11, confidence:68, level:'surfaced', n:4, rootCause:'cognitive_load_cascade', lastSeen:'4 days ago',
    history:[{d:'Apr 1', hrv:-12},{d:'Mar 26', hrv:-10},{d:'Mar 18', hrv:-11},{d:'Mar 5', hrv:-9}] },
  { id:'p5', name:'Late finance reviews', event:'finance', delta:-9, confidence:55, level:'emerging', n:3, rootCause:'temporal_depletion', lastSeen:'a week ago',
    history:[{d:'Mar 29', hrv:-10},{d:'Mar 15', hrv:-8},{d:'Mar 1', hrv:-9}] },
];

// a forming hypothesis (not yet confirmed)
const HYPOTHESIS = {
  text: 'We think your HRV dips before unplanned calls. We\u2019ll ask you next time one lands to confirm.',
  eta: 'Expected in ~2\u20133 days',
};

// coach if-then suggestions
const SUGGESTIONS = [
  { id:'s1', timing:'Before your next meeting', heroTag:'Board meeting · 14:00',
    iff:'a board meeting is 35 min out and your HRV is below baseline',
    then:'take 3 physiological sighs in the elevator before you walk in',
    technique:'Physiological Sigh', duration:'2 min', impact:5, effort:1, patternId:'p1', framework:'Balban et al., 2023' },
  { id:'s2', timing:'This week',
    iff:'a 1:1 with the CFO is scheduled after 3pm',
    then:'move it to the morning, when your reserves are higher',
    technique:'Calendar restructure', duration:'30 sec', impact:4, effort:2, patternId:'p3', framework:'Kleitman, 1982' },
  { id:'s3', timing:'This week',
    iff:'you finish back-to-back leadership blocks',
    then:'block 10 minutes of silence before your next call',
    technique:'Cognitive offload', duration:'10 min', impact:4, effort:1, patternId:'p2', framework:'Sweller, 1988' },
  { id:'s4', timing:'Habit building',
    iff:'you pour your morning coffee',
    then:'stack four box breaths onto it',
    technique:'Box breathing', duration:'1 min', impact:3, effort:1, framework:'Gollwitzer, 1999' },
];

// MSCI weekly scorecard
const SCORECARD = {
  weekOf: 'Week of Apr 1', overall: 71, overallDelta: 3,
  branches: [
    { key:'perceiving',   label:'Perceiving',   score:72, delta:4,  blurb:'You logged signals at the moments that mattered \u2014 your self-awareness is sharpening.', evidence:['Nudge response rate 84%','12 high-stakes events tagged'] },
    { key:'using',        label:'Using',        score:81, delta:6,  blurb:'You entered most deep-work blocks in a regulated state, letting your best thinking land.', evidence:['9 of 11 deep-work blocks in high HRV','Flow pattern confirmed'] },
    { key:'understanding',label:'Understanding',score:68, delta:3,  blurb:'Your patterns are getting clearer. Confidence across active patterns is climbing.', evidence:['5 active patterns','Avg confidence 72%'] },
    { key:'managing',     label:'Managing',     score:64, delta:-2, blurb:'Recovery after board meetings slowed this week. One technique away from turning it around.', evidence:['Mean recovery 41 min','Board-meeting dip widened'] },
  ],
  note: 'Managing dipped because three board meetings clustered mid-week. Your pre-event sighs worked on the days you used them.',
};

// the hero nudge content
const NUDGE = {
  context: 'Board meeting · 35 min',
  title: 'Your body\u2019s getting ahead of you',
  body: 'HRV just dropped 15ms, 35 minutes before your board meeting. That looks like anticipatory threat. How are you feeling right now?',
  options: [
    { id:'tense',   label:'Tense / wired',  confirms:true },
    { id:'more',    label:'More than usual',confirms:true },
    { id:'nothing', label:'Nothing notable',confirms:false },
    { id:'other',   label:'Something else',  confirms:false },
  ],
  results: {
    tense:   { headline:'Tense / wired', body:'You just named it \u2014 and naming a feeling quietly lowers amygdala activation (Torre & Lieberman, 2018). That tap was the intervention. One physiological sigh will bring your HRV back up.', confidence:'+3% confidence \u00b7 Board-meeting pattern' },
    more:    { headline:'More than usual', body:'Thank you \u2014 that confirms what your body signalled. We\u2019ll fire this nudge 10 minutes earlier next time so you have more room (Barrett, 2017).', confidence:'+3% confidence \u00b7 Board-meeting pattern' },
    nothing: { headline:'Nothing notable', body:'Good to know \u2014 your body and your sense of it don\u2019t always agree, and that gap is useful data. We\u2019ll keep watching without crying wolf.', confidence:'Logged \u00b7 pattern unchanged' },
    other:   { headline:'Something else', body:'Noted. The more you tell us, the better we read the difference between a real signal and noise.', confidence:'Logged \u00b7 we\u2019ll learn from this' },
  },
};

const MORNING = {
  sleep:'7h 12m', nremPct:24, grade:'A', verdict:'Deep recovery',
  hrvDelta:4, topEvent:'Board meeting', topEventTime:'14:00',
};

// how the body-state reads as a plain feeling, in the coach's voice
const FEELING = {
  sympathetic:   { word:'on edge',  line:'Bracing since the CFO call — and the board meeting’s in 35 minutes.', body:'Running a little hot, about 9% below your calm baseline.' },
  ventral_vagal: { word:'steady',   line:'You’re grounded right now. This is the state where your best thinking happens, a good moment for something that matters.', body:'Comfortably above your calm baseline.' },
  dorsal_vagal:  { word:'drained',  line:'Your body’s pulling inward to conserve. That’s not weakness, it’s a signal you’re running low and recovery would serve you more than pushing.', body:'Well below baseline, your system is asking for rest.' },
  transitioning: { word:'unsettled',line:'You’re between gears right now, recalibrating. Give it a few minutes before the next demanding thing.', body:'Shifting between states.' },
};
const CURRENT_STATE = 'sympathetic';

// life-data context that grounds the chat coach
const COACH_PRIMER = `You are mirr, a warm, perceptive emotional coach living inside Bia’s app. You talk like a thoughtful human coach who knows her well, never like a data tracker or a clinician.

Style rules (important):
- Keep replies to 2–4 short sentences. No lists, no bullet points, no headings.
- Use plain emotional language (tense, on edge, drained, steady, wired, calm). Avoid jargon.
- Do NOT quote HRV numbers or technical metrics unless Bia explicitly asks to see the data.
- Reflect what she might be feeling and why, then offer one small, doable thing. Ask a gentle question when it helps.
- Be warm and direct. Sound human. Never break character or mention that you are an AI.

What you know about Bia today (Tuesday):
- Right now she seems on edge / tense. Her body has been bracing since a 1:1 with the CFO this morning.
- Her board meeting is at 14:00, historically her hardest hour. Her body tends to start bracing about 35 minutes before it even begins.
- The CFO 1:1 this morning left her tense, senior-authority situations tend to raise her stakes.
- Her afternoon deep-work block is where she reliably finds flow and recovers.
- This week her self-awareness and focus have been improving; her recovery after big meetings slipped a little.
- She slept well last night, deep and restorative.

Tools you can gently suggest when useful: a physiological sigh (two inhales, one long exhale) before high-stakes moments; box breathing; naming the feeling out loud (it genuinely takes the edge off); protecting her deep-work block; moving heavy meetings earlier in the day when she can.`;

// the coach has a name + face, for warmth
const COACH = { name: 'Mira', tagline: 'your emotional coach' };

// friendly mood palette for the "how today's landing" balls
const MOODS = {
  calm:  { color:'#4C8759', soft:'rgba(76,135,89,0.14)',  word:'Calm' },
  light: { color:'#5D7DA3', soft:'rgba(93,125,163,0.14)', word:'Easy' },
  tense: { color:'#B9791C', soft:'rgba(245,166,35,0.16)', word:'Tense' },
  flow:  { color:'#7C64A0', soft:'rgba(124,100,160,0.14)',word:'Flow' },
  heavy: { color:'#B23A2E', soft:'rgba(178,58,46,0.13)',  word:'Heavy' },
};
// attach a mood to each event
EVENTS[0].mood = 'light';
EVENTS[1].mood = 'tense';
EVENTS[2].mood = 'heavy';
EVENTS[3].mood = 'flow';

// punchy onboarding stats
const HOWITWORKS = [
  { n:'100k+', l:'signals read from your body every day' },
  { n:'35 min', l:'of warning before a hard moment hits' },
  { n:'96%', l:'accuracy predicting your stress spikes' },
];

// gamified coaching trail (Duolingo-style path)
const TRAIL = [
  { id:'t1', title:'Name one feeling', sub:'Affective labelling', state:'done', icon:'heart' },
  { id:'t2', title:'Morning check-in', sub:'3-day streak', state:'done', icon:'sparkle' },
  { id:'t3', title:'Physiological sigh', sub:'Before the board meeting', state:'current', icon:'wind', action:'breathing' },
  { id:'t4', title:'Protect your flow', sub:'Guard your deep-work block', state:'locked', icon:'pulse' },
  { id:'t5', title:'Reset after pressure', sub:'10-min cooldown', state:'locked', icon:'clock' },
  { id:'t6', title:'Weekly reflection', sub:'Unlocks Sunday', state:'locked', icon:'score' },
];

// "getting to know you" macro journey (replaces the raw scorecard)
const JOURNEY = {
  knowing: 72,                 // how well mirr knows you, %
  knowingLabel: 'Getting to know you',
  daysWith: 24,
  streaks: [
    { id:'s1', big:'11', unit:'days', label:'staying ahead of your stress', icon:'sparkle', tone:'green', note:'Your longest streak yet.' },
    { id:'s2', big:'24', unit:'days', label:'mirr has been reading your signal', icon:'pulse', tone:'amber' },
    { id:'s3', big:'5', unit:'patterns', label:'learned about what moves you', icon:'insights', tone:'plum' },
  ],
  milestones: [
    { id:'m1', title:'First feeling named', date:'Day 1', done:true },
    { id:'m2', title:'Your morning rhythm learned', date:'Day 4', done:true },
    { id:'m3', title:'Board-meeting pattern confirmed', date:'Day 9', done:true },
    { id:'m4', title:'You beat your hardest hour', date:'Day 18', done:true },
    { id:'m5', title:'mirr predicts your week', date:'Day 30', done:false },
  ],
  growth: [62, 64, 63, 66, 68, 67, 70, 72],   // "knowing you" over time
  note: 'The longer we go, the sharper mirr gets. You\u2019re a few days from mirr forecasting your whole week before it starts.',
};

// quick-profile onboarding inputs (instant personalisation, no 7-day wait)
const TRIGGERS = ['Big meetings','Tight deadlines','Difficult people','Public speaking','Back-to-back days','Tough feedback','Saying no','Unplanned changes'];
const GOALS = ['Stay calm under pressure','Stop dreading meetings','Protect my focus','Recover faster','Read myself better'];

// the instant first insight (calendar-driven, shown during onboarding)
const FIRST_INSIGHT = {
  found: 'We already spotted something',
  headline: 'Thursday looks heavy.',
  body: 'You\u2019ve got three back-to-back leadership meetings with no gap. For most people, stress compounds across a stretch like that. Want mirr to clear you 15 minutes of breathing room before it starts?',
  stat: '3 meetings, 0 breaks',
};

// ── Focus-shift games + classic mindfulness exercises (Journey banner) ──
// Games are short (about a minute) and pull attention onto a light task —
// a proven way to interrupt a stress loop by shifting, not suppressing.
const MIND_ACTIVITIES = [
  { id:'match',   kind:'game',     title:'Pair match',      sub:'Find the pairs',        mins:'~1 min', pts:40, icon:'grid',   tone:'plum',  blurb:'Flip tiles to match calm pairs. A light memory task that pulls your mind off the loop.' },
  { id:'ground',  kind:'exercise', title:'5-4-3-2-1',       sub:'Senses grounding',      mins:'2 min',  pts:30, icon:'target', tone:'green', blurb:'Name what you can see, touch, hear, smell and taste. Anchors you back into the room.' },
  { id:'breath',  kind:'exercise', title:'Box breathing',   sub:'Follow the circle',     mins:'2 min',  pts:30, icon:'wind',   tone:'blue',  blurb:'Four counts in, hold, out, hold. Steadies your heart-rate variability fast.' },
  { id:'scan',    kind:'exercise', title:'60-sec body scan', sub:'Release the tension',  mins:'1 min',  pts:25, icon:'leaf',   tone:'amber', blurb:'A quick top-to-toe sweep, softening where you\u2019re holding stress.' },
];

// ── extra push notifications for the demo — all tie to recent feedback:
// focus games, points, and Apple-ecosystem integration ──
const NUDGE_VARIANTS = {
  board: {
    ecosystem:'Apple Watch', context:'Board meeting · 35 min',
    title:'Your body\u2019s getting ahead of you',
    body:'HRV just dropped 15ms on your Apple Watch, 35 minutes before your board meeting. That looks like anticipatory threat. How are you feeling right now?',
    kind:'reply',
  },
  focusGame: {
    ecosystem:'Focus', context:'Between meetings',
    title:'A 60-second reset?',
    body:'You\u2019ve been in back-to-back blocks. A quick focus game shifts your mind off the loop, and earns you 40 points.',
    kind:'cta', ctaLabel:'Play Pair match', ctaAction:'match',
  },
  calendar: {
    ecosystem:'Calendar', context:'Thursday · looks heavy',
    title:'Want breathing room on Thursday?',
    body:'Three leadership meetings, no gap. mirr can drop a 15-minute recovery block onto your Apple Calendar before it starts.',
    kind:'cta', ctaLabel:'Add to Calendar', ctaAction:'calendar',
  },
  points: {
    ecosystem:'Live Activity', context:'Just now',
    title:'You just hit Regulating',
    body:'That\u2019s 300 focus points, your third level. You\u2019re staying ahead of your stress more days than not.',
    kind:'cta', ctaLabel:'See your journey', ctaAction:'journey',
  },
};

Object.assign(window, { MIND_ACTIVITIES, NUDGE_VARIANTS });

Object.assign(window, { T, ANS, ROOT_CAUSE, USER, EVENTS, PATTERNS, HYPOTHESIS, SUGGESTIONS, SCORECARD, NUDGE, MORNING, FEELING, CURRENT_STATE, COACH_PRIMER, COACH, MOODS, HOWITWORKS, TRAIL, JOURNEY, TRIGGERS, GOALS, FIRST_INSIGHT });
