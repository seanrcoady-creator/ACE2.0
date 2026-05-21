export default function PulseRing({ color, delay = 0 }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, borderRadius: '50%',
      border: `2px solid ${color}`,
      animation: `ripple 2s ease-out ${delay}s infinite`,
      pointerEvents: 'none',
    }} />
  );
}
