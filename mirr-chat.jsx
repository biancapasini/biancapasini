/* mirr-chat.jsx, always-on coach chat (real, grounded in Bia's life data) + FAB */

function CoachFab({ onClick }) {
  return (
    <button onClick={onClick} aria-label="Talk to your coach" style={{ position:'absolute', right:16, bottom:98, zIndex:45,
      width:62, height:62, borderRadius:'50%', border:'none', cursor:'pointer', background:'transparent', padding:0,
      display:'grid', placeItems:'center', filter:'drop-shadow(0 10px 22px rgba(26,24,20,.32))' }}>
      <span style={{ position:'absolute', inset:0, borderRadius:'50%', border:`2px solid ${T.amber}`, animation:'mirrRipple 2.6s ease-out infinite', opacity:.5 }} />
      <CoachAvatar size={62} />
    </button>
  );
}

const STARTERS = [
  'I feel on edge, what’s going on?',
  'Why do board meetings hit me so hard?',
  'How do I protect my focus this afternoon?',
  'I’m dreading the board meeting.',
];

function TypingDots() {
  return (
    <div style={{ display:'flex', gap:5, padding:'4px 2px' }}>
      {[0,1,2].map(i=><span key={i} style={{ width:7, height:7, borderRadius:'50%', background:T.stone,
        animation:`mirrPulseDot 1.1s ease-in-out ${i*0.18}s infinite` }} />)}
    </div>
  );
}

const COACH_GREETING = {
  warm:    (n) => `Hi Bia, I’m ${n}. I can already see today’s been asking a lot of you. What’s on your mind?`,
  direct:  (n) => `Hi Bia, I’m ${n}. Today’s been demanding — let’s get to it. What’s on your mind?`,
  playful: (n) => `Hi Bia, I’m ${n}. Big day, huh? I’ve been watching your signals all morning. What’s going on?`,
};
const COACH_TONE_LINE = {
  warm:    'Be warm, gentle and reassuring — like a caring friend who happens to be wise.',
  direct:  'Be warm but direct and concise: name plainly what you see, then offer one clear next step.',
  playful: 'Be warm and lightly playful — a little humour and levity is welcome while still taking her seriously.',
};

function ChatCoach({ nav }) {
  const tone = (window.COACH_CFG && window.COACH_CFG.tone) || 'warm';
  const [msgs, setMsgs] = React.useState([
    { role:'coach', text:(COACH_GREETING[tone] || COACH_GREETING.warm)(COACH.name) },
  ]);
  const [input, setInput] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const scrollRef = React.useRef(null);

  React.useEffect(() => { const el = scrollRef.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs, busy]);

  const send = async (textArg) => {
    const text = (textArg ?? input).trim();
    if (!text || busy) return;
    const history = [...msgs, { role:'user', text }];
    setMsgs(history); setInput(''); setBusy(true);
    let reply = '';
    try {
      if (window.claude && window.claude.complete) {
        const persona = `Your name is ${COACH.name} and you are ${COACH.tagline}. ${COACH_TONE_LINE[tone] || COACH_TONE_LINE.warm}\n\n`;
        const messages = [
          { role:'user', content: persona + COACH_PRIMER },
          { role:'assistant', content: `Understood, I’m ${COACH.name}, here with Bia as her coach.` },
          ...history.map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text })),
        ];
        reply = await window.claude.complete({ messages });
      }
    } catch (e) { reply = ''; }
    if (!reply) {
      reply = 'I’m with you. It sounds like today’s carrying some weight, let’s take it one moment at a time. Want to try a slow breath together before the next thing?';
    }
    setMsgs(m => [...m, { role:'coach', text: reply.trim() }]);
    setBusy(false);
  };

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:T.paper }}>
      <PushHeader nav={nav} title={COACH.name} />
      <div ref={scrollRef} className="noscroll" style={{ flex:1, overflowY:'auto', padding:'4px 18px 14px' }}>
        {msgs.map((m, i) => m.role === 'user' ? (
          <div key={i} style={{ display:'flex', justifyContent:'flex-end', marginTop:12 }}>
            <div style={{ maxWidth:'80%', background:T.ink, color:T.cream, borderRadius:'18px 18px 6px 18px', padding:'11px 15px', fontSize:14.5, lineHeight:1.42 }}>{m.text}</div>
          </div>
        ) : (
          <div key={i} style={{ display:'flex', gap:9, marginTop:12 }}>
            <div style={{ marginTop:2 }}><CoachAvatar size={30} /></div>
            <div style={{ maxWidth:'80%', background:T.sand, color:T.ink, borderRadius:'6px 18px 18px 18px', padding:'12px 15px', fontFamily:T.serif, fontSize:15.5, lineHeight:1.45 }}>{m.text}</div>
          </div>
        ))}
        {busy && (
          <div style={{ display:'flex', gap:9, marginTop:12, alignItems:'center' }}>
            <CoachAvatar size={30} />
            <div style={{ background:T.sand, borderRadius:'6px 18px 18px 18px', padding:'10px 14px' }}><TypingDots /></div>
          </div>
        )}
        {msgs.length === 1 && !busy && (
          <div style={{ marginTop:16, display:'flex', flexDirection:'column', gap:8 }}>
            {STARTERS.map((s,i)=>(
              <button key={i} onClick={()=>send(s)} style={{ textAlign:'left', border:`1px solid ${T.line}`, background:T.creamCard, cursor:'pointer',
                borderRadius:14, padding:'11px 14px', fontFamily:T.sans, fontSize:14, color:T.inkSoft }}>{s}</button>
            ))}
          </div>
        )}
      </div>

      {/* input bar */}
      <div style={{ padding:'10px 16px 26px', borderTop:`1px solid ${T.lineSoft}`, background:'rgba(250,250,249,.92)', backdropFilter:'blur(10px)' }}>
        <div style={{ display:'flex', alignItems:'flex-end', gap:9 }}>
          <textarea value={input} onChange={e=>setInput(e.target.value)} rows={1}
            onKeyDown={e=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); send(); } }}
            placeholder="Tell me how you’re feeling…" style={{ flex:1, resize:'none', border:'none', outline:'none',
              background:'rgba(26,24,20,.05)', borderRadius:20, padding:'12px 16px', fontFamily:T.sans, fontSize:14.5, color:T.ink, maxHeight:90, lineHeight:1.4 }} />
          <button onClick={()=>send()} disabled={busy || !input.trim()} style={{ width:44, height:44, flexShrink:0, borderRadius:'50%', border:'none',
            cursor: busy||!input.trim() ? 'default':'pointer', background: input.trim()&&!busy ? T.ink : 'rgba(26,24,20,.1)', display:'grid', placeItems:'center' }}>
            <Icon name="arrowR" size={21} color={input.trim()&&!busy ? T.cream : T.stone} />
          </button>
        </div>
        <div style={{ textAlign:'center', fontSize:11, color:T.stone, marginTop:8 }}>mirr knows your patterns, sleep and your week.</div>
      </div>
    </div>
  );
}

Object.assign(window, { CoachFab, ChatCoach, TypingDots });
