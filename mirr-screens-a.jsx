/* mirr-screens-a.jsx, onboarding, home, morning brief */

const PAD = { paddingTop: 58, paddingBottom: 104 };

// ════════════════════════════════════════════════ ONBOARDING ════════
function Welcome({ nav }) {
  const [page, setPage] = React.useState(0);
  const pages = [
    {
      bg: T.paper, ink: T.ink,
      render: () => (
        <div style={{ height:'100%', display:'flex', flexDirection:'column', alignItems:'center', paddingTop:62 }}>
          <Wordmark size={34} color={T.amber} />
          <div style={{ fontFamily:T.sans, fontWeight:500, fontSize:15, color:T.inkSoft, marginTop:26, letterSpacing:'.2px' }}>See yourself clearly.</div>
          <div style={{ flex:1, display:'flex', alignItems:'center', width:'100%', justifyContent:'center', overflow:'hidden' }}>
            <img src={asset('assets/mirr-illustration.png')} alt="" key={page}
              style={{ width:'94%', objectFit:'contain', filter:'saturate(1.02)',
                animation:'mirrFloatIn 1s cubic-bezier(.2,.8,.25,1) both, mirrFloat 6s ease-in-out 1s infinite' }} />
          </div>
        </div>
      ),
    },
    {
      bg: T.paper, ink: T.ink,
      render: () => (
        <div style={{ height:'100%', display:'flex', flexDirection:'column', justifyContent:'center', padding:'0 34px' }}>
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:37, lineHeight:1.07, marginTop:14, textWrap:'pretty' }}>
            An AI that reads your body in real time.
          </div>
          <div style={{ fontSize:15.5, lineHeight:1.5, color:T.inkSoft, marginTop:14, maxWidth:300 }}>
            mirr fuses your heart-rate variability, sleep and recovery data into a live model of your nervous system, that predicts what makes you tick.
          </div>
          <div style={{ marginTop:26, display:'flex', flexDirection:'column', gap:10 }}>
            {HOWITWORKS.map((s,i)=>(
              <div key={i} style={{ display:'flex', alignItems:'center', gap:14, background:'rgba(26,24,20,.05)', borderRadius:16, padding:'13px 16px',
                animation:`mirrFadeUp .5s cubic-bezier(.2,.8,.3,1) ${0.15+i*0.12}s both` }}>
                <div className="mono" style={{ fontSize:24, fontWeight:600, color:T.amberDeep, minWidth:74 }}>{s.n}</div>
                <div style={{ fontSize:13.5, color:T.inkSoft, lineHeight:1.3 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      bg: T.paper, ink: T.ink,
      render: () => (
        <div style={{ height:'100%', display:'flex', flexDirection:'column', justifyContent:'center', padding:'0 34px' }}>
          <SectionLabel style={{ color:T.amberDeep }}>The point</SectionLabel>
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:39, lineHeight:1.07, marginTop:14 }}>
            We coach the moment that matters.
          </div>
          <div style={{ fontSize:15.5, lineHeight:1.5, color:T.inkSoft, marginTop:14, maxWidth:300 }}>
            A nudge before the meeting that tightens you. A name for the feeling. One small thing to do.
          </div>
          <div style={{ marginTop:28, background:'rgba(26,24,20,.06)', borderRadius:18, padding:'14px 15px', display:'flex', gap:12, alignItems:'center' }}>
            <CoachAvatar size={40} />
            <div>
              <div style={{ fontSize:13.5, fontWeight:700 }}>Your body’s getting ahead of you</div>
              <div style={{ fontSize:12.5, color:T.inkSoft, marginTop:2 }}>Board meeting in 35 min. How are you feeling?</div>
            </div>
          </div>
        </div>
      ),
    },
  ];
  const last = page === pages.length - 1;
  return (
    <div style={{ height:'100%', position:'relative', background:pages[page].bg, transition:'background .4s ease' }}>
      <div key={page} className="anim-fade" style={{ height:'100%' }}>{pages[page].render()}</div>
      {/* skip */}
      {!last && <button onClick={() => nav.go('connect')} style={{ position:'absolute', top:62, right:20, border:'none', background:'transparent',
        fontFamily:T.sans, fontSize:14, fontWeight:600, color:T.inkSoft, cursor:'pointer', zIndex:3 }}>Skip</button>}
      {/* dots + cta */}
      <div style={{ position:'absolute', left:0, right:0, bottom:46, padding:'0 28px', display:'flex', flexDirection:'column', gap:18, alignItems:'center' }}>
        <div style={{ display:'flex', gap:7 }}>
          {pages.map((_, i) => <span key={i} onClick={() => setPage(i)} style={{ width: i===page?22:8, height:8, borderRadius:999,
            background: i===page ? T.ink : 'rgba(26,24,20,.25)', transition:'all .3s ease', cursor:'pointer' }} />)}
        </div>
        <button onClick={() => last ? nav.go('connect') : setPage(page + 1)} style={{ width:'100%', padding:'16px', border:'none', cursor:'pointer',
          borderRadius:16, background:T.ink, color:T.cream, fontSize:16, fontWeight:700, fontFamily:T.sans, boxShadow:'none' }}>
          {last ? 'Connect your wearable' : 'Continue'}
        </button>
        {last && <button onClick={() => nav.go('connect')} style={{ border:'none', background:'transparent', color:T.inkSoft, fontSize:14, fontWeight:600, fontFamily:T.sans, textDecoration:'underline', cursor:'pointer' }}>I’ll do this later</button>}
      </div>
    </div>
  );
}

function Connect({ nav }) {
  const [state, setState] = React.useState('pick'); // pick | connecting | done
  const [device, setDevice] = React.useState(null);
  const devices = [
    { id:'health', name:'Apple Health', sub:'Pulls everything below in one tap', icon:'heart', primary:true, macro:true },
    { id:'oura', name:'Oura Ring', sub:'HRV, sleep, readiness', icon:'ring' },
    { id:'watch', name:'Apple Watch', sub:'Live heart rate, workouts', icon:'watch' },
    { id:'whoop', name:'WHOOP', sub:'Recovery, strain', icon:'pulse' },
    { id:'garmin', name:'Garmin', sub:'Stress, Body Battery', icon:'watch' },
    { id:'fitbit', name:'Fitbit', sub:'HRV, sleep stages', icon:'ring' },
  ];
  const healthFactors = ['Heart-rate variability','Resting heart rate','Sleep stages','Respiratory rate','Workouts','Mindful minutes'];
  const choose = (d) => { setDevice(d); setState('connecting'); setTimeout(() => setState('done'), 1700); };

  return (
    <div className="noscroll" style={{ height:'100%', background:T.paper, padding:'70px 24px 36px', display:'flex', flexDirection:'column', overflowY:'auto' }}>
      {state === 'pick' && (
        <>
          <button onClick={() => nav.go('welcome')} style={{ border:'none', background:'transparent', cursor:'pointer', marginBottom:16, marginLeft:-6, width:36 }}><Icon name="chevL" size={26} color={T.inkSoft} /></button>
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:32, lineHeight:1.1 }}>Bring in your<br />body’s data</div>
          <div style={{ fontSize:14.5, color:T.inkSoft, marginTop:10, lineHeight:1.45 }}>mirr reads from what you already wear. Your raw data stays yours.</div>

          {/* Apple Health macro card */}
          <button onClick={() => choose(devices[0])} style={{ marginTop:20, textAlign:'left', cursor:'pointer', width:'100%',
            border:`1.5px solid ${T.amber}`, background:'rgba(245,166,35,0.1)', borderRadius:20, padding:'17px 17px', fontFamily:T.sans,
            animation:'mirrPulseGlow 2.2s ease-in-out infinite' }}>
            <div style={{ display:'flex', alignItems:'center', gap:13 }}>
              <span style={{ width:46, height:46, borderRadius:13, background:T.amber, display:'grid', placeItems:'center', flexShrink:0 }}><Icon name="heart" size={24} color="#20160A" fill /></span>
              <span style={{ flex:1 }}>
                <span style={{ display:'block', fontSize:17, fontWeight:700, color:T.ink }}>Apple Health</span>
                <span style={{ display:'block', fontSize:13, color:T.stone, marginTop:1 }}>One tap pulls every signal below</span>
              </span>
              <Chip bg={T.amber} color="#20160A">Easiest</Chip>
            </div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:7, marginTop:13 }}>
              {healthFactors.map(f => <Chip key={f} bg="rgba(26,24,20,.06)" color={T.inkSoft}>{f}</Chip>)}
            </div>
          </button>

          <SectionLabel style={{ marginTop:22, marginBottom:11 }}>Or connect a device</SectionLabel>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            {devices.slice(1).map(d => (
              <button key={d.id} onClick={() => choose(d)} style={{ display:'flex', flexDirection:'column', gap:8, textAlign:'left', cursor:'pointer',
                border:`1px solid ${T.line}`, background:T.creamCard, borderRadius:16, padding:'14px 14px', fontFamily:T.sans }}>
                <span style={{ width:40, height:40, borderRadius:11, background:T.sand, display:'grid', placeItems:'center' }}><Icon name={d.icon} size={22} color={T.ink} /></span>
                <span>
                  <span style={{ display:'block', fontSize:15, fontWeight:700, color:T.ink }}>{d.name}</span>
                  <span style={{ display:'block', fontSize:12, color:T.stone, marginTop:1 }}>{d.sub}</span>
                </span>
              </button>
            ))}
          </div>
          <div style={{ fontSize:12.5, color:T.stone, textAlign:'center', lineHeight:1.5, marginTop:20 }}>We’ll ask for Health, Calendar and Notification access next, each with a reason.</div>
        </>
      )}

      {state === 'connecting' && (
        <div style={{ height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:22 }}>
          <div style={{ width:70, height:70, borderRadius:'50%', border:`4px solid ${T.line}`, borderTopColor:T.amber, animation:'mirrSpin .9s linear infinite' }} />
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:24 }}>Connecting {device.name}…</div>
          <div style={{ fontSize:14, color:T.inkSoft }}>Reading your first signal</div>
        </div>
      )}

      {state === 'done' && (
        <div className="anim-pop" style={{ height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18, textAlign:'center' }}>
          <div style={{ width:88, height:88, borderRadius:'50%', background:T.greenSoft, display:'grid', placeItems:'center' }}>
            <Icon name="check" size={48} color={T.green} stroke={2.4} />
          </div>
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:27 }}>{device.name} connected</div>
          <div style={{ fontSize:15, color:T.inkSoft, maxWidth:290, lineHeight:1.5 }}>We’re already reading you. While your baseline sharpens in the background, let’s set up what matters to you, so mirr is useful from minute one.</div>
          <button onClick={() => nav.go('profile')} style={{ marginTop:10, padding:'15px 30px', border:'none', cursor:'pointer',
            borderRadius:16, background:T.ink, color:T.cream, fontSize:15.5, fontWeight:700, fontFamily:T.sans }}>Set up what matters</button>
        </div>
      )}
    </div>
  );
}

// ── Quick profile: instant personalisation, no 7-day wait ──
function Profile({ nav }) {
  const [step, setStep] = React.useState(0); // 0 triggers, 1 goal, 2 calendar
  const [triggers, setTriggers] = React.useState([]);
  const [goal, setGoal] = React.useState(null);
  const toggle = (t) => setTriggers(ts => ts.includes(t) ? ts.filter(x=>x!==t) : [...ts, t]);

  const steps = [
    {
      label:'What tends to get to you?', hint:'Pick a few. This shapes what mirr watches for.',
      body: (
        <div style={{ display:'flex', flexWrap:'wrap', gap:9, marginTop:22 }}>
          {TRIGGERS.map(t => {
            const on = triggers.includes(t);
            return <button key={t} onClick={()=>toggle(t)} style={{ border:'none', cursor:'pointer', padding:'11px 15px', borderRadius:999,
              background: on ? T.ink : 'rgba(26,24,20,.06)', color: on ? T.cream : T.inkSoft, fontSize:14.5, fontWeight:600, fontFamily:T.sans,
              transition:'all .15s ease' }}>{t}</button>;
          })}
        </div>
      ),
      can: triggers.length > 0,
    },
    {
      label:'What would feel like a win?', hint:'mirr will coach toward this.',
      body: (
        <div style={{ display:'flex', flexDirection:'column', gap:10, marginTop:22 }}>
          {GOALS.map(g => {
            const on = goal === g;
            return <button key={g} onClick={()=>setGoal(g)} style={{ textAlign:'left', border:`1.5px solid ${on?T.amber:T.line}`, cursor:'pointer',
              background: on ? T.ink : '#fff', borderRadius:15, padding:'15px 16px', fontSize:15.5, fontWeight:700, color: on ? T.cream : T.ink, fontFamily:T.sans,
              display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              {g} {on && <Icon name="check" size={20} color={T.amberDeep} />}
            </button>;
          })}
        </div>
      ),
      can: !!goal,
    },
    {
      label:'Connect your calendar', hint:'This is where the magic starts, mirr lines your body up against your real day.',
      body: (
        <div style={{ marginTop:22 }}>
          <button onClick={()=>nav.go('firstInsight')} style={{ width:'100%', display:'flex', alignItems:'center', gap:13, cursor:'pointer',
            border:`1.5px solid ${T.amber}`, background:'rgba(245,166,35,0.1)', borderRadius:18, padding:'17px', fontFamily:T.sans }}>
            <span style={{ width:46, height:46, borderRadius:13, background:T.amber, display:'grid', placeItems:'center' }}><Icon name="cal" size={24} color="#20160A" /></span>
            <span style={{ textAlign:'left', flex:1 }}>
              <span style={{ display:'block', fontSize:16.5, fontWeight:700 }}>Google Calendar</span>
              <span style={{ display:'block', fontSize:13, color:T.stone }}>Bia’s work calendar</span>
            </span>
            <Icon name="chevR" size={20} color={T.stone} />
          </button>
          <button onClick={()=>nav.go('firstInsight')} style={{ width:'100%', display:'flex', alignItems:'center', gap:13, cursor:'pointer', marginTop:10,
            border:`1px solid ${T.line}`, background:T.creamCard, borderRadius:18, padding:'17px', fontFamily:T.sans }}>
            <span style={{ width:46, height:46, borderRadius:13, background:T.sand, display:'grid', placeItems:'center' }}><Icon name="cal" size={24} color={T.ink} /></span>
            <span style={{ textAlign:'left', flex:1 }}>
              <span style={{ display:'block', fontSize:16.5, fontWeight:700 }}>Outlook</span>
              <span style={{ display:'block', fontSize:13, color:T.stone }}>Microsoft 365</span>
            </span>
            <Icon name="chevR" size={20} color={T.stone} />
          </button>
        </div>
      ),
      can: null, // advances via card tap
    },
  ];
  const s = steps[step];

  return (
    <div className="noscroll" style={{ height:'100%', background:T.paper, padding:'66px 24px 36px', display:'flex', flexDirection:'column', overflowY:'auto' }}>
      {/* progress */}
      <div style={{ display:'flex', gap:6, marginBottom:24 }}>
        {steps.map((_,i)=><span key={i} style={{ flex:1, height:5, borderRadius:999, background: i<=step ? T.ink : 'rgba(26,24,20,.1)', transition:'background .3s ease' }} />)}
      </div>
      <SectionLabel style={{ color:T.amberDeep }}>Step {step+1} of 3</SectionLabel>
      <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:30, lineHeight:1.1, marginTop:10 }}>{s.label}</div>
      <div style={{ fontSize:14.5, color:T.inkSoft, marginTop:8, lineHeight:1.4 }}>{s.hint}</div>
      {s.body}
      <div style={{ flex:1, minHeight:18 }} />
      {s.can !== null && (
        <button disabled={!s.can} onClick={()=>setStep(step+1)} style={{ width:'100%', padding:'16px', border:'none', cursor: s.can?'pointer':'default',
          borderRadius:16, background: s.can ? T.ink : 'rgba(26,24,20,.14)', color: s.can ? T.cream : T.stone, fontSize:16, fontWeight:700, fontFamily:T.sans, transition:'background .25s ease' }}>
          Continue
        </button>
      )}
    </div>
  );
}

// ── Instant first insight: the aha, on day one ──
function FirstInsight({ nav }) {
  const fi = FIRST_INSIGHT;
  return (
    <div style={{ height:'100%', background:'linear-gradient(180deg,#FFE9C2 0%,#FAFAF9 55%)', padding:'74px 26px 38px', display:'flex', flexDirection:'column' }}>
      <div className="anim-pop" style={{ display:'flex', alignItems:'center', gap:13, padding:'18px 20px', borderRadius:20, background:T.ink, color:T.cream, boxShadow:'0 12px 30px rgba(224,138,30,.28)' }}>
        <span style={{ width:44, height:44, borderRadius:13, background:'rgba(0,0,0,.16)', display:'grid', placeItems:'center', flexShrink:0 }}><Icon name="sparkle" size={26} color="#20160A" /></span>
        <span style={{ fontFamily:T.serif, fontWeight:700, fontSize:23, lineHeight:1.12 }}>{fi.found}</span>
      </div>
      <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:30, lineHeight:1.08, marginTop:16, color:T.inkSoft }}>{fi.headline}</div>
      <Card tone="paper" style={{ marginTop:18 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:12 }}>
          <CoachAvatar size={40} />
          <div>
            <div style={{ fontSize:14.5, fontWeight:700 }}>{COACH.name}</div>
            <div style={{ fontSize:12.5, color:T.stone }}>{COACH.tagline}</div>
          </div>
        </div>
        <div style={{ fontFamily:T.serif, fontSize:16.5, lineHeight:1.5, color:T.ink }}>{fi.body}</div>
        <div style={{ marginTop:14, display:'inline-flex', alignItems:'center', gap:8, padding:'8px 13px', borderRadius:999, background:T.redSoft, color:T.red, fontSize:13, fontWeight:700 }}>
          <Icon name="cal" size={15} color={T.red} /> {fi.stat}
        </div>
      </Card>
      <div style={{ flex:1 }} />
      <button onClick={() => nav.tab('home')} style={{ width:'100%', padding:'16px', border:'none', cursor:'pointer',
        borderRadius:16, background:T.ink, color:T.cream, fontSize:16, fontWeight:700, fontFamily:T.sans }}>Yes, clear me some room</button>
      <button onClick={() => nav.tab('home')} style={{ width:'100%', marginTop:8, padding:'12px', border:'none', background:'transparent', color:T.inkSoft, fontSize:14, fontWeight:600, fontFamily:T.sans, cursor:'pointer' }}>Take me in</button>
    </div>
  );
}

// ════════════════════════════════════════════════ MORNING BRIEF ════════
function MorningBrief({ nav }) {
  const m = MORNING;
  return (
    <div style={{ height:'100%', background:'linear-gradient(180deg,#FFE9C2 0%,#FAFAF9 60%)', padding:'72px 24px 40px', display:'flex', flexDirection:'column' }}>
      <div style={{ display:'flex', alignItems:'center', gap:8, color:T.amberDeep }}>
        <Icon name="sparkle" size={18} color={T.amberDeep} /><SectionLabel style={{ color:T.amberDeep }}>Good morning, Bia</SectionLabel>
      </div>
      <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:30, lineHeight:1.12, marginTop:12 }}>Here’s your body, before the day starts.</div>

      {/* sleep grade reveal */}
      <Card tone="paper" style={{ marginTop:22, display:'flex', alignItems:'center', gap:18 }}>
        <div className="anim-pop" style={{ width:78, height:78, borderRadius:20, background:T.greenSoft, display:'grid', placeItems:'center', flexShrink:0 }}>
          <span style={{ fontFamily:T.serif, fontWeight:700, fontSize:46, color:T.green, lineHeight:1 }}>{m.grade}</span>
        </div>
        <div>
          <div style={{ fontSize:13, color:T.stone, fontWeight:600 }}>SLEEP QUALITY</div>
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:21, marginTop:2 }}>{m.verdict}</div>
          <div style={{ fontSize:13.5, color:T.inkSoft, marginTop:3 }}><b className="mono">{m.sleep}</b> · {m.nremPct}% deep (NREM)</div>
        </div>
      </Card>

      <div style={{ display:'flex', gap:12, marginTop:12 }}>
        <Card tone="cream" style={{ flex:1 }}>
          <div style={{ fontSize:12.5, color:T.stone, fontWeight:600 }}>HRV vs yesterday</div>
          <div className="mono" style={{ fontSize:28, fontWeight:600, color:T.green, marginTop:6 }}>+{m.hrvDelta}ms</div>
          <div style={{ fontSize:12.5, color:T.inkSoft, marginTop:2 }}>Better recovered</div>
        </Card>
        <Card tone="peach" style={{ flex:1 }}>
          <div style={{ fontSize:12.5, color:T.stone, fontWeight:600 }}>Watch out for</div>
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:17, marginTop:6, lineHeight:1.15 }}>{m.topEvent}</div>
          <div style={{ fontSize:12.5, color:T.inkSoft, marginTop:3 }}>Today · {m.topEventTime} · high stakes</div>
        </Card>
      </div>

      <div style={{ flex:1 }} />
      <button onClick={() => nav.tab('home')} style={{ width:'100%', padding:'16px', border:'none', cursor:'pointer',
        borderRadius:16, background:T.ink, color:T.cream, fontSize:16, fontWeight:700, fontFamily:T.sans }}>Into the day →</button>
    </div>
  );
}

// ════════════════════════════════════════════════ HOME ════════
function Home({ nav, onNudge }) {
  const f = FEELING[CURRENT_STATE];
  const [showBody, setShowBody] = React.useState(false);
  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:T.paper, ...PAD, paddingLeft:20, paddingRight:20 }}>
      {/* header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
        <button onClick={() => nav.tab('settings')} style={{ border:'none', background:'transparent', cursor:'pointer', padding:4, marginLeft:-4 }}><Icon name="menu" size={26} color={T.ink} /></button>
        <div style={{ fontSize:13, fontWeight:600, color:T.stone, letterSpacing:'.3px' }}>Tuesday · afternoon</div>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <button onClick={onNudge} style={{ border:'none', background:'transparent', cursor:'pointer', position:'relative', padding:4 }}>
            <Icon name="bell" size={24} color={T.ink} />
            <span style={{ position:'absolute', top:2, right:2, width:9, height:9, borderRadius:'50%', background:T.red, border:'2px solid '+T.paper }} />
          </button>
          <button onClick={() => nav.tab('settings')} style={{ border:'none', background:'transparent', cursor:'pointer', padding:0 }}><Avatar size={36} label="B" /></button>
        </div>
      </div>

      {/* feeling-first check-in */}
      <Card tone="cream" pad={22} style={{ marginTop:4 }}>
        <SectionLabel style={{ color:T.amberDeep }}>Right now</SectionLabel>
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:34, lineHeight:1.08, marginTop:10 }}>
          You seem <span style={{ color:T.amberDeep }}>{f.word}</span>.
        </div>
        <div style={{ fontFamily:T.serif, fontSize:17, lineHeight:1.5, color:T.inkSoft, marginTop:12, textWrap:'pretty' }}>{f.line}</div>

        <div style={{ marginTop:18 }}>
          <button onClick={() => nav.push('chat')} style={{ width:'100%', padding:'14px', border:'none', cursor:'pointer', borderRadius:14,
            background:T.ink, color:T.cream, fontSize:14.5, fontWeight:700, fontFamily:T.sans }}>Talk it through</button>
        </div>

        {/* body data, on demand */}
        <button onClick={() => setShowBody(s=>!s)} style={{ width:'100%', marginTop:14, border:'none', background:'transparent', cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center', gap:6, color:T.stone, fontSize:13, fontWeight:600, fontFamily:T.sans }}>
          {showBody ? 'Hide the body data' : 'See what my body’s doing'} <span style={{ transform: showBody?'rotate(180deg)':'none', transition:'transform .2s', display:'inline-flex' }}><Icon name="chevDown" size={15} color={T.stone} /></span>
        </button>
        {showBody && (
          <div className="anim-fade" style={{ marginTop:8, paddingTop:16, borderTop:`1px solid ${T.line}`, display:'flex', alignItems:'center', gap:16 }}>
            <HRVRing hrv={58} baseline={64} size={132} animate live={false} />
            <div style={{ flex:1 }}>
              <div style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'3px 9px', borderRadius:999, background:'rgba(26,24,20,.05)', marginBottom:8 }}>
                <span style={{ width:6, height:6, borderRadius:'50%', background:T.red, animation:'mirrPulseDot 1.6s ease-in-out infinite' }} />
                <span style={{ fontSize:10.5, fontWeight:700, color:T.inkSoft, letterSpacing:'.3px' }}>LIVE · APPLE WATCH</span>
              </div>
              <StatePill state={CURRENT_STATE} onInfo={() => nav.sheet('state')} />
              <div style={{ fontSize:13, color:T.inkSoft, marginTop:10, lineHeight:1.4 }}>{f.body}</div>
              <div style={{ marginTop:8 }}><Sparkline data={[63,64,62,60,61,58,56,58]} baseline={64} width={150} height={30} /></div>
            </div>
          </div>
        )}
      </Card>

      {/* today, in feelings — compact full-day timeline */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:26, marginBottom:14 }}>
        <SectionLabel>How today’s landing</SectionLabel>
        <button onClick={()=>nav.push('calendar')} style={{ border:'none', background:'transparent', cursor:'pointer', display:'inline-flex', alignItems:'center', gap:4, color:T.amberDeep, fontFamily:T.sans, fontSize:13, fontWeight:700 }}>
          <Icon name="cal" size={15} color={T.amberDeep} /> Calendar
        </button>
      </div>
      <DayTimeline nav={nav} />
    </div>
  );
}

// Compact full-day timeline — shows the whole day and where "now" sits, so the
// day reads as progressing. Past segments fill amber; upcoming stay light.
function DayTimeline({ nav }) {
  const items = [];
  let nowIn = false;
  EVENTS.forEach(e => {
    if (!nowIn && e.status !== 'past') { items.push({ now:true }); nowIn = true; }
    items.push({ e });
  });
  if (!nowIn) items.push({ now:true });
  const nowPos = items.findIndex(it => it.now);
  const last = items.length - 1;
  const lineAmber = T.amber, lineSoft = 'rgba(26,24,20,.13)';

  const onGo = (e) => {
    if (e.status === 'next') nav.push('preEvent');
    else if (e.patternId) nav.push('pattern', e.patternId);
  };
  const railCol = (p, dot) => (
    <div style={{ position:'relative', width:18, flexShrink:0, alignSelf:'stretch', display:'flex', alignItems:'center', justifyContent:'center' }}>
      {p>0 && <span style={{ position:'absolute', top:0, height:'50%', width:2, background: p<=nowPos ? lineAmber : lineSoft }} />}
      {p<last && <span style={{ position:'absolute', bottom:0, height:'50%', width:2, background: (p+1)<=nowPos ? lineAmber : lineSoft }} />}
      {dot}
    </div>
  );

  return (
    <div style={{ display:'flex', flexDirection:'column' }}>
      {items.map((it, p) => {
        if (it.now) {
          const dot = <span style={{ position:'relative', zIndex:1, width:9, height:9, borderRadius:'50%', background:T.paper, border:`2px solid ${T.amberDeep}` }} />;
          return (
            <div key="now" style={{ display:'flex', alignItems:'center', gap:12, minHeight:24 }}>
              <span className="mono" style={{ width:44, textAlign:'right', flexShrink:0, fontSize:10.5, fontWeight:700, color:T.amberDeep, letterSpacing:'.5px' }}>NOW</span>
              {railCol(p, dot)}
              <span style={{ height:1.5, flex:1, borderRadius:2, background:`linear-gradient(90deg, ${T.amberDeep}66, transparent)` }} />
            </div>
          );
        }
        const e = it.e;
        const m = MOODS[e.mood] || MOODS.calm;
        const past = e.status === 'past';
        const isNext = e.status === 'next';
        const clickable = isNext || e.patternId;
        let dot;
        if (isNext) {
          dot = (
            <span style={{ position:'relative', zIndex:1, width:15, height:15, borderRadius:'50%', background:m.color, boxShadow:`0 0 0 3px ${m.color}22` }}>
              <span style={{ position:'absolute', inset:-3, borderRadius:'50%', border:`1.5px solid ${m.color}`, animation:'mirrPulseDot 3.4s ease-in-out infinite', opacity:.26 }} />
            </span>
          );
        } else if (past) {
          dot = <span style={{ position:'relative', zIndex:1, width:12, height:12, borderRadius:'50%', background:m.color, opacity:.5 }} />;
        } else {
          dot = <span style={{ position:'relative', zIndex:1, width:12, height:12, borderRadius:'50%', background:T.paper, border:`2px solid ${m.color}`, opacity:.85 }} />;
        }
        return (
          <div key={e.id} onClick={clickable ? ()=>onGo(e) : undefined}
            style={{ display:'flex', alignItems:'center', gap:12, padding:'9px 0', cursor: clickable?'pointer':'default' }}>
            <span className="mono" style={{ width:44, textAlign:'right', flexShrink:0, fontSize:12, fontWeight:600, color: past?T.stone:T.inkSoft }}>{e.time}</span>
            {railCol(p, dot)}
            <div style={{ flex:1, minWidth:0, opacity: past?0.72:1 }}>
              <div style={{ fontSize:14.5, fontWeight:700, color:T.ink, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{e.title}</div>
              <div style={{ fontSize:12.5, color:T.stone, marginTop:1 }}>{e.feel}</div>
            </div>
            {isNext && <span style={{ fontSize:10.5, fontWeight:800, color:m.color, letterSpacing:'.5px', flexShrink:0 }}>NEXT</span>}
            {clickable && <Icon name="chevR" size={16} color={T.stone} />}
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, { Welcome, Connect, Profile, FirstInsight, MorningBrief, Home, DayTimeline, PAD });
