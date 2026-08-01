/* handoff-canvas.jsx — "ready to dev" artboard canvas.
   Each screen STATE is a static iOS-frame artboard, grouped by epic.
   Add screens by pushing to SECTIONS. Layout is computed in absolute coords
   so the host pan/zoom canvas sees one big bounded area. */

// ─────────────────────────────────────────────────────────────
// Layout constants
// ─────────────────────────────────────────────────────────────
const AB_W = 402, AB_H = 874, LABEL_H = 50;
const COL_GAP = 96, ROW_GAP = 118, MAXCOLS = 6;
const SEC_HEADER = 104, SEC_GAP = 78, MARGIN = 140, TOPBAR = 340;

// ─────────────────────────────────────────────────────────────
// Artboard label + frame
// ─────────────────────────────────────────────────────────────
function AbLabel({ id, name, state }) {
  return (
    <div style={{ height: LABEL_H, display:'flex', alignItems:'center', gap:10 }}>
      <span className="mono" style={{ fontSize:11.5, fontWeight:600, color:T.cream, background:T.ink,
        padding:'4px 9px', borderRadius:7, letterSpacing:'.3px', whiteSpace:'nowrap', flexShrink:0 }}>{id}</span>
      <span style={{ fontSize:15, fontWeight:700, color:T.ink, whiteSpace:'nowrap' }}>{name}</span>
      {state && <span style={{ fontSize:13, fontWeight:600, color:'#8C8478' }}>· {state}</span>}
    </div>
  );
}

function Artboard({ ab, x, y }) {
  return (
    <div style={{ position:'absolute', left:x, top:y, width:AB_W }}>
      <AbLabel id={ab.id} name={ab.name} state={ab.state} />
      <div className="ab-device" style={{ borderRadius:48, boxShadow:'0 30px 70px rgba(26,24,20,.16)' }}>
        <IOSDevice dark={!!ab.dark}>{ab.render()}</IOSDevice>
      </div>
    </div>
  );
}

function SectionHead({ sec, x, y, width }) {
  return (
    <div style={{ position:'absolute', left:x, top:y, width }}>
      <div style={{ display:'flex', alignItems:'baseline', gap:14 }}>
        <span className="mono" style={{ fontSize:14, fontWeight:600, color:T.amberDeep, letterSpacing:'.5px', whiteSpace:'nowrap', flexShrink:0 }}>{sec.code}</span>
        <span style={{ fontFamily:T.serif, fontWeight:600, fontSize:30, color:T.ink, whiteSpace:'nowrap' }}>{sec.title}</span>
      </div>
      {sec.subtitle && <div style={{ fontSize:15, color:'#6B6358', marginTop:6, maxWidth:760, lineHeight:1.45 }}>{sec.subtitle}</div>}
      <div style={{ height:2, background:'rgba(26,24,20,.12)', marginTop:16, borderRadius:2 }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Canvas — lays out all sections
// ─────────────────────────────────────────────────────────────
function Canvas({ sections }) {
  const items = [];
  let y = TOPBAR;
  let pageRight = 0;

  sections.forEach(sec => {
    const n = sec.artboards.length;
    const cols = Math.min(n, MAXCOLS);
    const rowW = cols * AB_W + (cols - 1) * COL_GAP;
    items.push(<SectionHead key={'h'+sec.code} sec={sec} x={MARGIN} y={y} width={rowW} />);
    const ay = y + SEC_HEADER;
    sec.artboards.forEach((ab, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = MARGIN + col * (AB_W + COL_GAP);
      const aby = ay + row * (AB_H + LABEL_H + ROW_GAP);
      items.push(<Artboard key={ab.id + ab.state} ab={ab} x={x} y={aby} />);
    });
    const rows = Math.ceil(n / cols);
    y = ay + rows * (AB_H + LABEL_H + ROW_GAP) - ROW_GAP + SEC_GAP;
    pageRight = Math.max(pageRight, MARGIN + rowW);
  });

  const totalW = pageRight + MARGIN;
  const totalH = y + MARGIN;

  return (
    <div style={{ position:'relative', width:totalW, height:totalH }}>
      {/* masthead */}
      <div style={{ position:'absolute', left:MARGIN, top:70 }}>
        <Wordmark size={40} />
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:26, color:T.ink, marginTop:14 }}>
          Frontend — ready to dev
        </div>
        <div style={{ fontSize:15, color:'#6B6358', marginTop:6, maxWidth:680, lineHeight:1.5 }}>
          Every screen and every state from the UI/UX backlog, in the production visual system. One artboard per state — build 1:1.
        </div>
      </div>
      {items}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  SCREEN RENDERERS
// ═══════════════════════════════════════════════════════════════════

// Shared onboarding bottom nav (dots + CTA)
function OnbNav({ active, total = 3, cta, secondary }) {
  return (
    <div style={{ position:'absolute', left:0, right:0, bottom:46, padding:'0 28px',
      display:'flex', flexDirection:'column', gap:16, alignItems:'center' }}>
      <div style={{ display:'flex', gap:7 }}>
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} style={{ width: i===active?22:8, height:8, borderRadius:999,
            background: i===active ? T.ink : 'rgba(26,24,20,.25)' }} />
        ))}
      </div>
      <div style={{ width:'100%', padding:'16px', borderRadius:16, background:T.ink, color:T.cream,
        fontSize:16, fontWeight:700, fontFamily:T.sans, textAlign:'center', boxShadow:'0 10px 24px rgba(26,24,20,.22)' }}>{cta}</div>
      {secondary && <div style={{ color:T.inkSoft, fontSize:14, fontWeight:600, fontFamily:T.sans, textDecoration:'underline' }}>{secondary}</div>}
    </div>
  );
}

function Skip() {
  return <div style={{ position:'absolute', top:62, right:22, fontFamily:T.sans, fontSize:14, fontWeight:600, color:T.inkSoft, zIndex:3 }}>Skip</div>;
}

// ── P1-004 · Welcome — page 1: hero ──
function WelcomeHero() {
  return (
    <div style={{ height:'100%', position:'relative', background:T.amber }}>
      <Skip />
      <div style={{ height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', paddingBottom:118 }}>
        <Wordmark size={34} />
        <div style={{ fontFamily:T.sans, fontWeight:500, fontSize:15, color:T.inkSoft, marginTop:9, letterSpacing:'.2px' }}>See yourself clearly.</div>
        <img src={asset('assets/mirr-illustration.png')} alt="" style={{ width:'90%', objectFit:'contain', filter:'saturate(1.02)', marginTop:18 }} />
      </div>
      <OnbNav active={0} cta="Continue" />
    </div>
  );
}

// ── P1-004 · Welcome — page 2: how it works ──
function WelcomeHow() {
  return (
    <div style={{ height:'100%', position:'relative', background:T.cream }}>
      <Skip />
      <div style={{ height:'100%', display:'flex', flexDirection:'column', justifyContent:'center', padding:'0 34px' }}>
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:37, lineHeight:1.07, textWrap:'pretty' }}>
          An AI that reads your body in real time.
        </div>
        <div style={{ fontSize:15.5, lineHeight:1.5, color:T.inkSoft, marginTop:14, maxWidth:300 }}>
          mirr fuses your heart-rate variability, sleep and recovery into a live model of your nervous system, then predicts the moments about to test you.
        </div>
        <div style={{ marginTop:26, display:'flex', flexDirection:'column', gap:10 }}>
          {HOWITWORKS.map((s,i)=>(
            <div key={i} style={{ display:'flex', alignItems:'center', gap:14, background:'rgba(26,24,20,.05)', borderRadius:16, padding:'13px 16px' }}>
              <div className="mono" style={{ fontSize:19, fontWeight:600, color:T.amberDeep, minWidth:66, whiteSpace:'nowrap' }}>{s.n}</div>
              <div style={{ fontSize:13.5, color:T.inkSoft, lineHeight:1.3 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <OnbNav active={1} cta="Continue" />
    </div>
  );
}

// ── P1-004 · Welcome — page 3: the point ──
function WelcomePoint() {
  return (
    <div style={{ height:'100%', position:'relative', background:T.amber }}>
      <div style={{ height:'100%', display:'flex', flexDirection:'column', justifyContent:'center', padding:'0 34px' }}>
        <SectionLabel style={{ color:T.inkSoft }}>The point</SectionLabel>
        <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:39, lineHeight:1.07, marginTop:14 }}>
          We coach the moment that matters.
        </div>
        <div style={{ fontSize:15.5, lineHeight:1.5, color:T.inkSoft, marginTop:14, maxWidth:300 }}>
          A nudge before the meeting that tightens you. A name for the feeling. One small thing to do.
        </div>
        <div style={{ marginTop:28, background:'rgba(26,24,20,.06)', borderRadius:18, padding:'14px 15px', display:'flex', gap:12, alignItems:'center' }}>
          <div style={{ width:40, height:40, borderRadius:'50%', overflow:'hidden', flexShrink:0, boxShadow:'inset 0 0 0 1.5px rgba(255,255,255,.5)' }}>
            <img src={asset('assets/coach-badge.svg')} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
          </div>
          <div>
            <div style={{ fontSize:13.5, fontWeight:700 }}>Your body’s getting ahead of you</div>
            <div style={{ fontSize:12.5, color:T.inkSoft, marginTop:2 }}>Board meeting in 35 min. How are you feeling?</div>
          </div>
        </div>
      </div>
      <OnbNav active={2} cta="Connect your wearable" secondary="I’ll do this later" />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  SECTIONS
// ═══════════════════════════════════════════════════════════════════
const SECTIONS = [
  {
    code: 'UI-P1-004',
    title: 'Welcome & Value Proposition',
    subtitle: '3-page swipeable intro, no sign-in wall. Skip is always visible on pages 1–2. Page 3 swaps the CTA to “Connect your wearable” with an “I’ll do this later” escape. Per-element fade-in, horizontal swipe between pages.',
    artboards: [
      { id:'P1-004 · 1/3', name:'Welcome', state:'Hero', dark:false, render:()=> <WelcomeHero /> },
      { id:'P1-004 · 2/3', name:'Welcome', state:'How it works', dark:false, render:()=> <WelcomeHow /> },
      { id:'P1-004 · 3/3', name:'Welcome', state:'The point', dark:false, render:()=> <WelcomePoint /> },
    ],
  },
];

ReactDOM.createRoot(document.getElementById('root')).render(<Canvas sections={SECTIONS} />);
