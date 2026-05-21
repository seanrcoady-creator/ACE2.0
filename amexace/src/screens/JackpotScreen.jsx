import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import { AMEX_BLUE, AMEX_DARK, AMEX_GOLD, formatJackpot } from '../constants';

export default function JackpotScreen({ amount, hole, onDone }) {
  return (
    <div style={{
      height: '100%',
      background: `linear-gradient(160deg, ${AMEX_DARK} 0%, ${AMEX_BLUE} 50%, ${AMEX_GOLD}44 100%)`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28, animation: 'fadeIn 0.5s ease', textAlign: 'center', position: 'relative',
    }}>
      <AmexHeader />
      <div style={{ fontSize: 64, marginBottom: 16, animation: 'starBurst 0.6s ease both' }}>🏆</div>
      <div style={{ color: AMEX_GOLD, fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 }}>Verified &amp; Awarded</div>
      <div style={{ color: '#fff', fontSize: 32, fontWeight: 900, marginBottom: 4 }}>JACKPOT WON!</div>
      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, marginBottom: 24 }}>{hole.name} · {hole.course}</div>
      <div style={{
        fontSize: 64, fontWeight: 900,
        background: `linear-gradient(90deg,${AMEX_GOLD},#fff,${AMEX_GOLD})`,
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        animation: 'shimmer 2s linear infinite',
        marginBottom: 8,
      }}>{formatJackpot(amount)}</div>
      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginBottom: 40 }}>Jackpot has been reset to $0</div>
      <Btn onClick={onDone} color={AMEX_GOLD} textColor={AMEX_DARK} style={{ fontWeight: 800 }}>Back to Home</Btn>
    </div>
  );
}
