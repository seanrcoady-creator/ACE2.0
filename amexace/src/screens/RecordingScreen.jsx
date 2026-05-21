import { useState, useEffect } from 'react';
import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export default function RecordingScreen({ hole, onAce, onNoAce }) {
  const [seconds, setSeconds] = useState(0);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    let t;
    if (recording) t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  return (
    <div style={{ height: '100%', background: '#000', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <AmexHeader />
      {/* Viewfinder */}
      <div style={{
        flex: 1, position: 'relative',
        background: 'linear-gradient(160deg,#0a1a0a 0%,#001a00 50%,#0a200a 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '45%', background: 'linear-gradient(180deg,#1a4a1a,#0f300f)', borderRadius: '60% 60% 0 0 / 20% 20% 0 0' }} />
        <div style={{ position: 'absolute', bottom: '42%', left: '50%', transform: 'translateX(-50%)', width: 4, height: 50, background: '#ccc' }} />
        <div style={{ position: 'absolute', bottom: '88%', left: 'calc(50% + 4px)', width: 20, height: 12, background: '#cc2233', borderRadius: '2px 2px 0 0' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '55%', background: 'linear-gradient(180deg,#87CEEB 0%,#E0F0FF 100%)', opacity: 0.15 }} />

        {recording && (
          <div style={{
            position: 'absolute', top: 80, left: 20,
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,0,0,0.5)', borderRadius: 8, padding: '6px 12px',
          }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF3B30', animation: 'pulse 1s ease-in-out infinite' }} />
            <span style={{ color: '#fff', fontSize: 14, fontWeight: 600, fontFamily: 'monospace' }}>{fmt(seconds)}</span>
          </div>
        )}

        {/* Corner guides */}
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{
            position: 'absolute',
            top: i < 2 ? 70 : 'auto', bottom: i >= 2 ? 20 : 'auto',
            left: i % 2 === 0 ? 20 : 'auto', right: i % 2 === 1 ? 20 : 'auto',
            width: 24, height: 24,
            borderTop: i < 2 ? '2px solid rgba(255,255,255,0.6)' : 'none',
            borderBottom: i >= 2 ? '2px solid rgba(255,255,255,0.6)' : 'none',
            borderLeft: i % 2 === 0 ? '2px solid rgba(255,255,255,0.6)' : 'none',
            borderRight: i % 2 === 1 ? '2px solid rgba(255,255,255,0.6)' : 'none',
          }} />
        ))}

        <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', borderRadius: 12, padding: '8px 18px' }}>
            <div style={{ color: '#fff', fontSize: 13, textAlign: 'center', fontWeight: 600 }}>
              {hole.name} · Hole {hole.number} · {hole.yards} yds
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{
        background: '#111', padding: '20px 24px 32px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
      }}>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 4 }}>
          {recording ? 'Recording in progress…' : 'Tap to start recording'}
        </div>
        <div
          onClick={() => setRecording(r => !r)}
          style={{
            width: 72, height: 72, borderRadius: '50%',
            border: '4px solid #fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            background: recording ? '#FF3B30' : 'transparent',
            transition: 'all 0.2s',
          }}
        >
          {recording
            ? <div style={{ width: 20, height: 20, borderRadius: 3, background: '#fff' }} />
            : <div style={{ width: 54, height: 54, borderRadius: '50%', background: '#fff' }} />
          }
        </div>

        {recording && seconds > 2 && (
          <div style={{ width: '100%', display: 'flex', gap: 12, animation: 'slideUp 0.3s ease' }}>
            <Btn onClick={onAce} color="#B5A469" style={{ fontSize: 15 }}>🏆 Record an ACE!</Btn>
            <Btn onClick={onNoAce} outline color="rgba(255,255,255,0.4)" textColor="rgba(255,255,255,0.6)" style={{ fontSize: 15 }}>🎬 Near Miss?</Btn>
          </div>
        )}
      </div>
    </div>
  );
}
