import { useState } from 'react';
import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import { IconCheck, IconInstagram } from '../components/icons';
import { AMEX_BLUE, AMEX_DARK } from '../constants';
import { DB } from '../db';

export default function ShareScreen({ hole, onDone }) {
  const [step, setStep] = useState('edit'); // edit | upload | done
  const [progress, setProgress] = useState(0);

  const startUpload = () => {
    DB.log('instagram_share', { context: 'ace', hole: hole.number, course: hole.course });
    setStep('upload');
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) { p = 100; clearInterval(t); setStep('done'); }
      setProgress(Math.min(p, 100));
    }, 200);
  };

  if (step === 'done') return (
    <div style={{
      height: '100%', background: AMEX_DARK,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28, animation: 'fadeIn 0.4s ease',
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        background: 'rgba(52,199,89,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 20, border: '2px solid #34C759',
      }}>
        <IconCheck size={36} color="#34C759" />
      </div>
      <div style={{ color: '#fff', fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Posted!</div>
      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, textAlign: 'center', marginBottom: 32 }}>
        Your ace is now on Instagram with <span style={{ color: AMEX_BLUE, fontWeight: 600 }}>#amexace</span>
      </div>
      <Btn onClick={onDone} color={AMEX_BLUE}>Back to Home</Btn>
    </div>
  );

  if (step === 'upload') return (
    <div style={{
      height: '100%', background: AMEX_DARK,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28,
    }}>
      <div style={{ marginBottom: 24 }}><IconInstagram size={56} /></div>
      <div style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Uploading to Instagram…</div>
      <div style={{ width: '100%', background: 'rgba(255,255,255,0.1)', borderRadius: 999, height: 8, overflow: 'hidden' }}>
        <div style={{
          height: '100%', background: 'linear-gradient(90deg,#f09433,#bc1888)',
          width: `${progress}%`, transition: 'width 0.15s ease', borderRadius: 999,
        }} />
      </div>
      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 12 }}>{Math.round(progress)}%</div>
    </div>
  );

  return (
    <div style={{ height: '100%', background: AMEX_DARK, display: 'flex', flexDirection: 'column', overflowY: 'auto', position: 'relative' }}>
      <AmexHeader />
      <div style={{ padding: '72px 24px 20px', background: `linear-gradient(180deg,${AMEX_BLUE}44,transparent)` }}>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Share Your Ace</div>
        <div style={{ color: '#fff', fontSize: 24, fontWeight: 700 }}>Edit &amp; Upload Video</div>
      </div>

      {/* Video preview */}
      <div style={{
        margin: '0 20px', borderRadius: 20, overflow: 'hidden',
        background: 'linear-gradient(160deg,#1a3a1a,#0f250f)',
        height: 200, position: 'relative',
        border: '2px solid rgba(181,164,105,0.3)',
      }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 40 }}>▶</div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>{hole.name} · Hole {hole.number}</div>
        </div>
        <div style={{
          position: 'absolute', bottom: 10, right: 12,
          background: 'rgba(1,111,208,0.8)', borderRadius: 6,
          padding: '3px 8px', color: '#fff', fontSize: 10, fontWeight: 700, letterSpacing: 1,
        }}>AMEX ACE</div>
      </div>

      {/* Edit tools */}
      <div style={{ margin: '16px 20px 0' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 }}>Quick Edits</div>
        <div style={{ display: 'flex', gap: 10 }}>
          {[['✂️', 'Trim'], ['🎵', 'Music'], ['✨', 'Filter'], ['📝', 'Caption']].map(([icon, label]) => (
            <div key={label} style={{
              flex: 1, background: 'rgba(255,255,255,0.07)', borderRadius: 12,
              padding: '12px 6px', textAlign: 'center', cursor: 'pointer',
            }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Caption preview */}
      <div style={{ margin: '16px 20px 0', background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '14px 16px' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 6 }}>Caption (auto-generated)</div>
        <div style={{ color: '#fff', fontSize: 14, lineHeight: 1.5 }}>
          Just made an ACE on hole {hole.number} at {hole.course}! 🏌️‍♂️⛳️ {hole.yards} yards of pure magic.{' '}
          <span style={{ color: AMEX_BLUE, fontWeight: 600 }}>#amexace</span>
          {' '}<span style={{ color: 'rgba(255,255,255,0.4)' }}>#holeInOne #golf #ace #golfer</span>
        </div>
      </div>

      {/* Upload button */}
      <div style={{ margin: '20px 20px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button onClick={startUpload} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
          background: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)',
          color: '#fff', border: 'none', borderRadius: 14, padding: '16px 24px',
          fontSize: 17, fontWeight: 700, cursor: 'pointer', width: '100%',
        }}>
          <IconInstagram size={22} />
          Post to Instagram
        </button>
        <Btn onClick={onDone} outline color="rgba(255,255,255,0.3)" textColor="rgba(255,255,255,0.5)">Skip for Now</Btn>
      </div>
    </div>
  );
}
