/* mirr-atoms.jsx, shared presentational components */

// ─────────────────────────────────────────────────────────────
// Icons (monoline)
// ─────────────────────────────────────────────────────────────
function Icon({ name, size = 24, color = 'currentColor', stroke = 1.9, fill = false }) {
  const p = { fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    home:    <><path {...p} d="M4 11.5 12 5l8 6.5"/><path {...p} d="M6 10.5V19h12v-8.5"/><path {...p} d="M10 19v-4h4v4"/></>,
    pulse:   <path {...p} d="M3 12h3.5l2-6 3.5 12 2.5-7 1.5 3H21"/>,
    insights:<><path {...p} d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z"/><circle {...p} cx="12" cy="12" r="3"/></>,
    coach:   <path {...p} d="M13 3 5 13h5l-1 8 8-10h-5z"/>,
    score:   <><path {...p} d="M12 4a4 4 0 0 0-4 4 3.5 3.5 0 0 0-1 6.5V17a3 3 0 0 0 5 2 3 3 0 0 0 5-2v-2.5A3.5 3.5 0 0 0 16 8a4 4 0 0 0-4-4Z"/><path {...p} d="M12 8v11"/></>,
    settings:<><circle {...p} cx="12" cy="12" r="3"/><path {...p} d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></>,
    bell:    <><path {...p} d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path {...p} d="M10 19a2 2 0 0 0 4 0"/></>,
    menu:    <><path {...p} d="M4 7h16M4 12h16M4 17h16"/></>,
    chevR:   <path {...p} d="M9 5l7 7-7 7"/>,
    chevL:   <path {...p} d="M15 5l-7 7 7 7"/>,
    chevDown:<path {...p} d="M5 9l7 7 7-7"/>,
    arrowR:  <><path {...p} d="M4 12h15"/><path {...p} d="M13 6l6 6-6 6"/></>,
    play:    <path d="M7 5l12 7-12 7z" fill={color}/>,
    moon:    <path {...p} d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10Z"/>,
    cal:     <><rect {...p} x="3" y="5" width="18" height="16" rx="2"/><path {...p} d="M3 9h18M8 3v4M16 3v4"/></>,
    check:   <path {...p} d="M5 12.5 10 17 19 6.5"/>,
    sparkle: <path {...p} d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>,
    wind:    <><path {...p} d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5"/><path {...p} d="M3 12h15a2.5 2.5 0 1 1-2.5 2.5"/><path {...p} d="M3 16h8a2 2 0 1 1-2 2"/></>,
    share:   <><path {...p} d="M12 15V4M8 8l4-4 4 4"/><path {...p} d="M5 12v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/></>,
    lock:    <><rect {...p} x="5" y="10" width="14" height="10" rx="2.5"/><path {...p} d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    heart:   <path d="M12 20s-7-4.6-7-9.5A3.5 3.5 0 0 1 12 8a3.5 3.5 0 0 1 7 2.5C19 15.4 12 20 12 20Z" fill={fill?color:'none'} stroke={color} strokeWidth={stroke} strokeLinejoin="round"/>,
    watch:   <><rect {...p} x="7" y="6" width="10" height="12" rx="3"/><path {...p} d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3"/></>,
    ring:    <><circle {...p} cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5" fill={color}/></>,
    plus:    <path {...p} d="M12 5v14M5 12h14"/>,
    clock:   <><circle {...p} cx="12" cy="12" r="8"/><path {...p} d="M12 8v4l3 2"/></>,
    people:  <><circle {...p} cx="9" cy="9" r="3"/><path {...p} d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path {...p} d="M16 6.2a3 3 0 0 1 0 5.6M16.5 19c0-2-.8-3.7-2-4.8a5.5 5.5 0 0 1 6 4.8"/></>,
    flag:    <><path {...p} d="M5 21V4M5 4h11l-2 4 2 4H5"/></>,
    target:  <><circle {...p} cx="12" cy="12" r="8"/><circle {...p} cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.4" fill={color}/></>,
    grid:    <><rect {...p} x="4" y="4" width="7" height="7" rx="1.6"/><rect {...p} x="13" y="4" width="7" height="7" rx="1.6"/><rect {...p} x="4" y="13" width="7" height="7" rx="1.6"/><rect {...p} x="13" y="13" width="7" height="7" rx="1.6"/></>,
    leaf:    <><path {...p} d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14Z"/><path {...p} d="M5.5 18.5c3-5 6.5-8.5 11-10.5"/></>,
    mic:     <><rect {...p} x="9" y="3" width="6" height="11" rx="3"/><path {...p} d="M6 11a6 6 0 0 0 12 0"/><path {...p} d="M12 17v4"/></>,
    star:    <path d="M12 3.5l2.5 5.4 5.9.7-4.4 4.1 1.2 5.8L12 16.7 6.8 19.5 8 13.7 3.6 9.6l5.9-.7z" fill={fill?color:'none'} stroke={color} strokeWidth={stroke} strokeLinejoin="round"/>,
    trophy:  <><path {...p} d="M7 4h10v4a5 5 0 0 1-10 0z"/><path {...p} d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M9 20h6M12 13v3"/></>,
    link:    <><path {...p} d="M9.5 14.5l5-5"/><path {...p} d="M11 7.5l1.2-1.2a3 3 0 0 1 4.5 4.5l-1.2 1.2"/><path {...p} d="M13 16.5l-1.2 1.2a3 3 0 0 1-4.5-4.5l1.2-1.2"/></>,
    timer:   <><circle {...p} cx="12" cy="13" r="7"/><path {...p} d="M12 13V9M9 3h6"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{ display:'block', flexShrink:0 }}>{paths[name]}</svg>;
}

// ─────────────────────────────────────────────────────────────
// Wordmark, typeset MIRR.TO with the mirrored R (Я)
// ─────────────────────────────────────────────────────────────
function Wordmark({ size = 40, color = T.ink }) {
  return (
    <div style={{ display:'inline-flex', alignItems:'baseline', fontFamily:T.serif, fontWeight:700, color,
      fontSize:size, letterSpacing:'.04em', lineHeight:1, userSelect:'none' }}>
      <span>MIR</span>
      <span style={{ display:'inline-block', transform:'scaleX(-1)' }}>R</span>
      <span>.TO</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// arc helpers
// ─────────────────────────────────────────────────────────────
function _pt(cx, cy, deg, r) { const a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
function _arc(cx, cy, a0, a1, r) {
  const [x0, y0] = _pt(cx, cy, a0, r), [x1, y1] = _pt(cx, cy, a1, r);
  const large = (a1 - a0) > 180 ? 1 : 0;
  return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${large} 1 ${x1.toFixed(2)},${y1.toFixed(2)}`;
}

// ─────────────────────────────────────────────────────────────
// HRV Ring, 270° arc, color by deviation, sweep-in animation
// ─────────────────────────────────────────────────────────────
function HRVRing({ hrv = 58, baseline = 64, size = 208, animate = true, live = true }) {
  const delta = hrv - baseline;
  const color = delta > 8 ? T.green : delta < -8 ? T.red : T.amberDeep;
  const cx = size / 2, cy = size / 2, r = size / 2 - 18, sw = 15;
  // map hrv to a 0..1 fill against a 20..100 display range
  const frac = Math.max(0.04, Math.min(1, (hrv - 20) / 80));
  const span = 270;
  const [shown, setShown] = React.useState(animate ? 0 : frac);
  React.useEffect(() => { if (!animate) return; const t = setTimeout(() => setShown(frac), 90); return () => clearTimeout(t); }, [frac, animate]);
  const valEnd = 225 + span * shown;
  return (
    <div style={{ position:'relative', width:size, height:size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <path d={_arc(cx, cy, 225, 495, r)} fill="none" stroke={T.line} strokeWidth={sw} strokeLinecap="round" />
        <path d={_arc(cx, cy, 225, valEnd, r)} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round"
          style={{ transition: animate ? 'all 1.1s cubic-bezier(.2,.8,.25,1)' : 'none' }} />
      </svg>
      {live && <div style={{ position:'absolute', inset:0, borderRadius:'50%', animation:'mirrBreathe 3.4s ease-in-out infinite',
        background:`radial-gradient(circle at 50% 46%, ${color}1F 0%, rgba(0,0,0,0) 62%)` }} />}
      <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:2 }}>
        <div style={{ fontFamily:T.mono, fontWeight:500, fontSize:size*0.27, color:T.ink, lineHeight:1, letterSpacing:'-1px' }}>{hrv}</div>
        <div style={{ fontFamily:T.mono, fontSize:12, color:T.stone, letterSpacing:'1px', marginTop:1 }}>ms HRV</div>
        <div style={{ marginTop:8, display:'inline-flex', alignItems:'center', gap:5, padding:'4px 10px', borderRadius:999,
          background:color+'1A', color, fontSize:12.5, fontWeight:700, fontFamily:T.sans }}>
          <span style={{ fontFamily:T.mono }}>{delta>0?'+':''}{delta}ms</span>
          <span style={{ opacity:.7, fontWeight:600 }}>vs baseline</span>
        </div>
      </div>
    </div>
  );
}

// polyvagal badge
function StatePill({ state = 'sympathetic', onInfo, big = false }) {
  const s = ANS[state];
  return (
    <button onClick={onInfo} style={{ display:'inline-flex', alignItems:'center', gap:9, border:'none', cursor:'pointer',
      padding: big ? '9px 15px' : '7px 13px', borderRadius:999, background:s.soft, fontFamily:T.sans }}>
      <span style={{ width:9, height:9, borderRadius:'50%', background:s.color, animation:'mirrPulseDot 2.6s ease-in-out infinite' }} />
      <span style={{ fontWeight:700, fontSize:big?16:14.5, color:T.ink }}>{s.label}</span>
      <span style={{ width:16, height:16, borderRadius:'50%', border:`1.5px solid ${s.color}`, color:s.color,
        fontSize:11, fontWeight:700, display:'grid', placeItems:'center', opacity:.8 }}>i</span>
    </button>
  );
}

// soft card
function Card({ children, tone = 'cream', style = {}, onClick, pad = 18, className = '' }) {
  const bg = { cream:T.creamCard, amber:T.amberSoft, peach:T.peach, paper:'#fff', sand:T.sand }[tone] || tone;
  return (
    <div className={className} onClick={onClick} style={{ background:bg, borderRadius:22, padding:pad,
      boxShadow:'0 1px 2px rgba(26,24,20,.04)', cursor:onClick?'pointer':'default', ...style }}>{children}</div>
  );
}

function Chip({ children, color = T.ink, bg, style = {} }) {
  return <span style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'3px 9px', borderRadius:999,
    background: bg || 'rgba(26,24,20,.06)', color, fontSize:12, fontWeight:600, fontFamily:T.sans, ...style }}>{children}</span>;
}

function Avatar({ size = 38, label = 'B' }) {
  return <div style={{ width:size, height:size, borderRadius:'50%', flexShrink:0,
    background:'linear-gradient(150deg,#FFC85C,#E08A1E)', color:T.ink, fontWeight:700, fontFamily:T.serif,
    fontSize:size*0.42, display:'grid', placeItems:'center', boxShadow:'inset 0 0 0 2px rgba(255,255,255,.5)' }}>{label}</div>;
}

// confidence semicircle
function ConfidenceMeter({ value = 86, size = 140 }) {
  const cx = size/2, cy = size/2, r = size/2 - 14, sw = 12;
  const f = Math.max(0, Math.min(1, value/100));
  const color = value >= 76 ? T.green : value >= 55 ? T.amberDeep : T.stone;
  const tier = value >= 76 ? 'Strong pattern' : value >= 68 ? 'Surfaced' : value >= 55 ? 'Emerging' : 'Still watching';
  return (
    <div style={{ width:size, height:size/2+24, position:'relative' }}>
      <svg width={size} height={size/2+8} viewBox={`0 0 ${size} ${size/2+8}`}>
        <path d={_arc(cx, cy, 270, 450, r)} fill="none" stroke={T.line} strokeWidth={sw} strokeLinecap="round" />
        <path d={_arc(cx, cy, 270, 270+180*f, r)} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round"
          style={{ transition:'all 1s cubic-bezier(.2,.8,.25,1)' }} />
      </svg>
      <div style={{ position:'absolute', top:size/2-28, left:0, right:0, textAlign:'center' }}>
        <div style={{ fontFamily:T.mono, fontWeight:600, fontSize:26, color:T.ink }}>{value}%</div>
        <div style={{ fontSize:12, color, fontWeight:700, marginTop:1 }}>{tier}</div>
      </div>
    </div>
  );
}

// sparkline with baseline
function Sparkline({ data = [], baseline, width = 300, height = 60, color = T.amberDeep, dots = false }) {
  if (!data.length) return null;
  const min = Math.min(...data, baseline ?? Infinity) - 4;
  const max = Math.max(...data, baseline ?? -Infinity) + 4;
  const x = i => (i/(data.length-1))*width;
  const y = v => height - ((v-min)/(max-min))*height;
  const d = data.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display:'block', overflow:'visible' }}>
      {baseline != null && <line x1="0" y1={y(baseline)} x2={width} y2={y(baseline)} stroke={T.stone} strokeWidth="1" strokeDasharray="3 4" opacity=".6" />}
      <path d={d} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {dots && data.map((v,i)=><circle key={i} cx={x(i)} cy={y(v)} r="2.6" fill={color} />)}
    </svg>
  );
}

// MSCI radar, 4 axes
function Radar({ branches, size = 240 }) {
  const cx = size/2, cy = size/2, R = size/2 - 36;
  const order = ['perceiving','using','managing','understanding']; // top,right,bottom,left
  const ang = { perceiving:0, using:90, managing:180, understanding:270 };
  const by = Object.fromEntries(branches.map(b=>[b.key,b]));
  const ptFor = (key, val) => _pt(cx, cy, ang[key], R*(val/100));
  const poly = (vals) => order.map(k=>ptFor(k, vals(by[k])).join(',')).join(' ');
  const grid = [25,50,75,100];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {grid.map(g=>(
        <polygon key={g} points={order.map(k=>_pt(cx,cy,ang[k],R*g/100).join(',')).join(' ')}
          fill="none" stroke={T.line} strokeWidth="1" />
      ))}
      {order.map(k=>{ const [x,y]=_pt(cx,cy,ang[k],R); return <line key={k} x1={cx} y1={cy} x2={x} y2={y} stroke={T.line} strokeWidth="1"/>; })}
      <polygon points={poly(b=>b.score-b.delta)} fill="none" stroke={T.stone} strokeWidth="1.6" strokeDasharray="4 4" opacity=".7" />
      <polygon points={poly(b=>b.score)} fill={T.amber+'4D'} stroke={T.amberDeep} strokeWidth="2.4"
        style={{ transformOrigin:'center', animation:'mirrScaleIn .7s cubic-bezier(.2,.8,.3,1.05) both' }} />
      {order.map(k=>{ const [x,y]=_pt(cx,cy,ang[k],R); return <circle key={k} cx={ptFor(k,by[k].score)[0]} cy={ptFor(k,by[k].score)[1]} r="3.5" fill={T.amberDeep}/>; })}
      {order.map(k=>{ const [x,y]=_pt(cx,cy,ang[k],R+16); return (
        <text key={k} x={x} y={y+4} textAnchor="middle" fontFamily={T.sans} fontSize="11.5" fontWeight="700" fill={T.inkSoft}>{by[k].label}</text>
      ); })}
    </svg>
  );
}

// horizontal impact bars
function ImpactBars({ rows }) {
  const maxV = Math.max(...rows.map(r=>Math.abs(r.delta)));
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:13 }}>
      {rows.map((r,i)=>{
        const pos = r.delta > 0; const w = (Math.abs(r.delta)/maxV)*100;
        return (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:96, fontSize:12.5, color:T.inkSoft, fontWeight:600, textAlign:'right', lineHeight:1.15 }}>{r.label}</div>
            <div style={{ flex:1, height:18, position:'relative' }}>
              <div style={{ position:'absolute', top:0, bottom:0, left:0, width:`${w}%`, borderRadius:6,
                background: pos ? T.green : T.red, opacity:.85 }} />
            </div>
            <div className="mono" style={{ width:42, fontSize:12.5, fontWeight:600, color: pos?T.green:T.red }}>{pos?'+':''}{r.delta}</div>
          </div>
        );
      })}
    </div>
  );
}

// dot rating (impact / effort)
function DotRating({ label, value, color = T.amberDeep }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
      <span style={{ fontSize:12, color:T.stone, fontWeight:600, width:46 }}>{label}</span>
      <div style={{ display:'flex', gap:4 }}>
        {[1,2,3,4,5].map(i=><span key={i} style={{ width:8, height:8, borderRadius:'50%',
          background: i<=value ? color : 'transparent', border:`1.5px solid ${i<=value?color:T.line}` }} />)}
      </div>
    </div>
  );
}

// bottom sheet
function Sheet({ open, onClose, children, height = 'auto', tone = T.overlay }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position:'absolute', inset:0, zIndex:80, display:'flex', alignItems:'flex-end',
      background:'rgba(26,24,20,.34)', animation:'mirrFade .25s ease both', borderRadius:40 }}>
      <div onClick={e=>e.stopPropagation()} style={{ width:'100%', background:tone, borderRadius:'28px 28px 40px 40px',
        padding:'10px 20px 30px', maxHeight:'88%', overflowY:'auto', animation:'mirrSheetUp .34s cubic-bezier(.2,.8,.25,1) both',
        border:`1px solid ${T.line}`, borderBottom:'none' }} className="noscroll">
        <div style={{ width:38, height:5, borderRadius:999, background:T.line, margin:'0 auto 14px' }} />
        {children}
      </div>
    </div>
  );
}

// toggle
function Toggle({ on, onChange }) {
  return (
    <button onClick={()=>onChange(!on)} style={{ width:50, height:30, borderRadius:999, border:'none', cursor:'pointer',
      background: on ? T.green : '#D8D2C6', position:'relative', transition:'background .2s ease', padding:0, flexShrink:0 }}>
      <span style={{ position:'absolute', top:3, left: on?23:3, width:24, height:24, borderRadius:'50%', background:'#fff',
        transition:'left .2s cubic-bezier(.3,1.4,.5,1)', boxShadow:'0 1px 3px rgba(0,0,0,.25)' }} />
    </button>
  );
}

// section label
function SectionLabel({ children, style = {} }) {
  return <div style={{ fontSize:12, fontWeight:700, letterSpacing:'1.2px', textTransform:'uppercase', color:T.stone, ...style }}>{children}</div>;
}

// ─────────────────────────────────────────────────────────────
// Coach avatar, a warm, friendly humanoid companion
// ─────────────────────────────────────────────────────────────
// Persona is a global so a single tweak "sticks" everywhere the coach appears
// (chat, home, insights, journey, onboarding). Props still win when passed.
function CoachAvatar({ size = 44, glow = false, style, color, name }) {
  const cfg = (typeof window !== 'undefined' && window.COACH_CFG) || {};
  const c = color || cfg.color || '#F5A623';
  const s = size;
  return (
    <div style={{ width:s, height:s, borderRadius:'50%', flexShrink:0, position:'relative', background:'#EFE9E2',
      boxShadow:'inset 0 0 0 1.5px rgba(255,255,255,.5)' + (glow ? `, 0 0 0 4px color-mix(in oklab, ${c} 32%, transparent)` : ''),
      display:'grid', placeItems:'center', overflow:'hidden' }}>
      <img src={asset('assets/coach-avatar.svg')} alt="" draggable="false"
        style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
    </div>
  );
}

Object.assign(window, { Icon, Wordmark, HRVRing, StatePill, Card, Chip, Avatar, ConfidenceMeter, Sparkline, Radar, ImpactBars, DotRating, Sheet, Toggle, SectionLabel, CoachAvatar });

// ─────────────────────────────────────────────────────────────
// Focus Points — tiny global store so points "stick" across every
// surface (Insights balance, suggestion accepts, completed games)
// without threading props through the whole tree.
// ─────────────────────────────────────────────────────────────
const PointsStore = (() => {
  let pts = 240;                       // Bia's running balance
  let toast = null;                    // last "+N" event, for a floating toast
  const subs = new Set();
  const emit = () => subs.forEach(f => f({ pts, toast }));
  return {
    get: () => pts,
    add: (n, reason) => { pts += n; toast = { n, reason, t: Date.now() }; emit();
      setTimeout(() => { toast = null; emit(); }, 2600); },
    sub: (f) => { subs.add(f); return () => subs.delete(f); },
  };
})();
function usePoints() {
  const [st, setSt] = React.useState({ pts: PointsStore.get(), toast: null });
  React.useEffect(() => PointsStore.sub(setSt), []);
  return [st.pts, PointsStore.add, st.toast];
}
// level thresholds for the points ring
const POINT_LEVELS = [
  { name:'Noticing',  min:0 },
  { name:'Tuning in', min:150 },
  { name:'Regulating',min:300 },
  { name:'In rhythm', min:500 },
];
function pointLevel(pts) {
  let i = 0; for (let k=0;k<POINT_LEVELS.length;k++) if (pts>=POINT_LEVELS[k].min) i=k;
  const cur = POINT_LEVELS[i], next = POINT_LEVELS[i+1];
  const frac = next ? (pts-cur.min)/(next.min-cur.min) : 1;
  return { cur, next, frac, index:i };
}
Object.assign(window, { PointsStore, usePoints, POINT_LEVELS, pointLevel });
