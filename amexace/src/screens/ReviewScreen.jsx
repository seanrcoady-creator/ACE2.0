import { useState } from 'react';
import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import { IconShield } from '../components/icons';
import { AMEX_DARK, AMEX_GOLD } from '../constants';

export default function ReviewScreen({ hole, partners, jackpot, onVerify, onReject }) {
  const [proVerified, setProVerified] = useState(false);
  const [partnerVotes, setPartnerVotes] = useState(partners.map(() => null));
  const [judgeVotes, setJudgeVotes] = useState([null, null]);

  const needsJudges = jackpot >= 100000;
  const judgesCleared = !needsJudges || judgeVotes.every(v => v === true);
  const allVerified = proVerified && partnerVotes.every(v => v === true) && judgesCleared;
  const anyRejected = partnerVotes.some(v => v === false) || judgeVotes.some(v => v === false);

  return (
    <div style={{ height: '100%', background: AMEX_DARK, display: 'flex', flexDirection: 'column', overflowY: 'auto', paddingBottom: 40, position: 'relative' }}>
      <AmexHeader />
      <div style={{ padding: '72px 24px 24px', background: `linear-gradient(180deg, rgba(181,164,105,0.2) 0%, transparent 100%)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'rgba(181,164,105,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid rgba(181,164,105,0.3)',
          }}>
            <IconShield size={24} color={AMEX_GOLD} />
          </div>
          <div>
            <div style={{ color: AMEX_GOLD, fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase' }}>Under Review</div>
            <div style={{ color: '#fff', fontSize: 20, fontWeight: 700 }}>ACE Verification</div>
          </div>
        </div>
        <div style={{ background: 'rgba(181,164,105,0.1)', borderRadius: 14, padding: '12px 16px', border: '1px solid rgba(181,164,105,0.2)' }}>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.5 }}>
            Your hole-in-one at <strong style={{ color: '#fff' }}>{hole.name}</strong> is pending verification. The jackpot will be awarded once confirmed by the golf pro and all playing partners.
          </div>
        </div>
      </div>

      {/* Golf Pro */}
      <div style={{ margin: '0 20px 16px' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 }}>Golf Professional</div>
        <div style={{
          background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '16px',
          border: proVerified ? '1px solid rgba(52,199,89,0.4)' : '1px solid rgba(255,255,255,0.08)',
          transition: 'all 0.3s',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: proVerified ? 0 : 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#016FD0,#0142A0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>👨‍⚖️</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#fff', fontSize: 15, fontWeight: 600 }}>Michael Torres PGA</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>Head Pro · {hole.course}</div>
            </div>
            {proVerified && <div style={{ color: '#34C759', fontSize: 22 }}>✓</div>}
          </div>
          {!proVerified && (
            <div style={{ display: 'flex', gap: 10 }}>
              <Btn onClick={() => setProVerified(true)} color="#34C759" small>✓ Verify</Btn>
              <Btn onClick={() => {}} outline color="#FF3B30" textColor="#FF3B30" small>✕ Dispute</Btn>
            </div>
          )}
        </div>
      </div>

      {/* ACE Judges — only for jackpot ≥ $100k */}
      {needsJudges && (
        <div style={{ margin: '0 20px 16px', animation: 'fadeIn 0.4s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase' }}>ACE Judges</div>
            <div style={{
              background: `${AMEX_GOLD}22`, border: `1px solid ${AMEX_GOLD}55`,
              borderRadius: 20, padding: '2px 10px',
              color: AMEX_GOLD, fontSize: 11, fontWeight: 700, letterSpacing: 1,
            }}>JACKPOT &gt; $100K</div>
          </div>
          <div style={{
            background: `linear-gradient(135deg,rgba(181,164,105,0.1),rgba(1,111,208,0.1))`,
            border: `1px solid ${AMEX_GOLD}33`,
            borderRadius: 16, padding: '12px 16px', marginBottom: 12,
          }}>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, lineHeight: 1.5 }}>
              Because this jackpot exceeds <strong style={{ color: AMEX_GOLD }}>$100,000</strong>, two independent AmexAce judges must review video evidence before the prize is awarded.
            </div>
          </div>
          {[['Judge Rebecca Malone', 'Senior ACE Adjudicator', '👩‍⚖️'], ['Judge David Park', 'Regional Verification Officer', '👨‍⚖️']].map(([name, role, emoji], i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '14px 16px', marginBottom: 10,
              border: judgeVotes[i] === true ? '1px solid rgba(181,164,105,0.5)'
                : judgeVotes[i] === false ? '1px solid rgba(255,59,48,0.4)'
                  : `1px solid ${AMEX_GOLD}22`,
              transition: 'all 0.3s',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: judgeVotes[i] !== null ? 0 : 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: `linear-gradient(135deg,${AMEX_GOLD}44,${AMEX_GOLD}22)`,
                  border: `2px solid ${AMEX_GOLD}55`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                }}>{emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: AMEX_GOLD, fontSize: 15, fontWeight: 700 }}>{name}</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>{role} · AmexAce Official</div>
                </div>
                {judgeVotes[i] === true && <div style={{ color: AMEX_GOLD, fontSize: 22 }}>✓</div>}
                {judgeVotes[i] === false && <div style={{ color: '#FF3B30', fontSize: 20 }}>✕</div>}
              </div>
              {judgeVotes[i] === null && (
                <div style={{ display: 'flex', gap: 10 }}>
                  <Btn onClick={() => setJudgeVotes(v => { const n = [...v]; n[i] = true; return n; })} color={AMEX_GOLD} textColor={AMEX_DARK} small>✓ Approve</Btn>
                  <Btn onClick={() => setJudgeVotes(v => { const n = [...v]; n[i] = false; return n; })} outline color="#FF3B30" textColor="#FF3B30" small>✕ Reject</Btn>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Playing Partners */}
      <div style={{ margin: '0 20px' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 }}>Playing Partners</div>
        {partners.map((p, i) => (
          <div key={i} style={{
            background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '14px 16px', marginBottom: 10,
            border: partnerVotes[i] === true ? '1px solid rgba(52,199,89,0.4)'
              : partnerVotes[i] === false ? '1px solid rgba(255,59,48,0.4)'
                : '1px solid rgba(255,255,255,0.08)',
            transition: 'all 0.3s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: partnerVotes[i] !== null ? 0 : 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: `linear-gradient(135deg,${p.color},${p.color}99)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{p.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ color: '#fff', fontSize: 15, fontWeight: 600 }}>{p.name}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>{p.hdcp}</div>
              </div>
              {partnerVotes[i] === true && <div style={{ color: '#34C759', fontSize: 20 }}>✓</div>}
              {partnerVotes[i] === false && <div style={{ color: '#FF3B30', fontSize: 20 }}>✕</div>}
            </div>
            {partnerVotes[i] === null && (
              <div style={{ display: 'flex', gap: 10 }}>
                <Btn onClick={() => setPartnerVotes(v => { const n = [...v]; n[i] = true; return n; })} color="#34C759" small>✓ Confirm</Btn>
                <Btn onClick={() => setPartnerVotes(v => { const n = [...v]; n[i] = false; return n; })} outline color="#FF3B30" textColor="#FF3B30" small>✕ Deny</Btn>
              </div>
            )}
          </div>
        ))}
      </div>

      {(allVerified || anyRejected) && (
        <div style={{ margin: '16px 20px 0', animation: 'slideUp 0.4s ease' }}>
          {allVerified && (
            <Btn onClick={onVerify} color={AMEX_GOLD} textColor={AMEX_DARK} style={{ fontWeight: 800, fontSize: 18 }}>
              🏆 Award Jackpot &amp; Reset
            </Btn>
          )}
          {anyRejected && !allVerified && (
            <Btn onClick={onReject} color="#FF3B30">✕ Dispute &amp; Return to Review</Btn>
          )}
        </div>
      )}
      {!allVerified && !anyRejected && (
        <div style={{ margin: '16px 20px 0', color: 'rgba(255,255,255,0.3)', fontSize: 13, textAlign: 'center' }}>
          Awaiting all verifications…
        </div>
      )}
    </div>
  );
}
