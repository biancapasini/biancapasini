/* mirr-app.jsx, navigation shell, tab bar, sheets, scaling stage, presenter */

// Tweakable coach persona — one source of truth, persisted so the avatar “sticks”
// across every surface (chat, home, insights, journey, onboarding) and across reloads.
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "coachName": "Mira",
  "coachTagline": "your emotional coach",
  "avatarStyle": "warm",
  "avatarColor": "#F5A623",
  "coachTone": "warm"
}/*EDITMODE-END*/;

const AVATAR_STYLES = [
  { value:'warm', label:'Warm face' },
  { value:'orb', label:'Orb' },
  { value:'bloom', label:'Bloom' },
  { value:'monogram', label:'Monogram' },
];
const AVATAR_COLORS = ['#F5A623','#DA7A4E','#D98495','#8FA97E','#7C9BB8','#A88BB6'];

function CoachPersonaTweaks({ tw, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      {/* live persona preview — what “sticks” everywhere */}
      <div style={{ display:'flex', alignItems:'center', gap:11, padding:'12px 12px', borderRadius:12,
        background:'rgba(255,255,255,.55)', border:'.5px solid rgba(0,0,0,.08)' }}>
        <CoachAvatar size={46} glow style={tw.avatarStyle} color={tw.avatarColor} name={tw.coachName} />
        <div style={{ minWidth:0 }}>
          <div style={{ fontWeight:600, fontSize:13, color:'#29261b', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{tw.coachName || 'Mira'}</div>
          <div style={{ fontSize:11, color:'rgba(41,38,27,.55)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{tw.coachTagline || 'your emotional coach'}</div>
        </div>
      </div>

      <TweakSection label="Persona" />
      <TweakText label="Name" value={tw.coachName} placeholder="Mira"
                 onChange={(v)=>setTweak('coachName', v)} />
      <TweakText label="Tagline" value={tw.coachTagline} placeholder="your emotional coach"
                 onChange={(v)=>setTweak('coachTagline', v)} />

      <TweakSection label="Avatar" />
      <TweakSelect label="Style" value={tw.avatarStyle} options={AVATAR_STYLES}
                   onChange={(v)=>setTweak('avatarStyle', v)} />
      <TweakColor label="Colour" value={tw.avatarColor} options={AVATAR_COLORS}
                  onChange={(v)=>setTweak('avatarColor', v)} />

      <TweakSection label="Voice" />
      <TweakRadio label="Tone" value={tw.coachTone} options={['warm','direct','playful']}
                  onChange={(v)=>setTweak('coachTone', v)} />
    </TweaksPanel>
  );
}

const TABS = [
  { id:'home', label:'Home', icon:'home' },
  { id:'insights', label:'Insights', icon:'insights' },
  { id:'coach', label:'Coach', icon:'coach' },
  { id:'journey', label:'Journey', icon:'score' },
];

function TabBar({ tab, onTab }) {
  return (
    <div style={{ position:'absolute', left:0, right:0, bottom:0, zIndex:40, paddingBottom:24, paddingTop:8,
      background:'linear-gradient(180deg, rgba(250,250,249,0) 0%, rgba(250,250,249,.92) 28%, #FAFAF9 50%)' }}>
      <div style={{ display:'flex', justifyContent:'space-around', alignItems:'center', padding:'0 14px' }}>
        {TABS.map(t => {
          const active = tab === t.id;
          return (
            <button key={t.id} onClick={()=>onTab(t.id)} style={{ border:'none', background:'transparent', cursor:'pointer',
              display:'flex', flexDirection:'column', alignItems:'center', gap:4, padding:'6px 14px', position:'relative' }}>
              <Icon name={t.icon} size={25} color={active ? T.amberDeep : T.stone} stroke={active?2.2:1.9} />
              <span style={{ fontSize:11, fontWeight:700, color: active ? T.ink : T.stone, fontFamily:T.sans }}>{t.label}</span>
              {active && <span style={{ position:'absolute', bottom:-3, width:5, height:5, borderRadius:'50%', background:T.amberDeep }} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StateSheet() {
  const cur = ANS.sympathetic;
  return (
    <div>
      <StatePill state="sympathetic" big />
      <div style={{ fontFamily:T.serif, fontSize:21, lineHeight:1.4, marginTop:14, color:T.ink }}>{cur.blurb}</div>
      <SectionLabel style={{ marginTop:22, marginBottom:12 }}>The four states</SectionLabel>
      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {Object.values(ANS).map(s => (
          <div key={s.label} style={{ display:'flex', alignItems:'center', gap:12 }}>
            <span style={{ width:11, height:11, borderRadius:'50%', background:s.color, flexShrink:0 }} />
            <div><b style={{ fontSize:14.5 }}>{s.label}</b> <span style={{ fontSize:13, color:T.inkSoft }}>{s.blurb}</span></div>
          </div>
        ))}
      </div>
      <div style={{ fontSize:12, color:T.stone, marginTop:18, lineHeight:1.45 }}>Translated from the science (polyvagal theory) into plain language. No medical labels.</div>
    </div>
  );
}

function HypothesisSheet() {
  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', gap:8 }}><Icon name="sparkle" size={18} color={T.amberDeep} /><SectionLabel style={{ color:T.amberDeep }}>Hypothesis · forming</SectionLabel></div>
      <div style={{ fontFamily:T.serif, fontSize:22, lineHeight:1.35, marginTop:12 }}>{HYPOTHESIS.text}</div>
      <div style={{ fontSize:14.5, color:T.inkSoft, marginTop:14, lineHeight:1.5 }}>
        mirr never surfaces a guess. When the next unplanned call lands, you’ll get a single one-tap nudge, your answer either confirms this or rules it out. Until then it stays silent.
      </div>
      <Card tone="cream" style={{ marginTop:16, display:'flex', gap:11, alignItems:'center' }}>
        <NudgeGlyph size={32} />
        <div style={{ fontSize:13.5, color:T.ink, lineHeight:1.35 }}>“That call came out of nowhere, how did it land?”</div>
      </Card>
      <div style={{ fontSize:12.5, color:T.stone, marginTop:14 }}>{HYPOTHESIS.eta}</div>
    </div>
  );
}

function ChatSheet() {
  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
        <NudgeGlyph size={34} /><div style={{ fontFamily:T.serif, fontSize:20, fontWeight:600 }}>Ask your coach</div>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        <div style={{ alignSelf:'flex-start', maxWidth:'82%', background:T.sand, borderRadius:'16px 16px 16px 5px', padding:'11px 14px', fontSize:14, color:T.ink, lineHeight:1.4 }}>
          Hi Bia, ask me anything about a pattern or a suggestion.
        </div>
        <div style={{ alignSelf:'flex-end', maxWidth:'82%', background:T.ink, color:T.cream, borderRadius:'16px 16px 5px 16px', padding:'11px 14px', fontSize:14, lineHeight:1.4 }}>
          Why do board meetings hit me harder than the CFO 1:1?
        </div>
        <div style={{ alignSelf:'flex-start', maxWidth:'82%', background:T.sand, borderRadius:'16px 16px 16px 5px', padding:'11px 14px', fontSize:14, color:T.inkSoft, lineHeight:1.4, fontStyle:'italic' }}>
          Live conversational coaching arrives in V2, powered by your own pattern history.
        </div>
      </div>
      <div style={{ display:'flex', gap:8, marginTop:16, alignItems:'center', opacity:.6 }}>
        <div style={{ flex:1, padding:'12px 14px', borderRadius:999, background:'rgba(26,24,20,.05)', fontSize:14, color:T.stone }}>Message…</div>
        <span style={{ width:42, height:42, borderRadius:'50%', background:T.amber, display:'grid', placeItems:'center' }}><Icon name="arrowR" size={20} color={T.cream} /></span>
      </div>
    </div>
  );
}

function App() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  // sync persona into globals BEFORE children render, so every CoachAvatar /
  // COACH.name reference this frame reflects the current tweak values.
  COACH.name = (tw.coachName && tw.coachName.trim()) || 'Mira';
  COACH.tagline = (tw.coachTagline && tw.coachTagline.trim()) || 'your emotional coach';
  window.COACH_CFG = { style: tw.avatarStyle, color: tw.avatarColor, tone: tw.coachTone };

  const [phase, setPhase] = React.useState('flow');      // flow | main
  const [flowScreen, setFlowScreen] = React.useState('welcome');
  const [tab, setTab] = React.useState('home');
  const [stack, setStack] = React.useState([]);          // pushed screens
  const [sheet, setSheet] = React.useState(null);
  const [nudge, setNudge] = React.useState(null);   // null | variant key
  const deviceRef = React.useRef(null);
  const [prefs, setPrefs] = React.useState({ preEvent:true, nudges:true, reinforce:true, morning:true, cap:2, siri:true, focus:true });

  const nav = React.useMemo(() => ({
    go: (s) => { setPhase('flow'); setFlowScreen(s); setStack([]); setSheet(null); setNudge(false); },
    tab: (t) => { setPhase('main'); setTab(t); setStack([]); setSheet(null); },
    push: (name, param) => setStack(s => [...s, { name, param }]),
    pop: () => setStack(s => s.slice(0, -1)),
    popTo: (t) => { setStack([]); setTab(t); setPhase('main'); },
    sheet: (n) => setSheet(n),
  }), []);

  // shake the device via the DOM so we never remount the React subtree
  const buzz = React.useCallback(() => {
    const el = deviceRef.current; if (!el) return;
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'mirrShake .5s ease';
  }, []);
  const openNudge = (v='board') => { setNudge(typeof v === 'string' ? v : 'board'); };

  // ── scaling ──
  React.useEffect(() => {
    const wrap = document.getElementById('scaleWrap');
    const fit = () => {
      const presenterH = (document.getElementById('presenter')||{}).offsetHeight || 64;
      const availH = window.innerHeight - presenterH - 56;
      const availW = window.innerWidth - 32;
      const s = Math.min(availH / 874, availW / 402, 1.06);
      wrap.style.transform = `scale(${s})`;
    };
    fit(); window.addEventListener('resize', fit);
    const t = setTimeout(fit, 200);
    return () => { window.removeEventListener('resize', fit); clearTimeout(t); };
  }, []);

  const top = stack[stack.length - 1];
  const darkDevice = !!nudge || (top && (top.name === 'breathing' || top.name === 'scan'));

  // tab root
  const renderTab = () => {
    if (tab === 'home') return <Home nav={nav} onNudge={openNudge} />;
    if (tab === 'insights') return <Insights nav={nav} />;
    if (tab === 'coach') return <Coach nav={nav} />;
    if (tab === 'journey') return <Journey nav={nav} />;
    if (tab === 'settings') return <Settings nav={nav} prefs={prefs} setPrefs={setPrefs} />;
    return null;
  };
  const renderPush = (p) => {
    if (p.name === 'pattern') return <PatternDetail nav={nav} id={p.param} />;
    if (p.name === 'preEvent') return <PreEvent nav={nav} />;
    if (p.name === 'breathing') return <Breathing nav={nav} />;
    if (p.name === 'chat') return <ChatCoach nav={nav} />;
    if (p.name === 'activity') return <ActivityScreen nav={nav} id={p.param} />;
    if (p.name === 'calendar') return <CalendarScreen nav={nav} />;
    return null;
  };

  let body;
  if (phase === 'flow') {
    body = flowScreen === 'welcome' ? <Welcome nav={nav} />
      : flowScreen === 'connect' ? <Connect nav={nav} />
      : flowScreen === 'profile' ? <Profile nav={nav} />
      : flowScreen === 'firstInsight' ? <FirstInsight nav={nav} />
      : <MorningBrief nav={nav} />;
  } else {
    const showTabBar = stack.length === 0;
    const showFab = stack.length === 0 && tab !== 'settings' && tab !== 'coach';
    body = (
      <div style={{ height:'100%', position:'relative' }}>
        <div style={{ height:'100%' }}>{renderTab()}</div>
        {stack.map((p, i) => (
          <div key={i} style={{ position:'absolute', inset:0, zIndex:20+i, background:T.paper,
            animation:'mirrSlideRight .32s cubic-bezier(.2,.8,.25,1) both' }}>{renderPush(p)}</div>
        ))}
        {showFab && <CoachFab onClick={()=>nav.push('chat')} />}
        {showTabBar && <TabBar tab={tab} onTab={nav.tab} />}
      </div>
    );
  }

  return (
    <>
      <div ref={deviceRef}>
        <IOSDevice dark={darkDevice}>
          <div style={{ height:'100%', position:'relative', overflow:'hidden', background:T.paper }}>
            {body}
            <Sheet open={sheet==='state'} onClose={()=>setSheet(null)}><StateSheet /></Sheet>
            <Sheet open={sheet==='hypothesis'} onClose={()=>setSheet(null)}><HypothesisSheet /></Sheet>
            <Sheet open={sheet==='chat'} onClose={()=>setSheet(null)}><ChatSheet /></Sheet>
            <PointsToast />
            {nudge && <NudgeExperience variantKey={nudge} nav={nav} onClose={()=>setNudge(null)} onBuzz={buzz} />}
          </div>
        </IOSDevice>
      </div>
      {ReactDOM.createPortal(<Presenter nav={nav} openNudge={openNudge} />, document.getElementById('presenter'))}
      {/* portal to body so position:fixed escapes the scaled #scaleWrap transform */}
      {ReactDOM.createPortal(<CoachPersonaTweaks tw={tw} setTweak={setTweak} />, document.body)}
    </>
  );
}

function Presenter({ nav, openNudge }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap', justifyContent:'center', maxWidth:620 }}>
      <button className="presenter-btn" onClick={()=>openNudge('board')}>
        <span style={{ display:'grid', placeItems:'center', width:18, height:18, borderRadius:'50%', background:T.amber }}><Icon name="play" size={11} color="#20160A" /></span>
        Trigger the live nudge
      </button>
      <div className="presenter-hint">
        Custom sound + haptic, then a one-tap reply that <i>is</i> the intervention. More notifications:&nbsp;
        <a onClick={()=>openNudge('focusGame')} style={{ color:T.ink, fontWeight:700, cursor:'pointer', textDecoration:'underline' }}>Focus game</a><span className="pmuted"> · </span>
        <a onClick={()=>openNudge('calendar')} style={{ color:T.ink, fontWeight:700, cursor:'pointer', textDecoration:'underline' }}>Calendar</a><span className="pmuted"> · </span>
        <a onClick={()=>openNudge('points')} style={{ color:T.ink, fontWeight:700, cursor:'pointer', textDecoration:'underline' }}>Points</a>
        <br />
        Jump to:&nbsp;
        <a onClick={()=>nav.go('welcome')} style={{ color:T.ink, fontWeight:700, cursor:'pointer', textDecoration:'underline' }}>Onboarding</a><span className="pmuted"> · </span>
        <a onClick={()=>nav.go('morning')} style={{ color:T.ink, fontWeight:700, cursor:'pointer', textDecoration:'underline' }}>Morning</a><span className="pmuted"> · </span>
        <a onClick={()=>nav.tab('home')} style={{ color:T.ink, fontWeight:700, cursor:'pointer', textDecoration:'underline' }}>Home</a><span className="pmuted"> · </span>
        <a onClick={()=>{ nav.tab('home'); setTimeout(()=>nav.push('calendar'),30); }} style={{ color:T.ink, fontWeight:700, cursor:'pointer', textDecoration:'underline' }}>Calendar</a>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
