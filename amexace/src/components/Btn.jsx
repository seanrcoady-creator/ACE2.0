import { AMEX_BLUE } from '../constants';

export default function Btn({ children, onClick, color = AMEX_BLUE, textColor = '#fff', outline = false, small = false, style = {} }) {
  return (
    <button onClick={onClick} style={{
      background: outline ? 'transparent' : color,
      color: outline ? color : textColor,
      border: outline ? `2px solid ${color}` : 'none',
      borderRadius: 14,
      padding: small ? '10px 20px' : '16px 24px',
      fontSize: small ? 15 : 17,
      fontWeight: 600,
      fontFamily: '-apple-system, system-ui',
      width: '100%',
      cursor: 'pointer',
      letterSpacing: -0.3,
      ...style,
    }}>{children}</button>
  );
}
