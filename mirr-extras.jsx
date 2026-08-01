/* mirr-extras.jsx — focus-shift games, mindfulness exercises, points UI,
   Apple-native calendar, and the mindful banner for the Journey screen */

const ACT_TONE = {
  plum:  { c:T.plum,      s:T.plumSoft },
  green: { c:T.green,     s:T.greenSoft },
  blue:  { c:T.blue,      s:T.blueSoft },
  amber: { c:T.amberDeep, s:'#FBE3BE' },
};

// ─────────────────────────────────────────────────────────────
// Focus Points badge — compact level ring + balance
// ─────────────────────────────────────────────────────────────
function PointsBadge({ pts, compact }) {
  const lv = pointLevel(pts);
  const size = compact ? 46 : 58, r = size/2 - 4, C = 2*Math.PI*r;
  return (
    <div style={{ display:'flex', alignItems:'center', gap:13 }}>
      <div style={{ position:'relative', width:size, height:size, flexShrink:0 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform:'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(212,137,26,.18)" strokeWidth="4" />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.amberDeep} strokeWidth="4" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C*(1-lv.frac)} style={{ transition:'stroke-dashoffset .7s cubic-bezier(.2,.8,.25,1)' }} />
        </svg>
        <div style={{ position:'absolute', inset:0, display:'grid', placeItems:'center' }}>
          <Icon name="trophy" size={compact?18:22} color={T.amberDeep} />
        </div>
      </div>
      <div>
        <div style={{ display:'flex', alignItems:'baseline', gap:6 }}>
          <span className="mono" style={{ fontSize:compact?22:26, fontWeight:600, color:T.ink, lineHeight:1 }}>{pts}</span>
          <span style={{ fontSize:12.5, color:T.stone, fontWeight:600 }}>focus points</span>
        </div>
        <div style={{ fontSize:12.5, color:T.inkSoft, marginTop:3 }}>
          {lv.cur.name}{lv.next ? <> · <span className="mono">{lv.next.min-pts}</span> to {lv.next.name}</> : ' · top level'}
        </div>
      </div>
    </div>
  );
}

// floating "+N points" toast (rendered inside the device)
function PointsToast() {
  const [, , toast] = usePoints();
  if (!toast) return null;
  return (
    <div key={toast.t} style={{ position:'absolute', top:64, left:0, right:0, zIndex:80, display:'flex', justifyContent:'center', pointerEvents:'none' }}>
      <div style={{ display:'inline-flex', alignItems:'center', gap:9, padding:'10px 16px', borderRadius:999,
        background:T.ink, color:T.cream, fontFamily:T.sans, fontSize:14, fontWeight:700, boxShadow:'none',
        animation:'mirrSlideDown .5s cubic-bezier(.2,.9,.3,1.05) both' }}>
        <Icon name="star" size={16} color="#20160A" fill /> +{toast.n} points{toast.reason ? ' · '+toast.reason : ''}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Mindful banner — the Journey "shift your focus" carousel
// ─────────────────────────────────────────────────────────────
function MindfulBanner({ nav }) {
  return (
    <div style={{ marginTop:24 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
        <div>
          <SectionLabel style={{ color:T.plum }}>Shift your focus</SectionLabel>
          <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:20, marginTop:4, lineHeight:1.15 }}>A minute to break the loop</div>
        </div>
      </div>
      <div className="noscroll" style={{ display:'flex', gap:12, overflowX:'auto', paddingBottom:4, margin:'0 -20px', padding:'0 20px 4px' }}>
        {MIND_ACTIVITIES.map(a => {
          const tm = ACT_TONE[a.tone];
          return (
            <button key={a.id} onClick={()=>nav.push('activity', a.id)} style={{ flexShrink:0, width:158, textAlign:'left', cursor:'pointer',
              border:`1px solid ${T.lineSoft}`, background:T.creamCard, borderRadius:20, padding:'15px 15px', fontFamily:T.sans }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ width:42, height:42, borderRadius:13, background:tm.s, display:'grid', placeItems:'center' }}>
                  <Icon name={a.icon} size={22} color={tm.c} />
                </span>
                {a.kind==='game'
                  ? <Chip bg={T.plumSoft} color={T.plum}>Game</Chip>
                  : <Chip bg="rgba(26,24,20,.05)" color={T.stone}>Calm</Chip>}
              </div>
              <div style={{ fontSize:16, fontWeight:700, color:T.ink, marginTop:12 }}>{a.title}</div>
              <div style={{ fontSize:12.5, color:T.stone, marginTop:2 }}>{a.sub}</div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:11, fontSize:12, color:T.inkSoft }}>
                <span className="mono">{a.mins}</span>
                <span style={{ display:'inline-flex', alignItems:'center', gap:3, color:T.amberDeep, fontWeight:700 }}>
                  <Icon name="star" size={12} color={T.amberDeep} fill /> {a.pts}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Activity router
// ─────────────────────────────────────────────────────────────
function ActivityScreen({ nav, id }) {
  const a = MIND_ACTIVITIES.find(x=>x.id===id) || MIND_ACTIVITIES[0];
  if (a.id === 'match')  return <MatchGame nav={nav} a={a} />;
  if (a.id === 'ground') return <Grounding nav={nav} a={a} />;
  if (a.id === 'scan')   return <BodyScan  nav={nav} a={a} />;
  return <Breathing nav={nav} />; // box breathing reuses the existing session
}

// completion panel shared by games/exercises
function ActivityDone({ nav, a, awarded }) {
  React.useEffect(() => { PointsStore.add(a.pts, a.title); }, []);
  return (
    <div className="anim-pop" style={{ height:'100%', background:'linear-gradient(180deg,#EAF3EA,#FAFAF9)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 30px', textAlign:'center' }}>
      <div style={{ width:96, height:96, borderRadius:'50%', background:T.greenSoft, display:'grid', placeItems:'center' }}><Icon name="check" size={52} color={T.green} stroke={2.2} /></div>
      <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:26, marginTop:20 }}>Nice reset.</div>
      <div style={{ fontSize:15, color:T.inkSoft, marginTop:10, maxWidth:280, lineHeight:1.45 }}>
        Your attention shifted off the loop, and your HRV nudged up <b className="mono" style={{ color:T.green }}>+5ms</b>.
      </div>
      <div style={{ marginTop:16, display:'inline-flex', alignItems:'center', gap:8, padding:'9px 16px', borderRadius:999, background:T.ink, color:T.cream, fontSize:14, fontWeight:700 }}>
        <Icon name="star" size={15} color="#20160A" fill /> +{a.pts} focus points
      </div>
      <button onClick={()=>nav.pop()} style={{ marginTop:26, padding:'15px 32px', border:'none', cursor:'pointer', borderRadius:16, background:T.ink, color:T.cream, fontSize:15.5, fontWeight:700, fontFamily:T.sans }}>Done</button>
    </div>
  );
}

// ── Pair match: a light memory game (~1 min) ──
const MATCH_TILES = [
  { k:'leaf',    tone:'green' },
  { k:'star',    tone:'amber' },
  { k:'heart',   tone:'plum'  },
  { k:'moon',    tone:'blue'  },
  { k:'wind',    tone:'green' },
  { k:'sparkle', tone:'amber' },
];
function shuffle(arr) { const a=[...arr]; for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

function MatchGame({ nav, a }) {
  const [deck] = React.useState(() => shuffle(MATCH_TILES.concat(MATCH_TILES).map((t,i)=>({ ...t, uid:i }))));
  const [flipped, setFlipped] = React.useState([]);   // uids currently face-up (max 2)
  const [matched, setMatched] = React.useState([]);   // matched keys
  const [moves, setMoves] = React.useState(0);
  const [secs, setSecs] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const won = matched.length === MATCH_TILES.length;

  React.useEffect(() => { if (done || won) return; const t = setInterval(()=>setSecs(s=>s+1),1000); return ()=>clearInterval(t); }, [done, won]);
  React.useEffect(() => { if (won) { const t=setTimeout(()=>setDone(true), 650); return ()=>clearTimeout(t); } }, [won]);

  const tap = (tile) => {
    if (flipped.length===2 || flipped.includes(tile.uid) || matched.includes(tile.k)) return;
    const nf = [...flipped, tile.uid];
    setFlipped(nf);
    if (nf.length === 2) {
      setMoves(m=>m+1);
      const [a0,b0] = nf.map(uid => deck.find(d=>d.uid===uid));
      if (a0.k === b0.k) { setTimeout(()=>{ setMatched(m=>[...m,a0.k]); setFlipped([]); }, 380); }
      else { setTimeout(()=>setFlipped([]), 760); }
    }
  };

  if (done) return <ActivityDone nav={nav} a={a} />;

  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:'linear-gradient(180deg,#ECE5F2,#FAFAF9 46%)', paddingBottom:30 }}>
      <PushHeader nav={nav} title="Pair match" />
      <div style={{ padding:'2px 22px 0' }}>
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:26, lineHeight:1.1 }}>Match the calm pairs</div>
        <div style={{ fontSize:14, color:T.inkSoft, marginTop:6 }}>A light task to pull your focus off the loop.</div>

        <div style={{ display:'flex', gap:10, marginTop:16 }}>
          <Chip bg="#fff" color={T.inkSoft} style={{ border:`1px solid ${T.lineSoft}` }}><Icon name="timer" size={13} color={T.stone} /> <span className="mono">{String(Math.floor(secs/60)).padStart(1,'0')}:{String(secs%60).padStart(2,'0')}</span></Chip>
          <Chip bg="#fff" color={T.inkSoft} style={{ border:`1px solid ${T.lineSoft}` }}><span className="mono">{moves}</span> moves</Chip>
          <Chip bg="#fff" color={T.inkSoft} style={{ border:`1px solid ${T.lineSoft}` }}><span className="mono">{matched.length}/{MATCH_TILES.length}</span> pairs</Chip>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:11, marginTop:18 }}>
          {deck.map(tile => {
            const isUp = flipped.includes(tile.uid) || matched.includes(tile.k);
            const tm = ACT_TONE[tile.tone];
            return (
              <button key={tile.uid} onClick={()=>tap(tile)} style={{ aspectRatio:'1/1', border:'none', cursor:'pointer', borderRadius:18, padding:0,
                background: isUp ? tm.s : T.ink, display:'grid', placeItems:'center', position:'relative',
                boxShadow: isUp ? 'none' : '0 4px 12px rgba(26,24,20,.14)', transition:'background .25s ease, transform .18s ease',
                transform: matched.includes(tile.k) ? 'scale(.94)' : 'scale(1)', opacity: matched.includes(tile.k) ? .72 : 1 }}>
                {isUp
                  ? <Icon name={tile.k} size={34} color={tm.c} fill={tile.k==='heart'||tile.k==='star'} />
                  : <span style={{ fontFamily:T.serif, fontWeight:700, fontSize:26, color:'rgba(255,244,224,.5)' }}>?</span>}
              </button>
            );
          })}
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:18, justifyContent:'center', color:T.stone, fontSize:12.5 }}>
          <Icon name="star" size={14} color={T.amberDeep} fill /> Finish to earn {a.pts} focus points
        </div>
      </div>
    </div>
  );
}

// ── 5-4-3-2-1 senses grounding ──
const GROUND_STEPS = [
  { n:5, sense:'see',   verb:'look for', prompt:'things you can see', icon:'insights' },
  { n:4, sense:'feel',  verb:'notice',   prompt:'things you can touch', icon:'heart' },
  { n:3, sense:'hear',  verb:'listen for', prompt:'sounds around you', icon:'bell' },
  { n:2, sense:'smell', verb:'find',     prompt:'things you can smell', icon:'wind' },
  { n:1, sense:'taste', verb:'notice',   prompt:'thing you can taste', icon:'sparkle' },
];
function Grounding({ nav, a }) {
  const [i, setI] = React.useState(0);
  const [done, setDone] = React.useState(false);
  if (done) return <ActivityDone nav={nav} a={a} />;
  const s = GROUND_STEPS[i];
  return (
    <div style={{ height:'100%', background:'linear-gradient(180deg,#E4F0E4,#FAFAF9 55%)', display:'flex', flexDirection:'column', paddingBottom:30 }}>
      <PushHeader nav={nav} title="5-4-3-2-1" />
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 32px', textAlign:'center' }}>
        <div style={{ display:'flex', gap:7, marginBottom:30 }}>
          {GROUND_STEPS.map((_,k)=><span key={k} style={{ width:k===i?26:8, height:8, borderRadius:999, background:k<=i?T.green:'rgba(26,24,20,.14)', transition:'all .3s ease' }} />)}
        </div>
        <div key={i} className="anim-pop" style={{ width:96, height:96, borderRadius:28, background:T.greenSoft, display:'grid', placeItems:'center' }}>
          <Icon name={s.icon} size={46} color={T.green} />
        </div>
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:64, lineHeight:1, marginTop:22, color:T.ink }}>{s.n}</div>
        <div style={{ fontFamily:T.serif, fontSize:22, marginTop:6, color:T.ink }}>{s.verb} {s.prompt}</div>
        <div style={{ fontSize:14, color:T.inkSoft, marginTop:10 }}>Take your time. Name each one to yourself.</div>
      </div>
      <div style={{ padding:'0 26px' }}>
        <button onClick={()=> i<GROUND_STEPS.length-1 ? setI(i+1) : setDone(true)} style={{ width:'100%', padding:'16px', border:'none', cursor:'pointer',
          borderRadius:16, background:T.ink, color:T.cream, fontSize:16, fontWeight:700, fontFamily:T.sans }}>
          {i<GROUND_STEPS.length-1 ? 'Next' : 'Finish'}
        </button>
      </div>
    </div>
  );
}

// ── 60-second body scan ──
const SCAN_PARTS = ['your shoulders','your jaw','your hands','your chest','your stomach','your legs','your whole body'];
function BodyScan({ nav, a }) {
  const [i, setI] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const per = Math.round(60 / SCAN_PARTS.length);
  React.useEffect(() => {
    if (done) return;
    const t = setTimeout(() => { if (i < SCAN_PARTS.length-1) setI(i+1); else setDone(true); }, per*1000);
    return () => clearTimeout(t);
  }, [i, done]);
  if (done) return <ActivityDone nav={nav} a={a} />;
  return (
    <div style={{ height:'100%', background:'linear-gradient(180deg,#43381F,#2A2620)', color:'#fff', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', position:'relative', textAlign:'center', padding:'0 34px' }}>
      <button onClick={()=>nav.pop()} style={{ position:'absolute', top:60, left:20, border:'none', background:'transparent', cursor:'pointer' }}><Icon name="chevL" size={26} color="rgba(255,255,255,.7)" /></button>
      <div style={{ position:'relative', width:150, height:150, display:'grid', placeItems:'center', marginBottom:34 }}>
        <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:'radial-gradient(circle, rgba(245,166,35,.4), transparent 70%)', animation:'mirrBreathe 3.4s ease-in-out infinite' }} />
        <Icon name="leaf" size={54} color={T.amberSoft} />
      </div>
      <div style={{ fontSize:13, letterSpacing:'1.5px', textTransform:'uppercase', color:'rgba(255,255,255,.5)', fontWeight:700 }}>Soften</div>
      <div key={i} className="anim-fade" style={{ fontFamily:T.serif, fontSize:30, marginTop:10, lineHeight:1.2 }}>{SCAN_PARTS[i]}</div>
      <div style={{ display:'flex', gap:6, marginTop:30 }}>
        {SCAN_PARTS.map((_,k)=><span key={k} style={{ width:8, height:8, borderRadius:'50%', background:k<=i?T.amberSoft:'rgba(255,255,255,.2)', transition:'background .4s ease' }} />)}
      </div>
      <button onClick={()=>setDone(true)} style={{ marginTop:34, padding:'12px 26px', cursor:'pointer', borderRadius:999,
        border:'1px solid rgba(255,255,255,.3)', background:'rgba(255,255,255,.1)', color:'#fff', fontSize:14, fontWeight:700, fontFamily:T.sans }}>Finish now</button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Calendar — clean, iOS-native day view. mirr overlays where your
// body usually strains and offers a recovery block.
// ─────────────────────────────────────────────────────────────
const CAL_START = 8, CAL_END = 18, HOUR_H = 60;
function parseHM(t) { const [h,m] = t.split(':').map(Number); return h + m/60; }
function CalendarScreen({ nav }) {
  const nowH = 13 + 25/60;                 // 13:25, matches the nudge demo
  const days = [['S',6],['M',7],['T',8],['W',9],['T',10],['F',11],['S',12]];
  const evs = EVENTS.map(e => {
    const start = parseHM(e.time);
    const dur = e.type==='deep_work' ? 1.5 : 1;
    return { ...e, start, dur };
  });
  return (
    <div className="noscroll" style={{ height:'100%', overflowY:'auto', background:T.creamCard, paddingBottom:30 }}>
      {/* nav-bar */}
      <div style={{ position:'sticky', top:0, zIndex:6, background:'rgba(255,255,255,.9)', backdropFilter:'blur(14px)', borderBottom:`1px solid ${T.lineSoft}` }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'58px 16px 6px' }}>
          <button onClick={()=>nav.pop()} style={{ border:'none', background:'transparent', cursor:'pointer', display:'flex', alignItems:'center', gap:2, color:T.amberDeep, fontFamily:T.sans, fontSize:16, fontWeight:600 }}>
            <Icon name="chevL" size={24} color={T.amberDeep} /> April
          </button>
          <div style={{ display:'flex', alignItems:'center', gap:16 }}>
            <Icon name="target" size={21} color={T.amberDeep} />
            <Icon name="plus" size={22} color={T.amberDeep} />
          </div>
        </div>
        {/* weekday strip */}
        <div style={{ display:'flex', padding:'4px 8px 10px' }}>
          {days.map(([lbl,dt]) => {
            const today = dt===8;
            return (
              <div key={dt} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                <span style={{ fontSize:11, fontWeight:600, color: today?T.red:T.stone, letterSpacing:'.5px' }}>{lbl}</span>
                <span style={{ width:32, height:32, borderRadius:'50%', display:'grid', placeItems:'center', fontFamily:T.sans, fontSize:15.5, fontWeight:today?700:500,
                  background: today?T.red:'transparent', color: today?'#fff':T.ink }}>{dt}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* all-day mirr banner */}
      <div style={{ display:'flex', gap:10, alignItems:'center', margin:'12px 16px 4px', padding:'11px 13px', borderRadius:14, background:T.cream, border:`1px solid ${T.amber}55` }}>
        <NudgeGlyph size={30} />
        <div style={{ flex:1, fontSize:12.5, color:T.inkSoft, lineHeight:1.35 }}><b style={{ color:T.ink }}>mirr:</b> your 14:00 board meeting is usually your hardest hour. Tap the recovery block below to protect 15 minutes.</div>
      </div>

      {/* time grid */}
      <div style={{ position:'relative', margin:'8px 0 0', padding:'0 16px' }}>
        <div style={{ position:'relative', height:(CAL_END-CAL_START)*HOUR_H }}>
          {/* hour lines */}
          {Array.from({length:CAL_END-CAL_START+1}).map((_,k)=>{
            const h = CAL_START+k;
            return (
              <div key={h} style={{ position:'absolute', top:k*HOUR_H, left:0, right:0, display:'flex', alignItems:'flex-start', gap:8 }}>
                <span className="mono" style={{ width:44, textAlign:'right', fontSize:11, color:T.stone, transform:'translateY(-6px)' }}>{String(h).padStart(2,'0')}:00</span>
                <span style={{ flex:1, height:1, background:T.lineSoft, marginTop:-1 }} />
              </div>
            );
          })}

          {/* recovery block (mirr suggestion) before the board meeting */}
          <button onClick={()=>nav.push('preEvent')} style={{ position:'absolute', top:(13.75-CAL_START)*HOUR_H, height:HOUR_H*0.25-4, left:60, right:8,
            border:`1.5px dashed ${T.green}`, background:T.greenSoft+'99', borderRadius:9, cursor:'pointer', display:'flex', alignItems:'center', gap:7, padding:'0 11px', fontFamily:T.sans }}>
            <Icon name="wind" size={14} color={T.green} />
            <span style={{ fontSize:12, fontWeight:700, color:T.green }}>Recovery block · added by mirr</span>
          </button>

          {/* events */}
          {evs.map(e => {
            const m = MOODS[e.mood] || MOODS.calm;
            const clickable = e.status==='next' || e.patternId;
            return (
              <button key={e.id} disabled={!clickable}
                onClick={()=> e.status==='next' ? nav.push('preEvent') : e.patternId ? nav.push('pattern', e.patternId) : null}
                style={{ position:'absolute', top:(e.start-CAL_START)*HOUR_H+2, height:e.dur*HOUR_H-6, left:60, right:8,
                  border:'none', cursor: clickable?'pointer':'default', textAlign:'left', borderRadius:10, padding:'7px 11px 7px 13px', overflow:'hidden',
                  background:m.soft, borderLeft:`3px solid ${m.color}`, fontFamily:T.sans, opacity: e.status==='past'?.7:1 }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <span style={{ fontSize:13.5, fontWeight:700, color:T.ink }}>{e.title}</span>
                  {e.status==='next' && <span style={{ fontSize:9.5, fontWeight:800, color:m.color, letterSpacing:'.5px' }}>NEXT</span>}
                </div>
                <div style={{ fontSize:11.5, color:T.inkSoft, marginTop:1 }}>{e.time} · {e.attendees} {e.attendees>1?'people':'person'}</div>
              </button>
            );
          })}

          {/* now line */}
          <div style={{ position:'absolute', top:(nowH-CAL_START)*HOUR_H, left:52, right:8, display:'flex', alignItems:'center', zIndex:3 }}>
            <span style={{ width:9, height:9, borderRadius:'50%', background:T.red, flexShrink:0 }} />
            <span style={{ flex:1, height:2, background:T.red }} />
          </div>
        </div>
      </div>

      <div style={{ textAlign:'center', fontSize:11.5, color:T.stone, marginTop:14, display:'flex', alignItems:'center', gap:6, justifyContent:'center' }}>
        <Icon name="link" size={13} color={T.stone} /> Synced with your Apple Calendar
      </div>
    </div>
  );
}

Object.assign(window, { PointsBadge, PointsToast, MindfulBanner, ActivityScreen, MatchGame, Grounding, BodyScan, CalendarScreen });

// ─────────────────────────────────────────────────────────────
// Energy curve — the Home anchor. An organic free-flowing curve the
// "now" value rides along across the day (Rise-style), no gridded axis.
// ─────────────────────────────────────────────────────────────
function EnergyCurve() {
  const W = 300, H = 150, TOP = 22, BOT = 128, span = [6, 20];
  const pts = [
    { h:6.0,  v:0.54, mood:null },
    { h:9.0,  v:0.66, mood:'calm' },
    { h:11.5, v:0.40, mood:'tense' },
    { h:13.42,v:0.44, mood:'now' },
    { h:14.0, v:0.29, mood:'heavy' },
    { h:16.5, v:0.75, mood:'flow' },
    { h:19.5, v:0.57, mood:null },
  ];
  const col = { calm:'#7FB98A', tense:'#F5A623', heavy:'#E88872', flow:'#B39AD0' };
  const X = h => ((h-span[0])/(span[1]-span[0]))*W;
  const Y = v => BOT - v*(BOT-TOP);
  const P = pts.map(p => ({ ...p, x:X(p.h), y:Y(p.v) }));
  let d = `M ${P[0].x.toFixed(1)} ${P[0].y.toFixed(1)}`;
  for (let i=0;i<P.length-1;i++){
    const p0=P[i-1]||P[i], p1=P[i], p2=P[i+1], p3=P[i+2]||p2;
    const c1x=p1.x+(p2.x-p0.x)/6, c1y=p1.y+(p2.y-p0.y)/6;
    const c2x=p2.x-(p3.x-p1.x)/6, c2y=p2.y-(p3.y-p1.y)/6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  const now = P.find(p=>p.mood==='now');
  const nf = (now.x/W).toFixed(2);
  return (
    <Card tone="paper" pad={16} style={{ overflow:'hidden' }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:6 }}>
        <div className="mono"><b style={{ fontSize:30, fontWeight:500, color:T.ink, letterSpacing:'-1px' }}>44</b><span style={{ fontSize:12.5, color:T.inkSoft, marginLeft:6 }}>of 100 · now</span></div>
        <span className="mono" style={{ fontSize:11, letterSpacing:'1px', textTransform:'uppercase', color:T.amber, border:`1px solid rgba(245,166,35,.35)`, borderRadius:999, padding:'4px 10px' }}>Alert</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:'auto', display:'block', overflow:'visible' }}>
        <defs>
          <linearGradient id="ecStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a7a52"/><stop offset={nf} stopColor="#F5A623"/><stop offset="1" stopColor="#FFC85C"/>
          </linearGradient>
          <linearGradient id="ecFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(245,166,35,.22)"/><stop offset="1" stopColor="rgba(245,166,35,0)"/>
          </linearGradient>
        </defs>
        <path d={`${d} L ${W} ${BOT} L 0 ${BOT} Z`} fill="url(#ecFill)"/>
        <path d={d} fill="none" stroke="url(#ecStroke)" strokeWidth="3" strokeLinecap="round"/>
        {P.filter(p=>p.mood&&p.mood!=='now').map((p,i)=>(
          <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="4" fill={T.creamCard} stroke={col[p.mood]} strokeWidth="2"/>
        ))}
        <line x1={now.x.toFixed(1)} y1={now.y.toFixed(1)} x2={now.x.toFixed(1)} y2={BOT} stroke="rgba(245,166,35,.3)" strokeWidth="1" strokeDasharray="2 3"/>
        <circle cx={now.x.toFixed(1)} cy={now.y.toFixed(1)} r="11" fill="#F5A623" opacity=".18" style={{ animation:'mirrBreathe 2.8s ease-in-out infinite' }}/>
        <circle cx={now.x.toFixed(1)} cy={now.y.toFixed(1)} r="5" fill="#F5A623"/>
        <circle cx={now.x.toFixed(1)} cy={now.y.toFixed(1)} r="2" fill="#201603"/>
      </svg>
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:2, padding:'0 2px' }}>
        {['06','09','now','14','16','20'].map((t,i)=>(
          <span key={i} className="mono" style={{ fontSize:10, color: t==='now'?T.amber:T.stone }}>{t}</span>
        ))}
      </div>
    </Card>
  );
}

// bento grid of secondary signals (2–3 data points each, scannable)
function HomeSignals() {
  const cells = [
    { label:'HRV',        val:'58', u:'ms',  sub:'−6 vs baseline',   c:T.amberSoft, icon:'pulse' },
    { label:'Sleep',      val:'A',  u:'',    sub:'7h 12m · 24% deep', c:T.green,     icon:'moon' },
    { label:'Resting HR', val:'58', u:'bpm', sub:'Steady all morning', c:T.red,      icon:'heart' },
    { label:'Recovery',   val:'72', u:'%',   sub:'+4 vs your average', c:T.green,    icon:'timer' },
  ];
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
      {cells.map(c => (
        <Card key={c.label} tone="paper" pad={15}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ width:28, height:28, borderRadius:9, background:T.peach, border:`1px solid ${T.lineSoft}`, display:'grid', placeItems:'center' }}><Icon name={c.icon} size={15} color={c.c} /></span>
            <span className="mono" style={{ fontSize:10.5, letterSpacing:'.8px', textTransform:'uppercase', color:T.inkSoft }}>{c.label}</span>
          </div>
          <div className="mono" style={{ fontSize:29, fontWeight:500, letterSpacing:'-1px', marginTop:10, lineHeight:1, color:c.c }}>{c.val}<span style={{ fontSize:13, color:T.inkSoft, marginLeft:4 }}>{c.u}</span></div>
          <div style={{ fontSize:12.5, color:T.inkSoft, marginTop:6 }}>{c.sub}</div>
        </Card>
      ))}
    </div>
  );
}

Object.assign(window, { EnergyCurve, HomeSignals });
