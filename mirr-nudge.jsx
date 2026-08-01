/* mirr-nudge.jsx, the hero moment: near-real-time nudge with custom sound + haptic */

// ── custom signature sound: two soft heartbeats → a calming C→G bloom ──
const mirrPlaySound = (() => {
  let ctx;
  return function play() {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.value = 0.9; master.connect(ctx.destination);
      // two low heartbeat thumps
      [0, 0.34].forEach(t => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(74, now + t);
        o.frequency.exponentialRampToValueAtTime(46, now + t + 0.18);
        g.gain.setValueAtTime(0.0001, now + t);
        g.gain.exponentialRampToValueAtTime(0.55, now + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + t + 0.24);
        o.connect(g); g.connect(master); o.start(now + t); o.stop(now + t + 0.28);
      });
      // calming two-note bloom (C5 → G5) with a soft octave shimmer
      [{ f: 523.25, t: 0.60 }, { f: 783.99, t: 0.84 }].forEach(({ f, t }) => {
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o2.type = 'sine';
        o.frequency.value = f; o2.frequency.value = f * 2.004;
        g.gain.setValueAtTime(0.0001, now + t);
        g.gain.exponentialRampToValueAtTime(0.30, now + t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + t + 1.15);
        o.connect(g); o2.connect(g); g.connect(master);
        o.start(now + t); o2.start(now + t); o.stop(now + t + 1.25); o2.stop(now + t + 1.25);
      });
    } catch (e) {}
  };
})();

// ── custom haptic pattern (works where the platform honours navigator.vibrate) ──
function mirrHaptic() {
  try { if (navigator.vibrate) navigator.vibrate([0, 55, 110, 55, 200, 90]); } catch (e) {}
}

// small mirr glyph used inside the notification
function NudgeGlyph({ size = 34 }) {
  return (
    <div style={{ width:size, height:size, borderRadius:9, background:T.amber, display:'grid', placeItems:'center',
      boxShadow:'inset 0 0 0 1px rgba(0,0,0,.08)', flexShrink:0 }}>
      <span style={{ fontFamily:T.serif, fontWeight:700, fontSize:size*0.5, color:'#20160A', lineHeight:1, letterSpacing:'-.5px' }}>
        m<span style={{ display:'inline-block', transform:'scaleX(-1)' }}>i</span>
      </span>
    </div>
  );
}

function NudgeExperience({ onClose, onBuzz, variantKey = 'board', nav }) {
  const V = (window.NUDGE_VARIANTS && window.NUDGE_VARIANTS[variantKey]) || window.NUDGE_VARIANTS.board;
  const isReply = V.kind === 'reply';
  const [phase, setPhase] = React.useState('incoming'); // incoming | result
  const [choice, setChoice] = React.useState(null);
  const [ripple, setRipple] = React.useState(0);

  const fire = React.useCallback(() => {
    mirrPlaySound(); mirrHaptic(); onBuzz && onBuzz();
    setRipple(r => r + 1);
  }, [onBuzz]);

  React.useEffect(() => { const t = setTimeout(fire, 260); return () => clearTimeout(t); }, [fire]);

  const pick = (opt) => {
    mirrHaptic();
    setChoice(opt);
    setTimeout(() => setPhase('result'), 420);
  };

  const runCta = () => {
    mirrHaptic();
    const act = V.ctaAction;
    onClose && onClose();
    if (!nav) return;
    if (act === 'match')    { nav.tab('journey'); setTimeout(()=>nav.push('activity','match'), 30); }
    else if (act === 'calendar') { nav.tab('home'); setTimeout(()=>nav.push('calendar'), 30); }
    else if (act === 'journey')  { nav.tab('journey'); }
  };

  const res = choice ? NUDGE.results[choice.id] : null;

  return (
    <div style={{ position:'absolute', inset:0, zIndex:90, borderRadius:40, overflow:'hidden',
      background:'linear-gradient(165deg,#2A2620 0%,#4A3C28 45%,#7A5A22 100%)', color:'#fff',
      fontFamily:T.sans, animation:'mirrFade .3s ease both' }}>
      {/* warm glow wallpaper */}
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 80% at 70% 8%, rgba(245,166,35,.42), rgba(0,0,0,0) 55%)' }} />

      {/* lock-screen clock */}
      <div style={{ position:'absolute', top:84, left:0, right:0, textAlign:'center', zIndex:1 }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'5px 12px', borderRadius:999,
          background:'rgba(255,255,255,.14)', backdropFilter:'blur(6px)', fontSize:12.5, fontWeight:600 }}>
          <Icon name="lock" size={13} color="#fff" /> Tuesday, April 8
        </div>
        <div style={{ fontFamily:T.serif, fontWeight:500, fontSize:74, lineHeight:1.05, marginTop:6, letterSpacing:'-1px' }}>13:25</div>
      </div>

      {phase === 'incoming' && (
        <div style={{ position:'absolute', left:14, right:14, top:208, zIndex:2 }}>
          {/* "reading your signal" live indicator */}
          <div style={{ display:'flex', justifyContent:'center', marginBottom:12 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'5px 12px', borderRadius:999,
              background:'rgba(0,0,0,.28)', backdropFilter:'blur(6px)', fontSize:11.5, fontWeight:600, letterSpacing:'.2px' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:T.red, animation:'mirrPulseDot 1.4s ease-in-out infinite' }} />
              mirr is reading your signal · live
            </div>
          </div>

          {/* the rich notification */}
          <div style={{ position:'relative' }}>
            {/* haptic ripples */}
            {[0,1].map(i => (
              <div key={ripple+'-'+i} style={{ position:'absolute', left:'50%', top:34, width:60, height:60, marginLeft:-30, marginTop:-30,
                borderRadius:'50%', border:`2px solid ${T.amber}`, animation:`mirrRipple 1.1s ease-out ${i*0.28}s both`, pointerEvents:'none' }} />
            ))}
            <div style={{ position:'relative', background:'rgba(252,248,240,.92)', backdropFilter:'blur(22px) saturate(150%)',
              borderRadius:24, padding:'15px 16px', color:T.ink, boxShadow:'0 18px 50px rgba(0,0,0,.4)',
              animation:'mirrSlideDown .6s cubic-bezier(.2,.9,.3,1.05) both' }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                <NudgeGlyph />
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:700, letterSpacing:'.3px' }}>MIRR.TO</div>
                  <div style={{ fontSize:11.5, color:T.stone }}>{V.context}</div>
                </div>
                <div style={{ fontSize:11.5, color:T.stone }}>now</div>
              </div>
              {V.ecosystem && (
                <div style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'3px 9px', borderRadius:999, background:'rgba(26,24,20,.06)', color:T.inkSoft, fontSize:11, fontWeight:700, marginBottom:9 }}>
                  <Icon name="link" size={12} color={T.inkSoft} /> from {V.ecosystem}
                </div>
              )}
              <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:18.5, lineHeight:1.2, marginBottom:6 }}>{V.title}</div>
              <div style={{ fontSize:13.5, lineHeight:1.45, color:T.inkSoft }}>{V.body}</div>

              {isReply ? <>
              {/* quick-reply options */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginTop:14 }}>
                {NUDGE.options.map(opt => {
                  const sel = choice && choice.id === opt.id;
                  const dim = choice && !sel;
                  return (
                    <button key={opt.id} onClick={() => pick(opt)} style={{ border:'none', cursor:'pointer', textAlign:'left',
                      padding:'11px 13px', borderRadius:14, fontFamily:T.sans, fontSize:13.5, fontWeight:600,
                      background: sel ? T.ink : 'rgba(26,24,20,.05)', color: sel ? T.cream : T.ink,
                      opacity: dim ? 0.35 : 1, transform: sel ? 'scale(1.04)' : 'none',
                      transition:'all .3s cubic-bezier(.3,1.3,.5,1)', boxShadow: sel ? '0 6px 16px rgba(245,166,35,.4)' : 'none' }}>
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              <div style={{ textAlign:'center', fontSize:11, color:T.stone, marginTop:11 }}>
                Tap to answer, no need to open the app
              </div>
              </> : (
                <button onClick={runCta} style={{ width:'100%', marginTop:14, padding:'13px', border:'none', cursor:'pointer',
                  borderRadius:14, background:T.ink, color:T.cream, fontSize:14.5, fontWeight:700, fontFamily:T.sans,
                  display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
                  {V.ctaLabel} <Icon name="arrowR" size={17} color={T.cream} />
                </button>
              )}
            </div>
          </div>

          <div style={{ display:'flex', justifyContent:'center', gap:14, marginTop:18 }}>
            <button onClick={fire} style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'8px 15px', borderRadius:999,
              border:'1px solid rgba(255,255,255,.3)', background:'rgba(255,255,255,.1)', color:'#fff', cursor:'pointer',
              fontSize:12.5, fontWeight:600, fontFamily:T.sans, backdropFilter:'blur(6px)' }}>
              <Icon name="bell" size={15} color="#fff" /> Replay sound + haptic
            </button>
          </div>
        </div>
      )}

      {phase === 'result' && res && (
        <div style={{ position:'absolute', left:14, right:14, bottom:26, top:208, zIndex:2, display:'flex', flexDirection:'column', justifyContent:'flex-end' }}>
          <div style={{ background:'rgba(252,248,240,.95)', backdropFilter:'blur(22px)', borderRadius:26, padding:'22px 20px 20px', color:T.ink,
            boxShadow:'0 18px 50px rgba(0,0,0,.4)', animation:'mirrSheetUp .4s cubic-bezier(.2,.8,.25,1) both' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:14 }}>
              <span style={{ width:34, height:34, borderRadius:'50%', background:T.amber, display:'grid', placeItems:'center' }}>
                <Icon name="check" size={19} color="#20160A" />
              </span>
              <span style={{ fontSize:12.5, fontWeight:700, letterSpacing:'.4px', color:T.stone }}>AFFECTIVE LABELLING</span>
            </div>
            <div style={{ fontFamily:T.serif, fontWeight:600, fontSize:23, lineHeight:1.15, marginBottom:10 }}>
              You named it: <span style={{ color:T.amberDeep }}>{res.headline}</span>
            </div>
            <div style={{ fontSize:14.5, lineHeight:1.5, color:T.inkSoft }}>{res.body}</div>
            <div style={{ marginTop:16, display:'inline-flex', alignItems:'center', gap:8, padding:'8px 13px', borderRadius:999,
              background:T.greenSoft, color:T.ink, fontSize:13, fontWeight:700 }}>
              <Icon name="pulse" size={15} color={T.green} /> {res.confidence}
            </div>
            <button onClick={onClose} style={{ width:'100%', marginTop:18, padding:'15px', border:'none', cursor:'pointer',
              borderRadius:16, background:T.ink, color:T.cream, fontSize:15, fontWeight:700, fontFamily:T.sans }}>
              Back to mirr
            </button>
            {res.confidence.startsWith('+') && (
              <button onClick={onClose} style={{ width:'100%', marginTop:8, padding:'13px', border:'none', cursor:'pointer',
                borderRadius:16, background:'transparent', color:T.amberDeep, fontSize:14, fontWeight:700, fontFamily:T.sans }}>
                Start a physiological sigh →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { NudgeExperience, mirrPlaySound, mirrHaptic });
