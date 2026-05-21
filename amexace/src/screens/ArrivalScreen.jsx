import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import PulseRing from '../components/PulseRing';
import { IconFlag } from '../components/icons';
import { AMEX_BLUE, AMEX_DARK, AMEX_GOLD } from '../constants';

export default function ArrivalScreen({ hole, onRecord, onDismiss, vibrating, holePaused, yearLimitReached }) {
  return (
    <div style={{
      height: '100%', background: AMEX_DARK,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28, animation: 'fadeIn 0.4s ease',
    }}>
      <div style={{ position: 'relative', width: 120, height: 120, marginBottom: 32 }}>
        {[0, 0.5, 1].map(d => <PulseRing key={d} color={AMEX_BLUE} delay={d} />)}
        <div style={{
          width: 120, height: 120, borderRadius: '50%',
          background: `linear-gradient(135deg, ${AMEX_BLUE}, #0142A0)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 0 40px rgba(1,111,208,0.6)`,
          animation: 'glow 2s ease-in-out infinite',
        }}>
          <IconFlag size={40} />
        </div>
      </div>

      {vibrating && (
        <div style={{
          background: 'rgba(52,199,89,0.15)', border: '1px solid rgba(52,199,89,0.4)',
          borderRadius: 12, padding: '6px 16px', marginBottom: 16,
          color: '#34C759', fontSize: 13, fontWeight: 600,
          animation: 'fadeIn 0.3s ease',
        }}>
          📳 Vibration Triggered
        </div>
      )}

      <AmexHeader />
      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>
        GPS Detected
      </div>
      <div style={{ color: '#fff', fontSize: 30, fontWeight: 800, textAlign: 'center', lineHeight: 1.2, marginBottom: 8 }}>
        You&apos;ve arrived at a<br />Par-3 Tee Box!
      </div>
      <div style={{
        background: `rgba(181,164,105,0.15)`, borderRadius: 12,
        padding: '10px 20px', marginBottom: 8,
      }}>
        <div style={{ color: AMEX_GOLD, fontSize: 16, fontWeight: 700, textAlign: 'center' }}>{hole.name}</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textAlign: 'center' }}>
          Hole {hole.number} · {hole.yards} yds · Par 3
        </div>
      </div>
      <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, marginBottom: 20, textAlign: 'center' }}>
        {hole.course}
      </div>

      {holePaused && (
        <div style={{
          background: 'rgba(255,59,48,0.1)', border: '1px solid rgba(255,59,48,0.3)',
          borderRadius: 14, padding: '12px 16px', marginBottom: 16, width: '100%',
          animation: 'fadeIn 0.3s ease',
        }}>
          <div style={{ color: '#FF3B30', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>⛔ Jackpot Ineligible</div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, lineHeight: 1.4 }}>
            You&apos;ve previously won the jackpot on this hole. It&apos;s on a 6-month cooldown. You can still record and enter the{' '}
            <span style={{ color: AMEX_GOLD, fontWeight: 600 }}>$200k monthly draw</span>.
          </div>
        </div>
      )}

      {yearLimitReached && !holePaused && (
        <div style={{
          background: 'rgba(255,59,48,0.1)', border: '1px solid rgba(255,59,48,0.3)',
          borderRadius: 14, padding: '12px 16px', marginBottom: 16, width: '100%',
        }}>
          <div style={{ color: '#FF3B30', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>🏁 Annual Pool Exhausted</div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, lineHeight: 1.4 }}>
            No jackpot available until 1 Jan {new Date().getFullYear() + 1}. Monthly draw still open!
          </div>
        </div>
      )}

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Btn onClick={onRecord} color={AMEX_BLUE}>🎥 Record This Hole</Btn>
        <Btn onClick={onDismiss} outline color="rgba(255,255,255,0.5)" textColor="rgba(255,255,255,0.7)">Not Now</Btn>
      </div>
    </div>
  );
}
