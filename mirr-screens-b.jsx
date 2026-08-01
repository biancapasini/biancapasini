/* mirr-screens-b.jsx, insights, pattern detail, coach, pre-event, breathing, scorecard, settings */

// ════════════════════════════════════════════════ INSIGHTS ════════
function Insights({ nav }) {
  const [filter, setFilter] = React.useState('all');
  const [points] = usePoints();
  const filters = [['all','All'],['strong','Strong'],['surfaced','Emerging'],['watching','Watching']];
  const tierOf = p => p.level === 'strong' ? 'strong' : (p.level === 'surfaced' || p.level === 'emerging') ? 'surfaced' : 'watching';
  const shown = [...PATTERNS].sort((a,b)=>b.confidence-a.confidence)
    .filter(p => filter==='all' ? true : filter==='watching' ? p.confidence<55 : tierOf(p)===filter);
  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:T.paper, ...PAD, paddingLeft:20, paddingRight:20 }}>
      <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:32, marginTop:6 }}>Insights</div>
      <div style={{ fontSize:14.5, color:T.inkSoft, marginTop:4 }}>The recurring dynamics in your body’s data.</div>

      {/* focus points — earned by acting on suggestions + practising */}
      <Card tone="cream" style={{ marginTop:16, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <PointsBadge pts={points} />
        <span style={{ fontSize:12, color:T.inkSoft, textAlign:'right', maxWidth:96, lineHeight:1.3 }}>Earn by acting on a suggestion</span>
      </Card>

      <div className="noscroll" style={{ display:'flex', gap:8, marginTop:18, overflowX:'auto', paddingBottom:2 }}>
        {filters.map(([k,l]) => (
          <button key={k} onClick={()=>setFilter(k)} style={{ border:'none', cursor:'pointer', whiteSpace:'nowrap',
            padding:'8px 15px', borderRadius:999, fontFamily:T.sans, fontSize:13.5, fontWeight:700,
            background: filter===k ? T.ink : 'rgba(26,24,20,.06)', color: filter===k ? T.cream : T.inkSoft }}>{l}</button>
        ))}
      </div>

      {/* forming hypothesis */}
      {(filter==='all') && (
        <div onClick={()=>nav.sheet('hypothesis')} style={{ marginTop:16, border:`1.6px dashed ${T.amberDeep}`, borderRadius:20, padding:'15px 16px', cursor:'pointer', background:'rgba(245,166,35,.06)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Icon name="sparkle" size={16} color={T.amberDeep} />
            <SectionLabel style={{ color:T.amberDeep }}>Hypothesis · forming</SectionLabel>
          </div>
          <div style={{ fontSize:14.5, color:T.ink, marginTop:8, lineHeight:1.4 }}>{HYPOTHESIS.text}</div>
          <div style={{ fontSize:12.5, color:T.stone, marginTop:8 }}>{HYPOTHESIS.eta}</div>
        </div>
      )}

      <div style={{ display:'flex', flexDirection:'column', gap:11, marginTop:16 }}>
        {shown.map(p => <PatternCard key={p.id} p={p} onClick={()=>nav.push('pattern', p.id)} />)}
      </div>
    </div>
  );
}

function levelMeta(p) {
  if (p.confidence>=76) return { label:'Strong', color:T.green, bg:T.greenSoft };
  if (p.confidence>=55) return { label:'Emerging', color:T.amberDeep, bg:'#FBE3BE' };
  return { label:'Watching', color:T.stone, bg:'rgba(122,118,112,.16)' };
}

function PatternCard({ p, onClick }) {
  const rc = ROOT_CAUSE[p.rootCause]; const lv = levelMeta(p);
  const dColor = p.delta>0 ? T.green : T.red;
  return (
    <Card tone="paper" onClick={onClick} pad={16} style={{ border:`1px solid ${T.lineSoft}` }}>
      <div style={{ display:'flex', alignItems:'flex-start', gap:13 }}>
        <span style={{ width:42, height:42, borderRadius:12, background:T.sand, display:'grid', placeItems:'center', flexShrink:0 }}>
          <Icon name={p.positive?'sparkle':'pulse'} size={22} color={T.ink} />
        </span>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:16.5, fontWeight:700, color:T.ink }}>{p.name}</div>
          <div style={{ fontSize:13.5, color:T.inkSoft, marginTop:3, lineHeight:1.35 }}>
            Your HRV {p.delta>0?'rises':'drops'} <b className="mono" style={{ color:dColor }}>{p.delta>0?'+':''}{p.delta}ms</b> {p.positive?'in':'during'} {p.name.toLowerCase()}.
          </div>
        </div>
        <Icon name="chevR" size={18} color={T.stone} />
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:13, flexWrap:'wrap' }}>
        <Chip bg={lv.bg} color={lv.color}><span className="mono">{p.confidence}%</span> {lv.label}</Chip>
        <Chip bg={rc.color+'1A'} color={rc.color}>{rc.label}</Chip>
        <span style={{ fontSize:12, color:T.stone, marginLeft:'auto' }}>{p.n} events</span>
      </div>
    </Card>
  );
}

function PatternDetail({ nav, id }) {
  const p = PATTERNS.find(x=>x.id===id); const rc = ROOT_CAUSE[p.rootCause];
  const sug = SUGGESTIONS.find(s=>s.patternId===p.id);
  const dColor = p.delta>0?T.green:T.red;
  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:T.paper, paddingBottom:40 }}>
      <PushHeader nav={nav} title="Pattern" onShare />
      <div style={{ padding:'4px 22px 0' }}>
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:30, lineHeight:1.08 }}>{p.name}</div>
        <div style={{ display:'flex', alignItems:'baseline', gap:10, marginTop:8 }}>
          <span className="mono" style={{ fontSize:34, fontWeight:600, color:dColor }}>{p.delta>0?'+':''}{p.delta}ms</span>
          <span style={{ fontSize:14, color:T.inkSoft }}>typical HRV {p.delta>0?'gain':'drop'}</span>
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:18, marginTop:14, background:T.creamCard, border:`1px solid ${T.lineSoft}`, borderRadius:20, padding:'14px 16px' }}>
          <ConfidenceMeter value={p.confidence} size={132} />
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13.5, color:T.inkSoft, lineHeight:1.4 }}>Based on <b>{p.n} events</b> over the last 8 weeks.</div>
            <div style={{ fontSize:12.5, color:T.stone, marginTop:8 }}>Last seen {p.lastSeen}.</div>
          </div>
        </div>

        {/* what we found */}
        <SectionLabel style={{ marginTop:24 }}>What we found</SectionLabel>
        <Card tone="paper" style={{ marginTop:10, border:`1px solid ${T.lineSoft}` }}>
          <Sparkline data={p.history.map(h=>h.hrv).reverse()} baseline={0} width={300} height={56} color={dColor} dots />
          <div style={{ display:'flex', flexDirection:'column', gap:0, marginTop:10 }}>
            {p.history.map((h,i)=>(
              <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'9px 0', borderTop: i?`1px solid ${T.lineSoft}`:'none', fontSize:13.5 }}>
                <span style={{ color:T.inkSoft }}>{h.d}</span>
                <span className="mono" style={{ fontWeight:600, color: h.hrv>0?T.green:T.red }}>{h.hrv>0?'+':''}{h.hrv}ms</span>
              </div>
            ))}
          </div>
        </Card>

        {/* why */}
        <SectionLabel style={{ marginTop:24 }}>Why it happens</SectionLabel>
        <Card tone="cream" style={{ marginTop:10 }}>
          <Chip bg={rc.color+'22'} color={rc.color} style={{ marginBottom:10 }}><Icon name="flag" size={13} color={rc.color} /> {rc.label}</Chip>
          <div style={{ fontFamily:T.serif, fontSize:17, lineHeight:1.5, color:T.ink }}>{rc.blurb}</div>
          {p.preActivation && <div style={{ fontSize:13, color:T.inkSoft, marginTop:10, lineHeight:1.45, fontStyle:'italic' }}>In 4 of 6 of these, your HRV had already dropped 35 minutes early, your body predicting the room before you entered it.</div>}
        </Card>

        {/* what to do */}
        {sug && <>
          <SectionLabel style={{ marginTop:24 }}>What to do</SectionLabel>
          <div style={{ marginTop:10 }}><SuggestionCard s={sug} nav={nav} compact /></div>
        </>}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════ COACH ════════
function Coach({ nav }) {
  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:T.paper, ...PAD, paddingLeft:20, paddingRight:20 }}>
      {/* warm reception */}
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center', marginTop:10 }}>
        <CoachAvatar size={78} glow />
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:27, marginTop:14 }}>Hi Bia, I’m {COACH.name}.</div>
        <div style={{ fontSize:15, color:T.inkSoft, marginTop:6, maxWidth:280, lineHeight:1.45 }}>
          Let’s talk it through.
        </div>
      </div>

      {/* chat = first CTA */}
      <button onClick={()=>nav.push('chat')} style={{ width:'100%', marginTop:22, padding:'17px 18px', borderRadius:18, cursor:'pointer', border:'none',
        background:T.ink, color:T.cream, display:'flex', alignItems:'center', gap:13, fontFamily:T.sans, boxShadow:'none' }}>
        <span style={{ width:42, height:42, borderRadius:'50%', background:'rgba(255,244,224,.14)', display:'grid', placeItems:'center', flexShrink:0 }}>
          <Icon name="coach" size={22} color={T.amberSoft} />
        </span>
        <span style={{ textAlign:'left', flex:1 }}>
          <span style={{ display:'block', fontSize:16.5, fontWeight:700 }}>Talk to me</span>
          <span style={{ display:'block', fontSize:12.5, opacity:.75, marginTop:1 }}>I know your patterns, sleep and your week</span>
        </span>
        <Icon name="arrowR" size={20} color={T.cream} />
      </button>

      {/* gamified trail */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:28, marginBottom:6 }}>
        <SectionLabel>Your practice path</SectionLabel>
        <Chip bg={T.greenSoft} color={T.green}><Icon name="sparkle" size={12} color={T.green} /> 3-day streak</Chip>
      </div>
      <CoachTrail nav={nav} />
    </div>
  );
}

function CoachTrail({ nav }) {
  // winding vertical path: alternate left/center/right
  const offsets = [0, 54, 78, 40, -40, -74];
  return (
    <div style={{ position:'relative', marginTop:10, paddingBottom:10 }}>
      {TRAIL.map((node, i) => {
        const x = offsets[i % offsets.length];
        const done = node.state === 'done', current = node.state === 'current', locked = node.state === 'locked';
        const bg = done ? T.green : current ? T.ink : 'rgba(26,24,20,.07)';
        const fg = done ? '#fff' : current ? T.ink : T.stone;
        return (
          <div key={node.id} style={{ display:'flex', alignItems:'center', justifyContent:'center', position:'relative', height:96 }}>
            {/* connector to next */}
            {i < TRAIL.length-1 && (
              <div style={{ position:'absolute', top:'50%', left:'50%', width:4, height:96, borderRadius:4,
                background: done ? T.green+'55' : 'rgba(26,24,20,.08)',
                transform:`translateX(${(x + offsets[(i+1)%offsets.length])/2}px) rotate(0deg)`, zIndex:0 }} />
            )}
            <button disabled={locked} onClick={()=> current && node.action ? nav.push(node.action) : null}
              style={{ position:'relative', zIndex:1, transform:`translateX(${x}px)`, display:'flex', alignItems:'center', gap:13,
                border:'none', background:'transparent', cursor: locked?'default':'pointer', fontFamily:T.sans }}>
              <div style={{ width:62, height:62, borderRadius:'50%', background:bg, display:'grid', placeItems:'center', flexShrink:0,
                boxShadow: current ? `0 0 0 6px ${T.amber}2E, 0 8px 18px rgba(245,166,35,.4)` : done ? '0 4px 10px rgba(94,155,107,.3)' : 'none',
                animation: current ? 'mirrBreathe 2.8s ease-in-out infinite' : 'none' }}>
                {locked ? <Icon name="lock" size={22} color={T.stone} /> : done ? <Icon name="check" size={26} color="#fff" stroke={2.4} /> : <Icon name={node.icon} size={26} color={fg} />}
              </div>
              <div style={{ textAlign:'left', minWidth:130, background: current ? T.cream : 'transparent', borderRadius:14, padding: current?'9px 13px':'0' }}>
                <div style={{ fontSize:14.5, fontWeight:700, color: locked ? T.stone : T.ink }}>{node.title}</div>
                <div style={{ fontSize:12, color:T.stone, marginTop:2 }}>{current ? 'Tap to practise now' : node.sub}</div>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}

function IfThen({ iff, then }) {
  return (
    <div>
      <div style={{ display:'flex', gap:9 }}>
        <span style={{ fontFamily:T.mono, fontWeight:600, fontSize:12, color:T.amberDeep, paddingTop:3 }}>IF</span>
        <span style={{ fontFamily:T.serif, fontSize:17.5, lineHeight:1.3, color:T.ink }}>{iff}</span>
      </div>
      <div style={{ display:'flex', gap:9, marginTop:8 }}>
        <span style={{ fontFamily:T.mono, fontWeight:600, fontSize:12, color:T.green, paddingTop:3 }}>THEN</span>
        <span style={{ fontFamily:T.serif, fontSize:17.5, lineHeight:1.3, color:T.ink }}>{then}</span>
      </div>
    </div>
  );
}

function SuggestionCard({ s, nav, compact }) {
  const [state, setState] = React.useState(null); // accepted | dismissed
  const rc = s.patternId ? ROOT_CAUSE[PATTERNS.find(p=>p.id===s.patternId).rootCause] : null;
  const reward = (s.impact || 3) * 10;
  const accept = () => { setState('accepted'); PointsStore.add(reward, 'Suggestion added'); };
  if (state === 'accepted') return (
    <Card tone="paper" style={{ border:`1px solid ${T.greenSoft}`, display:'flex', alignItems:'center', gap:12 }}>
      <span style={{ width:34, height:34, borderRadius:'50%', background:T.greenSoft, display:'grid', placeItems:'center', flexShrink:0 }}><Icon name="check" size={19} color={T.green} /></span>
      <div style={{ flex:1, fontSize:14, color:T.inkSoft }}><b style={{ color:T.ink }}>Added.</b> We’ll remind you when the moment comes.</div>
      <Chip bg={T.cream} color={T.amberDeep}><Icon name="star" size={12} color={T.amberDeep} fill /> +{reward}</Chip>
    </Card>
  );
  if (state === 'dismissed') return null;
  return (
    <Card tone="paper" style={{ border:`1px solid ${T.lineSoft}` }}>
      <IfThen iff={s.iff} then={s.then} />
      <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:12, flexWrap:'wrap' }}>
        <Chip bg={T.sand} color={T.inkSoft}><Icon name="wind" size={12} color={T.inkSoft} /> {s.technique}</Chip>
        <Chip bg="rgba(26,24,20,.05)" color={T.stone}>{s.duration}</Chip>
        {rc && <Chip bg={rc.color+'1A'} color={rc.color}>{rc.label}</Chip>}
      </div>
      <div style={{ display:'flex', gap:18, marginTop:13 }}>
        <DotRating label="Impact" value={s.impact} /><DotRating label="Effort" value={s.effort} />
      </div>
      <div style={{ display:'flex', gap:9, marginTop:14 }}>
        <button onClick={accept} style={{ flex:1, padding:'12px', border:'none', cursor:'pointer', borderRadius:13,
          background:T.ink, color:T.cream, fontSize:14, fontWeight:700, fontFamily:T.sans, display:'flex', alignItems:'center', justifyContent:'center', gap:7 }}>Add to my day <Chip bg="rgba(0,0,0,.16)" color="#20160A">+{reward}</Chip></button>
        <button onClick={()=>setState('dismissed')} style={{ padding:'12px 18px', cursor:'pointer', borderRadius:13,
          border:`1px solid ${T.line}`, background:'transparent', color:T.inkSoft, fontSize:14, fontWeight:700, fontFamily:T.sans }}>Dismiss</button>
      </div>
    </Card>
  );
}

function PreEvent({ nav }) {
  const e = EVENTS.find(x=>x.id==='e3'); const s = SUGGESTIONS[0]; const p = PATTERNS.find(x=>x.id==='p1');
  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:T.paper, paddingBottom:40 }}>
      <PushHeader nav={nav} title="Pre-event brief" />
      <div style={{ padding:'4px 22px 0' }}>
        <Chip bg={T.red+'1A'} color={T.red}><Icon name="clock" size={13} color={T.red} /> in 35 minutes</Chip>
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:30, marginTop:12 }}>{e.title}</div>
        <div style={{ fontSize:13.5, color:T.stone, marginTop:6, display:'flex', alignItems:'center', gap:6 }}><Icon name="people" size={14} color={T.stone} /> {e.attendees} attendees · 14:00–15:00</div>

        <Card tone="cream" style={{ marginTop:18 }}>
          <SectionLabel style={{ color:T.amberDeep }}>What your body usually does</SectionLabel>
          <div style={{ fontFamily:T.serif, fontSize:19, lineHeight:1.35, marginTop:8 }}>
            Your HRV typically drops <span className="mono" style={{ color:T.red, fontWeight:600 }}>17ms</span> here, and it often starts <i>before</i> you walk in.
          </div>
        </Card>

        <SectionLabel style={{ marginTop:22 }}>Your move</SectionLabel>
        <Card tone="paper" style={{ marginTop:10, border:`1px solid ${T.lineSoft}` }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <span style={{ width:46, height:46, borderRadius:13, background:T.greenSoft, display:'grid', placeItems:'center', flexShrink:0 }}><Icon name="wind" size={24} color={T.green} /></span>
            <div>
              <div style={{ fontSize:17, fontWeight:700 }}>{s.technique}</div>
              <div style={{ fontSize:13, color:T.stone, marginTop:1 }}>{s.duration} · {s.framework}</div>
            </div>
          </div>
          <div style={{ marginTop:12 }}><IfThen iff={s.iff} then={s.then} /></div>
          <button onClick={()=>nav.push('breathing')} style={{ width:'100%', marginTop:14, padding:'15px', border:'none', cursor:'pointer', borderRadius:14,
            background:T.ink, color:T.cream, fontSize:15.5, fontWeight:700, fontFamily:T.sans, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            <Icon name="play" size={16} color={T.cream} /> Start the 2-minute reset
          </button>
        </Card>

        <SectionLabel style={{ marginTop:22 }}>Last 3 times here</SectionLabel>
        <Card tone="paper" style={{ marginTop:10, border:`1px solid ${T.lineSoft}` }}>
          {p.history.slice(0,3).map((h,i)=>(
            <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderTop:i?`1px solid ${T.lineSoft}`:'none', fontSize:14 }}>
              <span style={{ color:T.inkSoft }}>{h.d}</span><span className="mono" style={{ fontWeight:600, color:T.red }}>{h.hrv}ms</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function Breathing({ nav }) {
  const phases = [['Breathe in',4],['Hold',4],['Breathe out',4],['Hold',4]];
  const [idx, setIdx] = React.useState(0);
  const [done, setDone] = React.useState(false);
  React.useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setIdx(i => (i+1) % 4), phases[idx][1]*1000);
    return () => clearTimeout(t);
  }, [idx, done]);
  const phase = phases[idx][0];
  const big = phase === 'Breathe in' || (phase === 'Hold' && idx === 1);
  if (done) return (
    <div style={{ height:'100%', background:'linear-gradient(180deg,#EAF3EA,#FAFAF9)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 30px', textAlign:'center' }}>
      <div className="anim-pop" style={{ width:96, height:96, borderRadius:'50%', background:T.greenSoft, display:'grid', placeItems:'center' }}><Icon name="check" size={52} color={T.green} stroke={2.2} /></div>
      <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:27, marginTop:20 }}>That worked.</div>
      <div style={{ fontSize:15, color:T.inkSoft, marginTop:10, maxWidth:280 }}>Re-reading your signal, your HRV came back up <b className="mono" style={{ color:T.green }}>+6ms</b>. You’re entering the room more regulated than usual.</div>
      <button onClick={()=>nav.popTo('home')} style={{ marginTop:26, padding:'15px 32px', border:'none', cursor:'pointer', borderRadius:16, background:T.ink, color:T.cream, fontSize:15.5, fontWeight:700, fontFamily:T.sans }}>Done</button>
    </div>
  );
  return (
    <div style={{ height:'100%', background:'linear-gradient(180deg,#2A3326,#1A1E17)', color:'#fff', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', position:'relative' }}>
      <button onClick={()=>nav.pop()} style={{ position:'absolute', top:60, left:20, border:'none', background:'transparent', cursor:'pointer' }}><Icon name="chevL" size={26} color="rgba(255,255,255,.7)" /></button>
      <div style={{ position:'relative', width:260, height:260, display:'grid', placeItems:'center' }}>
        <div style={{ position:'absolute', width: big?230:120, height: big?230:120, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(94,155,107,.5), rgba(94,155,107,0) 70%)',
          transition:`all ${phases[idx][1]}s cubic-bezier(.4,0,.4,1)` }} />
        <div style={{ position:'absolute', width: big?180:90, height: big?180:90, borderRadius:'50%', border:'2px solid rgba(255,255,255,.5)',
          transition:`all ${phases[idx][1]}s cubic-bezier(.4,0,.4,1)` }} />
        <div style={{ fontFamily:T.serif, fontSize:24, fontWeight:500, zIndex:1 }}>{phase}</div>
      </div>
      <div style={{ fontSize:14, color:'rgba(255,255,255,.6)', marginTop:30 }}>Box breathing · follow the circle</div>
      <button onClick={()=>setDone(true)} style={{ marginTop:24, padding:'12px 26px', cursor:'pointer', borderRadius:999,
        border:'1px solid rgba(255,255,255,.3)', background:'rgba(255,255,255,.1)', color:'#fff', fontSize:14, fontWeight:700, fontFamily:T.sans }}>Finish & check HRV</button>
    </div>
  );
}

// ════════════════════════════════════════════════ SCORECARD ════════
// ════════════════════════════════════════════════ JOURNEY ════════
function Journey({ nav }) {
  const j = JOURNEY;
  const toneMap = { green:{c:T.green,s:T.greenSoft}, amber:{c:T.amberDeep,s:'#FBE3BE'}, plum:{c:T.plum,s:T.plumSoft} };
  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:T.paper, ...PAD, paddingLeft:20, paddingRight:20 }}>
      <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:32, marginTop:6 }}>Your journey</div>
      <div style={{ fontSize:14.5, color:T.inkSoft, marginTop:4 }}>How well mirr is getting to know you.</div>

      {/* knowing-you ring */}
      <Card tone="cream" style={{ marginTop:18, display:'flex', alignItems:'center', gap:18 }}>
        <div style={{ position:'relative', flexShrink:0 }}>
          <ConfidenceMeter value={j.knowing} size={130} />
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:19, lineHeight:1.2 }}>{j.knowingLabel}</div>
          <div style={{ fontSize:13.5, color:T.inkSoft, marginTop:6, lineHeight:1.4 }}>{j.daysWith} days in. The longer we go, the sharper this gets.</div>
        </div>
      </Card>

      {/* hero streak */}
      <div style={{ marginTop:14, background:'linear-gradient(150deg,#2A2620,#43381F)', borderRadius:22, padding:'22px 22px', color:T.cream, position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:-20, top:-20, width:120, height:120, borderRadius:'50%', background:'radial-gradient(circle,rgba(245,166,35,.4),transparent 70%)' }} />
        <SectionLabel style={{ color:T.amberSoft }}>Your best streak</SectionLabel>
        <div style={{ display:'flex', alignItems:'baseline', gap:10, marginTop:10 }}>
          <span className="mono" style={{ fontSize:58, fontWeight:600, lineHeight:1 }}>{j.streaks[0].big}</span>
          <span style={{ fontSize:18, fontWeight:600, opacity:.8 }}>{j.streaks[0].unit}</span>
        </div>
        <div style={{ fontFamily:T.serif, fontSize:18, marginTop:6, opacity:.95 }}>{j.streaks[0].label}.</div>
        <div style={{ fontSize:13, opacity:.7, marginTop:8 }}>{j.streaks[0].note}</div>
      </div>

      {/* supporting streaks */}
      <div style={{ display:'flex', gap:12, marginTop:12 }}>
        {j.streaks.slice(1).map(s => {
          const tm = toneMap[s.tone];
          return (
            <Card key={s.id} tone="paper" style={{ flex:1, border:`1px solid ${T.lineSoft}` }}>
              <span style={{ width:36, height:36, borderRadius:11, background:tm.s, display:'grid', placeItems:'center' }}><Icon name={s.icon} size={19} color={tm.c} /></span>
              <div style={{ display:'flex', alignItems:'baseline', gap:5, marginTop:11 }}>
                <span className="mono" style={{ fontSize:28, fontWeight:600, color:T.ink }}>{s.big}</span>
                <span style={{ fontSize:12.5, color:T.stone, fontWeight:600 }}>{s.unit}</span>
              </div>
              <div style={{ fontSize:12.5, color:T.inkSoft, marginTop:4, lineHeight:1.3 }}>{s.label}</div>
            </Card>
          );
        })}
      </div>

      {/* milestone timeline */}
      <MindfulBanner nav={nav} />

      <SectionLabel style={{ marginTop:26, marginBottom:14 }}>Milestones</SectionLabel>
      <div style={{ position:'relative', paddingLeft:6 }}>
        {j.milestones.map((m, i) => {
          const lastDone = m.done && (i === j.milestones.length-1 || !j.milestones[i+1].done);
          return (
            <div key={m.id} style={{ display:'flex', gap:14, position:'relative', paddingBottom: i<j.milestones.length-1?20:0 }}>
              {/* line */}
              {i < j.milestones.length-1 && <div style={{ position:'absolute', left:12, top:24, bottom:0, width:2, background: m.done ? T.green+'66' : 'rgba(26,24,20,.1)' }} />}
              <div style={{ width:26, height:26, borderRadius:'50%', flexShrink:0, display:'grid', placeItems:'center', zIndex:1,
                background: m.done ? T.green : 'rgba(26,24,20,.08)', boxShadow: lastDone ? `0 0 0 5px ${T.green}26` : 'none' }}>
                {m.done ? <Icon name="check" size={15} color="#fff" stroke={2.6} /> : <Icon name="lock" size={13} color={T.stone} />}
              </div>
              <div style={{ paddingTop:2 }}>
                <div style={{ fontSize:14.5, fontWeight:700, color: m.done ? T.ink : T.stone }}>{m.title}</div>
                <div style={{ fontSize:12, color:T.stone, marginTop:1 }}>{m.date}{!m.done && ' · upcoming'}</div>
              </div>
            </div>
          );
        })}
      </div>

      <Card tone="peach" style={{ marginTop:22, display:'flex', gap:12, alignItems:'flex-start' }}>
        <CoachAvatar size={36} />
        <div style={{ fontFamily:T.serif, fontSize:15.5, lineHeight:1.5 }}>{j.note}</div>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════ SETTINGS ════════
function Settings({ nav, prefs, setPrefs }) {
  const set = (k,v) => setPrefs(p => ({ ...p, [k]: v }));
  const perDay = (prefs.nudges ? prefs.cap * 0.7 : 0).toFixed(1);
  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:T.paper, ...PAD, paddingLeft:20, paddingRight:20 }}>
      <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:32, marginTop:6 }}>Settings</div>

      <Card tone="cream" style={{ marginTop:18, display:'flex', alignItems:'center', gap:14 }}>
        <Avatar size={52} label="B" />
        <div style={{ flex:1 }}>
          <div style={{ fontSize:18, fontWeight:700 }}>Bia Almeida</div>
          <div style={{ fontSize:13, color:T.inkSoft }}>Oura Ring · connected</div>
        </div>
        <span style={{ width:10, height:10, borderRadius:'50%', background:T.green }} />
      </Card>

      <SectionLabel style={{ marginTop:24, marginBottom:11 }}>How mirr reaches you</SectionLabel>
      <Card tone="paper" pad={0} style={{ border:`1px solid ${T.lineSoft}`, overflow:'hidden' }}>
        <Row label="Pre-event coaching" sub="A heads-up before high-stakes meetings"><Toggle on={prefs.preEvent} onChange={v=>set('preEvent',v)} /></Row>
        <Row label="Live nudges" sub="When your body signals in the moment"><Toggle on={prefs.nudges} onChange={v=>set('nudges',v)} /></Row>
        <Row label="Reinforcements" sub="When a technique works"><Toggle on={prefs.reinforce} onChange={v=>set('reinforce',v)} /></Row>
        <Row label="Morning brief" sub="Your body, before the day starts" last><Toggle on={prefs.morning} onChange={v=>set('morning',v)} /></Row>
      </Card>

      <SectionLabel style={{ marginTop:24, marginBottom:11 }}>Apple integrations</SectionLabel>
      <Card tone="paper" pad={0} style={{ border:`1px solid ${T.lineSoft}`, overflow:'hidden' }}>
        <IntegrationRow icon="heart" label="Apple Health" sub="HRV, sleep, workouts" status="Connected" />
        <IntegrationRow icon="watch" label="Apple Watch" sub="Live heart rate in the moment" status="Connected" />
        <IntegrationRow icon="cal" label="Apple Calendar" sub="Reads your day to time nudges" status="Connected" />
        <IntegrationRow icon="mic" label="Siri Shortcut" sub="“Hey Siri, how am I doing?”"><Toggle on={prefs.siri} onChange={v=>set('siri',v)} /></IntegrationRow>
        <IntegrationRow icon="moon" label="Focus filter" sub="Soften nudges during Do Not Disturb"><Toggle on={prefs.focus} onChange={v=>set('focus',v)} /></IntegrationRow>
        <IntegrationRow icon="lock" label="Lock Screen widget" sub="Your state + next hard hour, at a glance" status="Added" last />
      </Card>

      <SectionLabel style={{ marginTop:24, marginBottom:11 }}>Frequency</SectionLabel>
      <Card tone="paper" style={{ border:`1px solid ${T.lineSoft}` }}>
        <div style={{ fontSize:14.5, fontWeight:600 }}>Max nudges per day</div>
        <div style={{ display:'flex', gap:8, marginTop:12 }}>
          {[1,2,3].map(n=>(
            <button key={n} onClick={()=>set('cap',n)} style={{ flex:1, padding:'11px', borderRadius:12, cursor:'pointer', border:'none',
              background: prefs.cap===n ? T.ink : 'rgba(26,24,20,.06)', color: prefs.cap===n ? T.cream : T.inkSoft,
              fontFamily:T.mono, fontSize:16, fontWeight:600 }}>{n}</button>
          ))}
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:14, padding:'10px 12px', background:T.sand, borderRadius:12 }}>
          <Icon name="sparkle" size={15} color={T.amberDeep} />
          <span style={{ fontSize:13, color:T.inkSoft }}>At these settings, you’ll get about <b className="mono">{perDay}</b> nudges a day.</span>
        </div>
      </Card>

      <SectionLabel style={{ marginTop:24, marginBottom:11 }}>Quiet hours</SectionLabel>
      <Card tone="paper" pad={0} style={{ border:`1px solid ${T.lineSoft}`, overflow:'hidden' }}>
        <Row label="From" sub=""><span className="mono" style={{ fontSize:15, fontWeight:600 }}>21:00</span></Row>
        <Row label="To" sub="" last><span className="mono" style={{ fontSize:15, fontWeight:600 }}>07:00</span></Row>
      </Card>

      <button onClick={()=>nav.go('welcome')} style={{ width:'100%', marginTop:24, padding:'15px', borderRadius:14, cursor:'pointer',
        border:`1px solid ${T.line}`, background:'transparent', color:T.inkSoft, fontSize:14.5, fontWeight:700, fontFamily:T.sans }}>Replay onboarding</button>
      <div style={{ textAlign:'center', marginTop:16, fontSize:12, color:T.stone }}>mirr.to · V1 prototype</div>
    </div>
  );
}

function Row({ label, sub, children, last }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 16px', borderBottom: last?'none':`1px solid ${T.lineSoft}` }}>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:15, fontWeight:600, color:T.ink }}>{label}</div>
        {sub && <div style={{ fontSize:12.5, color:T.stone, marginTop:2 }}>{sub}</div>}
      </div>
      {children}
    </div>
  );
}

function IntegrationRow({ icon, label, sub, status, children, last }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, padding:'13px 16px', borderBottom: last?'none':`1px solid ${T.lineSoft}` }}>
      <span style={{ width:36, height:36, borderRadius:10, background:T.sand, display:'grid', placeItems:'center', flexShrink:0 }}><Icon name={icon} size={19} color={T.ink} /></span>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:15, fontWeight:600, color:T.ink }}>{label}</div>
        {sub && <div style={{ fontSize:12.5, color:T.stone, marginTop:2 }}>{sub}</div>}
      </div>
      {children ? children : (
        <span style={{ display:'inline-flex', alignItems:'center', gap:5, fontSize:12.5, fontWeight:700, color:T.green }}>
          <span style={{ width:7, height:7, borderRadius:'50%', background:T.green }} /> {status}
        </span>
      )}
    </div>
  );
}

// shared push-screen header
function PushHeader({ nav, title, onShare }) {
  return (
    <div style={{ position:'sticky', top:0, zIndex:5, display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'58px 18px 12px', background:'rgba(250,250,249,.86)', backdropFilter:'blur(12px)' }}>
      <button onClick={()=>nav.pop()} style={{ border:'none', background:'transparent', cursor:'pointer', display:'flex', alignItems:'center', gap:3, color:T.ink, fontFamily:T.sans, fontSize:15, fontWeight:600 }}>
        <Icon name="chevL" size={24} color={T.ink} /> Back
      </button>
      <span style={{ fontSize:15, fontWeight:700 }}>{title}</span>
      {onShare ? <button style={{ border:'none', background:'transparent', cursor:'pointer' }}><Icon name="share" size={21} color={T.inkSoft} /></button> : <span style={{ width:24 }} />}
    </div>
  );
}

Object.assign(window, { Insights, PatternCard, PatternDetail, Coach, CoachTrail, IfThen, SuggestionCard, PreEvent, Breathing, Journey, Settings, Row, PushHeader });
