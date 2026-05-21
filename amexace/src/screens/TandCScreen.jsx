import { useState, useRef } from 'react';
import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import { IconCheck } from '../components/icons';
import { AMEX_BLUE, AMEX_DARK, AMEX_GOLD, PARTNER_APPS } from '../constants';
import { DB } from '../db';

const SECTIONS = [
  ['1. Programme Overview', `The AmexAce Jackpot Programme ("Programme") is operated by American Express Services Europe Limited. Participation is open to eligible American Express Card Members aged 18 and over. The Programme tracks your GPS location to detect proximity to par-3 golf holes worldwide and prompts you to record your shot.`],
  ['2. Jackpot & Prize Structure', `2.1 The Annual Jackpot Pool is capped at USD $5,000,000 per calendar year (1 January – 31 December). Once the annual cap is reached, no further jackpot prizes will be awarded until 1 January of the following year.\n\n2.2 A single jackpot winner is ineligible to claim a further jackpot prize on the same hole for a minimum period of six (6) calendar months from the date of their verified win.\n\n2.3 For jackpot amounts exceeding USD $100,000, verification by two independent AmexAce Adjudicators is required in addition to the golf professional and playing partners.\n\n2.4 American Express reserves the right to audit, withhold, or void any prize where fraud, misrepresentation, or technical error is suspected.`],
  ['3. Monthly Prize Draw', `3.1 All registered Card Members who upload a golf video clip (including near misses or notable moments) to Instagram using the hashtag #amexace are automatically entered into the monthly USD $200,000 prize draw.\n\n3.2 One entry is awarded per qualifying upload, per calendar month. The winner is selected at random and announced on the last Friday of each month.\n\n3.3 Jackpot ineligibility does not affect monthly draw eligibility. Card Members whose jackpot hole is paused remain fully eligible for monthly draws.`],
  ['4. Data Collection & Use', `4.1 By using the AmexAce application, you consent to the collection, processing and storage of the following categories of personal and behavioural data:\n\n• GPS location data, including golf courses visited, holes played, and time of play\n• Playing partner information shared within the application\n• Device identifiers and session metadata\n• Social media sharing activity, including Instagram interactions\n• Video content metadata (duration, upload timestamps)\n• In-app interaction patterns and feature usage\n\n4.2 This data is processed under legitimate interests and your explicit consent for the purposes of: programme administration, prize verification, fraud prevention, and the improvement of American Express products and services.\n\n4.3 American Express may share aggregated, de-identified or identifiable data with carefully selected commercial partners for purposes including but not limited to: personalised marketing, lifestyle product recommendations, and targeted offers relevant to your interests and activity profile.\n\n4.4 You have the right to access, correct, or request deletion of your personal data at any time by contacting privacy@americanexpress.com. Withdrawal of consent may affect your ability to participate in the Programme.\n\n4.5 Data is retained for a period of seven (7) years in accordance with financial services regulations, or until consent is withdrawn, whichever is earlier.`],
  ['5. GPS & Device Permissions', `The application requires continuous GPS access to detect par-3 tee boxes. Location data is transmitted to AmexAce servers in real time during active sessions. Vibration, camera, and notification permissions are required for full functionality. You may revoke these permissions in your device settings at any time, though this will limit Programme features.`],
  ['6. Video Content', `By uploading video content to Instagram using #amexace, you grant American Express a non-exclusive, royalty-free, worldwide licence to use, reproduce, and distribute that content for marketing and promotional purposes across any media channel, without further compensation.`],
  ['7. Limitation of Liability', `American Express accepts no liability for GPS inaccuracies, missed detections, network failures, or any loss arising from participation in the Programme. The Programme may be suspended, amended, or terminated at any time with reasonable notice.`],
  ['8. Governing Law', `These Terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the English courts.`],
];

export default function TandCScreen({ onAccept }) {
  const [scrolled, setScrolled] = useState(false);
  const [checked, setChecked] = useState(false);
  const bodyRef = useRef(null);

  const handleScroll = () => {
    const el = bodyRef.current;
    if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 40) setScrolled(true);
  };

  return (
    <div style={{ height: '100%', background: AMEX_DARK, display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <AmexHeader />
      <div style={{
        padding: '72px 24px 16px',
        background: `linear-gradient(180deg,${AMEX_BLUE}33,transparent)`,
        flexShrink: 0,
      }}>
        <div style={{ color: AMEX_GOLD, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Before You Play</div>
        <div style={{ color: '#fff', fontSize: 24, fontWeight: 800, lineHeight: 1.2 }}>Terms &amp; Conditions</div>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 6 }}>Please read and scroll to the bottom to accept</div>
        <div style={{ marginTop: 14 }}>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>Eligible via AmEx or partner apps</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PARTNER_APPS.map(app => (
              <div key={app.id} style={{
                display: 'flex', alignItems: 'center', gap: 5,
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 20, padding: '5px 10px',
              }}>
                <div style={{
                  width: 18, height: 18, borderRadius: 4, background: app.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 7, fontWeight: 800, color: '#fff', flexShrink: 0,
                }}>{app.letter}</div>
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 10, fontWeight: 500 }}>{app.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={bodyRef}
        onScroll={handleScroll}
        style={{ flex: 1, overflowY: 'auto', padding: '0 20px', scrollBehavior: 'smooth' }}
      >
        {SECTIONS.map(([title, body]) => (
          <div key={title} style={{ marginBottom: 24 }}>
            <div style={{ color: AMEX_GOLD, fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{title}</div>
            <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{body}</div>
          </div>
        ))}
        <div style={{ height: 20 }} />
      </div>

      <div style={{ padding: '16px 20px 32px', borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.3)', flexShrink: 0 }}>
        {!scrolled && (
          <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, textAlign: 'center', marginBottom: 12 }}>
            ↓ Scroll to read all terms before accepting
          </div>
        )}
        {scrolled && (
          <div
            onClick={() => setChecked(c => !c)}
            style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16, cursor: 'pointer' }}
          >
            <div style={{
              width: 22, height: 22, borderRadius: 6, flexShrink: 0, marginTop: 1,
              border: `2px solid ${checked ? AMEX_BLUE : 'rgba(255,255,255,0.3)'}`,
              background: checked ? AMEX_BLUE : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}>
              {checked && <IconCheck size={14} color="#fff" />}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 1.5 }}>
              I have read and agree to the Terms &amp; Conditions, including the collection and use of my personal, location, and activity data as described in Section 4.
            </div>
          </div>
        )}
        <Btn
          onClick={() => { if (checked) { DB.log('terms_accepted', { ts: new Date().toISOString() }); onAccept(); } }}
          color={checked ? AMEX_BLUE : 'rgba(255,255,255,0.15)'}
          textColor={checked ? '#fff' : 'rgba(255,255,255,0.3)'}
          style={{ fontWeight: 700 }}
        >
          Accept &amp; Start Playing
        </Btn>
      </div>
    </div>
  );
}
