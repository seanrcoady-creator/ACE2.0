import { useState } from 'react';
import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import { IconInstagram } from '../components/icons';
import { AMEX_BLUE, AMEX_DARK, AMEX_GOLD } from '../constants';
import { DB } from '../db';

export default function NearMissScreen({ hole, onUpload, onSkip }) {
  const [step, setStep] = useState('prompt'); // prompt | upload | done
  const [progress, setProgress] = useState(0);
  const [type, setType] = useState(null);

  const startUpload = () => {
    DB.log('monthly_draw_entry', { hole: hole.number, course: hole.course, type });
    DB.log('instagram_share', { context: 'nearmiss', type });
    setStep('upload');
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 18 + 6;
      if (p >= 100) { p = 100; clearInterval(t); setStep('done'); }
      setProgress(Math.min(p, 100));
    }, 200);
  };

  if (step === 'done') return (
    <div style={{ height: '100%', background: AMEX_DARK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 28, animation: 'fadeIn 0.4s ease', textAlign: 'center' }}>
      <div style={{ fontSize: 60, marginBottom: 20 }}>🎟️</div>
      <div style={{ color: AMEX_GOLD, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 }}>Entry Received!</div>
      <div style={{ color: '#fff', fontSize: 24, fontWeight: 800, marginBottom: 12 }}>You&apos;re in the Draw!</div>
      <div style={{
        background: `linear-gradient(135deg, rgba(1,111,208,0.2), rgba(181,164,105,0.15))`,
        border: '1px solid rgba(181,164,105,0.3)',
        borderRadius: 20, padding: '20px 24px', marginBottom: 28, width: '100%',
      }}>
        <div style={{ color: AMEX_GOLD, fontSize: 36, fontWeight: 900, marginBottom: 4 }}>$200,000</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Monthly Prize Draw</div>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 8 }}>Winner announced last Friday of each month</div>
      </div>
      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 32, lineHeight: 1.5 }}>
        Your clip was posted with <span style={{ color: AMEX_BLUE, fontWeight: 600 }}>#amexace</span> — good luck! 🏌️
      </div>
      <Btn onClick={onUpload} color={AMEX_BLUE}>Back to Home</Btn>
    </div>
  );

  if (step === 'upload') return (
    <div style={{ height: '100%', background: AMEX_DARK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 28 }}>
      <div style={{ marginBottom: 24 }}><IconInstagram size={56} /></div>
      <div style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Uploading to Instagram…</div>
      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 28 }}>
        Entering you in the <span style={{ color: AMEX_GOLD, fontWeight: 600 }}>$200k monthly draw</span>
      </div>
      <div style={{ width: '100%', background: 'rgba(255,255,255,0.1)', borderRadius: 999, height: 8, overflow: 'hidden' }}>
        <div style={{ height: '100%', background: 'linear-gradient(90deg,#f09433,#bc1888)', width: `${progress}%`, transition: 'width 0.15s ease', borderRadius: 999 }} />
      </div>
      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 12 }}>{Math.round(progress)}%</div>
    </div>
  );

  return (
    <div style={{ height: '100%', background: AMEX_DARK, display: 'flex', flexDirection: 'column', overflowY: 'auto', paddingBottom: 40, position: 'relative' }}>
      <AmexHeader />
      <div style={{ padding: '72px 24px 24px', background: `linear-gradient(180deg,rgba(181,164,105,0.15) 0%,transparent 100%)` }}>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>No Ace — But…</div>
        <div style={{ color: '#fff', fontSize: 26, fontWeight: 800, lineHeight: 1.2 }}>Got a Great Moment?</div>
      </div>

      <div style={{
        margin: '0 20px 20px',
        background: `linear-gradient(135deg,${AMEX_BLUE}33,${AMEX_GOLD}22)`,
        border: `1px solid ${AMEX_GOLD}44`,
        borderRadius: 20, padding: '18px 20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <div style={{ fontSize: 32 }}>🎟️</div>
          <div>
            <div style={{ color: AMEX_GOLD, fontSize: 18, fontWeight: 800 }}>Win $200,000</div>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>AmexAce Monthly Prize Draw</div>
          </div>
        </div>
        <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 1.5 }}>
          Upload your near miss or funny golf moment to Instagram with{' '}
          <span style={{ color: AMEX_BLUE, fontWeight: 600 }}>#amexace</span>{' '}
          for automatic entry into our <strong style={{ color: '#fff' }}>$200,000 monthly draw</strong>. Every upload = one entry.
        </div>
      </div>

      <div style={{ margin: '0 20px 20px' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 }}>What have you got?</div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[['🎯', 'Near Miss', 'So close it hurts', 'nearmiss'], ['😂', 'Funny Moment', 'Golf bloopers are gold', 'funny']].map(([emoji, label, sub, val]) => (
            <div key={val} onClick={() => setType(val)} style={{
              flex: 1, borderRadius: 18, padding: '18px 14px', textAlign: 'center', cursor: 'pointer',
              background: type === val ? `${AMEX_BLUE}33` : 'rgba(255,255,255,0.06)',
              border: type === val ? `2px solid ${AMEX_BLUE}` : '2px solid rgba(255,255,255,0.08)',
              transition: 'all 0.2s',
            }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{emoji}</div>
              <div style={{ color: '#fff', fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{label}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        margin: '0 20px 16px', borderRadius: 16, overflow: 'hidden',
        background: 'linear-gradient(160deg,#1a1a3a,#0f0f25)',
        height: 140, position: 'relative',
        border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6,
      }}>
        <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: 36 }}>▶</div>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>{hole.name} · Hole {hole.number}</div>
        <div style={{ position: 'absolute', bottom: 10, right: 12, background: 'rgba(1,111,208,0.7)', borderRadius: 6, padding: '3px 8px', color: '#fff', fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>AMEX ACE</div>
      </div>

      {type && (
        <div style={{ margin: '0 20px 20px', background: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: '12px 14px', animation: 'slideUp 0.3s ease' }}>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 6 }}>Auto Caption</div>
          <div style={{ color: '#fff', fontSize: 13, lineHeight: 1.5 }}>
            {type === 'nearmiss'
              ? `Lip out on hole ${hole.number} at ${hole.course}… so close! 😤⛳️`
              : `When golf has other plans 😂 Hole ${hole.number} at ${hole.course}`}
            {' '}<span style={{ color: AMEX_BLUE, fontWeight: 600 }}>#amexace</span>
            {' '}<span style={{ color: 'rgba(255,255,255,0.35)' }}>#golf #golfer #amex200k</span>
          </div>
        </div>
      )}

      <div style={{ margin: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          onClick={type ? startUpload : undefined}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
            background: type ? 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' : 'rgba(255,255,255,0.1)',
            color: '#fff', border: 'none', borderRadius: 14, padding: '16px 24px',
            fontSize: 17, fontWeight: 700, cursor: type ? 'pointer' : 'default',
            width: '100%', opacity: type ? 1 : 0.5, transition: 'all 0.2s',
          }}
        >
          <IconInstagram size={22} />
          Upload &amp; Enter $200k Draw
        </button>
        <Btn onClick={onSkip} outline color="rgba(255,255,255,0.3)" textColor="rgba(255,255,255,0.4)">Skip</Btn>
      </div>
    </div>
  );
}
