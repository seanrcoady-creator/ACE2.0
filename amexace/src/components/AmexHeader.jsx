import { AMEX_DARK, AMEX_BLUE, AMEX_GOLD, formatJackpot } from '../constants';

export default function AmexHeader({ jackpot, onHome }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30,
      paddingTop: 54, paddingBottom: 10, paddingLeft: 18, paddingRight: 18,
      background: `linear-gradient(180deg,${AMEX_DARK}EE 0%,${AMEX_DARK}AA 70%,transparent 100%)`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      pointerEvents: 'none',
    }}>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 8, pointerEvents: 'all', cursor: onHome ? 'pointer' : 'default' }}
        onClick={onHome}
      >
        <div style={{
          width: 28, height: 28, borderRadius: 6,
          background: `linear-gradient(135deg,${AMEX_BLUE},#0142A0)`,
          border: `1px solid ${AMEX_GOLD}55`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: '-apple-system,system-ui', fontWeight: 900, fontSize: 14, color: AMEX_GOLD,
        }}>A</div>
        <div style={{ lineHeight: 1 }}>
          <div style={{ color: AMEX_GOLD, fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase' }}>American Express</div>
          <div style={{ color: '#fff', fontSize: 12, fontWeight: 800, letterSpacing: 0.5 }}>ACE JACKPOT</div>
        </div>
      </div>
      {jackpot !== undefined && (
        <div style={{
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
          border: `1px solid ${AMEX_GOLD}44`,
          borderRadius: 20, padding: '4px 12px', pointerEvents: 'all',
        }}>
          <div style={{
            fontSize: 14, fontWeight: 800,
            background: `linear-gradient(90deg,${AMEX_GOLD},#E8D89A,${AMEX_GOLD})`,
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            animation: 'shimmer 3s linear infinite',
          }}>{formatJackpot(jackpot)}</div>
        </div>
      )}
    </div>
  );
}
