import { useState } from 'react';
import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import { IconStar } from '../components/icons';
import { AMEX_BLUE, AMEX_DARK, AMEX_GOLD } from '../constants';

export default function AceScreen({ hole, onContinue }) {
  const [particles] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      x: 50 + Math.cos((i / 12) * Math.PI * 2) * 40,
      y: 50 + Math.sin((i / 12) * Math.PI * 2) * 40,
      delay: i * 0.07,
    }))
  );

  return (
    <div style={{
      height: '100%',
      background: `linear-gradient(160deg, #00175A 0%, ${AMEX_BLUE} 60%, #B5A469 100%)`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28, position: 'relative', overflow: 'hidden',
      animation: 'fadeIn 0.5s ease',
    }}>
      <AmexHeader />
      {particles.map((p, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${p.x}%`, top: `${p.y}%`,
          width: 8, height: 8, borderRadius: '50%',
          background: i % 2 === 0 ? AMEX_GOLD : '#fff',
          animation: `floatUp 1.5s ease-out ${p.delay}s both`,
        }} />
      ))}

      <div style={{
        width: 120, height: 120, borderRadius: '50%',
        background: 'rgba(255,255,255,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 24,
        animation: 'starBurst 0.6s cubic-bezier(0.34,1.56,0.64,1) both',
        boxShadow: '0 0 60px rgba(181,164,105,0.5)',
      }}>
        <IconStar size={60} color={AMEX_GOLD} />
      </div>

      <div style={{ color: AMEX_GOLD, fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 }}>Hole in One!</div>
      <div style={{ color: '#fff', fontSize: 48, fontWeight: 900, textAlign: 'center', lineHeight: 1, marginBottom: 8, textShadow: '0 4px 24px rgba(0,0,0,0.3)' }}>ACE!</div>
      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 17, marginBottom: 4 }}>{hole.name}</div>
      <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginBottom: 32 }}>
        Hole {hole.number} · {hole.yards} yds · {hole.course}
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.12)', borderRadius: 16,
        padding: '14px 24px', marginBottom: 32, width: '100%',
        border: '1px solid rgba(181,164,105,0.3)',
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, textAlign: 'center', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6 }}>Under Review</div>
        <div style={{ color: '#fff', fontSize: 14, textAlign: 'center', lineHeight: 1.5 }}>
          Your ace is being verified by your golf pro and playing partners before the jackpot is awarded.
        </div>
      </div>

      <Btn onClick={onContinue} color={AMEX_GOLD} textColor={AMEX_DARK} style={{ fontWeight: 800 }}>
        Share Your Moment →
      </Btn>
    </div>
  );
}
