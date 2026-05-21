import { useState } from 'react';
import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import { IconCheck } from '../components/icons';
import { AMEX_BLUE, AMEX_DARK, AMEX_GOLD } from '../constants';
import { DB } from '../db';

export default function YearLimitScreen({ onSetReminder, onContinue }) {
  const [reminderSet, setReminderSet] = useState(false);
  const nextYear = new Date().getFullYear() + 1;

  const handleReminder = () => {
    DB.log('reminder_set', { for: `${nextYear}-01-01`, reason: 'annual_limit_reached' });
    setReminderSet(true);
    if ('Notification' in window) {
      Notification.requestPermission().then(p => {
        if (p === 'granted') {
          new Notification('AmexAce Jackpot Resumes!', {
            body: `The $5M annual jackpot pool has reset. Get on the course!`,
          });
        }
      });
    }
    if (onSetReminder) onSetReminder();
  };

  return (
    <div style={{
      height: '100%', background: AMEX_DARK,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28, textAlign: 'center', animation: 'fadeIn 0.5s ease', position: 'relative',
    }}>
      <AmexHeader />
      <div style={{ fontSize: 56, marginBottom: 20 }}>🏁</div>
      <div style={{ color: AMEX_GOLD, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 }}>Annual Limit Reached</div>
      <div style={{ color: '#fff', fontSize: 26, fontWeight: 800, marginBottom: 12, lineHeight: 1.2 }}>
        The $5M Jackpot Pool<br />Has Been Awarded
      </div>
      <div style={{
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 20, padding: '20px 24px', marginBottom: 24, width: '100%',
      }}>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.6, marginBottom: 12 }}>
          The total annual jackpot of <strong style={{ color: AMEX_GOLD }}>$5,000,000</strong> has been fully distributed for {new Date().getFullYear()}. The jackpot pool resets on <strong style={{ color: '#fff' }}>1 January {nextYear}</strong>.
        </div>
        <div style={{ background: `${AMEX_GOLD}15`, border: `1px solid ${AMEX_GOLD}33`, borderRadius: 14, padding: '14px 18px' }}>
          <div style={{ color: AMEX_GOLD, fontSize: 13, fontWeight: 700, marginBottom: 4 }}>✓ You&apos;re still eligible</div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
            The monthly <strong style={{ color: '#fff' }}>$200,000 prize draw</strong> continues year-round. Every #amexace upload still counts as an entry.
          </div>
        </div>
      </div>

      {!reminderSet ? (
        <Btn onClick={handleReminder} color={AMEX_BLUE} style={{ marginBottom: 12, fontWeight: 700 }}>
          🔔 Remind Me on 1 Jan {nextYear}
        </Btn>
      ) : (
        <div style={{
          background: 'rgba(52,199,89,0.15)', border: '1px solid rgba(52,199,89,0.3)',
          borderRadius: 14, padding: '14px 20px', marginBottom: 12, width: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <IconCheck size={18} color="#34C759" />
          <span style={{ color: '#34C759', fontSize: 15, fontWeight: 600 }}>Reminder set for 1 Jan {nextYear}</span>
        </div>
      )}
      <Btn onClick={onContinue} outline color="rgba(255,255,255,0.3)" textColor="rgba(255,255,255,0.5)">
        Continue to Monthly Draw
      </Btn>
    </div>
  );
}
