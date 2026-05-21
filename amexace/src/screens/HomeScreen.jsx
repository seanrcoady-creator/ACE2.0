import AmexHeader from '../components/AmexHeader';
import Btn from '../components/Btn';
import { IconGPS, IconStar } from '../components/icons';
import { AMEX_BLUE, AMEX_DARK, AMEX_GOLD, PARTNER_APPS, PAST_WINNERS, formatJackpot } from '../constants';

const GPS_LABEL = {
  idle:       { text: 'GPS Inactive',       sub: 'Tap simulate to test', dot: '#FF9500' },
  requesting: { text: 'Requesting GPS…',    sub: 'Allow location access', dot: '#FF9500' },
  active:     { text: 'GPS Active · Scanning', sub: 'Looking for par-3 tee boxes nearby…', dot: '#34C759' },
  denied:     { text: 'GPS Access Denied',  sub: 'Enable in Settings → AmexAce', dot: '#FF3B30' },
  error:      { text: 'GPS Error',          sub: 'Check location permissions', dot: '#FF3B30' },
};

export default function HomeScreen({ jackpot, yearLimitReached, pausedHoles, onSimulateArrival, recentAces, onTerms, gpsStatus = 'idle' }) {
  const gps = GPS_LABEL[gpsStatus] ?? GPS_LABEL.idle;
  return (
    <div style={{ height: '100%', background: AMEX_DARK, display: 'flex', flexDirection: 'column', overflowY: 'auto', paddingBottom: 40, position: 'relative' }}>

      {/* Hero jackpot section */}
      <div style={{
        background: `linear-gradient(160deg, #001A6E 0%, ${AMEX_BLUE} 55%, #003087 100%)`,
        padding: '72px 24px 28px', position: 'relative', overflow: 'hidden', flexShrink: 0,
      }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 260, height: 260, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 180, height: 180, borderRadius: '50%', background: `rgba(181,164,105,0.07)` }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'rgba(255,255,255,0.15)',
            border: `1px solid ${AMEX_GOLD}66`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: 16, color: AMEX_GOLD,
          }}>A</div>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 10, fontWeight: 600, letterSpacing: 2.5, textTransform: 'uppercase' }}>American Express</div>
            <div style={{ color: '#fff', fontSize: 15, fontWeight: 800, letterSpacing: 1 }}>ACE JACKPOT</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#34C759', boxShadow: '0 0 6px #34C759' }} />
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>GPS Live</span>
          </div>
        </div>

        {/* Jackpot hero */}
        <div style={{ textAlign: 'center', padding: '8px 0 20px' }}>
          <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 10 }}>
            Current Jackpot · {new Date().getFullYear()}
          </div>
          <div style={{
            fontSize: 68, fontWeight: 900, letterSpacing: -3, lineHeight: 1,
            background: `linear-gradient(90deg, ${AMEX_GOLD} 0%, #F5E6B0 45%, ${AMEX_GOLD} 100%)`,
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            animation: 'shimmer 3s linear infinite',
            marginBottom: 10,
          }}>{formatJackpot(jackpot)}</div>

          {/* Multiplier pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
            {[
              { label: 'Standard', mult: '1.0x', color: 'rgba(255,255,255,0.12)', textColor: 'rgba(255,255,255,0.5)', active: false },
              { label: 'AmEx Member', mult: '1.3x', color: 'rgba(1,111,208,0.25)', textColor: '#60AAEE', active: true },
              { label: 'Platinum', mult: '1.5x', color: `rgba(181,164,105,0.2)`, textColor: AMEX_GOLD, active: false },
            ].map(({ label, mult, color, textColor, active }) => (
              <div key={label} style={{
                background: color,
                border: active ? '1px solid rgba(1,111,208,0.5)' : '1px solid rgba(255,255,255,0.08)',
                borderRadius: 20, padding: '5px 12px',
                display: 'flex', alignItems: 'center', gap: 5,
                boxShadow: active ? '0 0 12px rgba(1,111,208,0.2)' : 'none',
              }}>
                <span style={{ color: textColor, fontSize: 11, fontWeight: 700 }}>{mult}</span>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10 }}>{label}</span>
                {active && <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#60AAEE', marginLeft: 2 }} />}
              </div>
            ))}
          </div>

          {/* Your effective jackpot */}
          <div style={{
            background: 'rgba(1,111,208,0.15)', border: '1px solid rgba(1,111,208,0.3)',
            borderRadius: 14, padding: '10px 18px', display: 'inline-block', marginBottom: 4,
          }}>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 3 }}>Your prize if you ace it</div>
            <div style={{
              fontSize: 26, fontWeight: 800,
              background: 'linear-gradient(90deg,#60AAEE,#fff)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>{formatJackpot(Math.round(jackpot * 1.3))}</div>
            <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, marginTop: 2 }}>AmEx Member 1.3× multiplier applied</div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 8 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: AMEX_GOLD, animation: 'pulse 2s ease-in-out infinite' }} />
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>Hit a hole-in-one on any par-3 to win</span>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10 }}>
          {[['1,847', 'Rounds'], ['14,200+', 'Par-3s'], ['Any Course', 'Worldwide']].map(([n, l], i) => (
            <div key={i} style={{ flex: 1, background: 'rgba(255,255,255,0.08)', borderRadius: 12, padding: '10px 8px', textAlign: 'center' }}>
              <div style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>{n}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Year limit banner */}
        {yearLimitReached && (
          <div style={{
            marginTop: 14, background: 'rgba(255,59,48,0.15)', border: '1px solid rgba(255,59,48,0.35)',
            borderRadius: 12, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ fontSize: 18 }}>🏁</span>
            <div>
              <div style={{ color: '#FF6B6B', fontSize: 12, fontWeight: 700 }}>Annual pool exhausted</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>Jackpot resumes 1 Jan {new Date().getFullYear() + 1} · Monthly draw still open</div>
            </div>
          </div>
        )}
      </div>

      {/* GPS Status */}
      <div style={{ margin: '16px 20px 0', background: 'rgba(255,255,255,0.06)', borderRadius: 18, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative', width: 36, height: 36 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(1,111,208,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IconGPS size={18} color={AMEX_BLUE} />
          </div>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `2px solid ${AMEX_BLUE}`, animation: 'ripple 2s ease-out infinite' }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{gps.text}</div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>{gps.sub}</div>
        </div>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: gps.dot, boxShadow: `0 0 8px ${gps.dot}` }} />
      </div>

      {/* My AmEx Card */}
      <div style={{ margin: '14px 20px 0' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>My AmEx Card</div>
        <div style={{
          background: `linear-gradient(135deg, ${AMEX_BLUE} 0%, #0142A0 100%)`,
          borderRadius: 16, padding: '16px 20px', position: 'relative', overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(1,111,208,0.35)',
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
          <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase' }}>American Express</div>
          <div style={{ color: AMEX_GOLD, fontSize: 16, fontWeight: 700, margin: '6px 0', letterSpacing: 1 }}>•••• •••• •••• 4891</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 9 }}>CARD MEMBER</div>
              <div style={{ color: '#fff', fontSize: 12, fontWeight: 600 }}>JORDAN SMITH</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
              <div style={{ background: `${AMEX_GOLD}25`, borderRadius: 6, padding: '3px 8px' }}>
                <div style={{ color: AMEX_GOLD, fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>ACE ELITE</div>
              </div>
              <div style={{
                background: 'rgba(1,111,208,0.4)', border: '1px solid rgba(1,111,208,0.6)',
                borderRadius: 6, padding: '3px 8px', display: 'flex', alignItems: 'center', gap: 4,
              }}>
                <span style={{ color: '#60AAEE', fontSize: 10, fontWeight: 800 }}>1.3×</span>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 9 }}>Member multiplier</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{
          marginTop: 8, background: `rgba(181,164,105,0.08)`,
          border: `1px solid ${AMEX_GOLD}22`, borderRadius: 12,
          padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span style={{ fontSize: 16 }}>⭐</span>
          <div style={{ flex: 1 }}>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>Upgrade to </span>
            <span style={{ color: AMEX_GOLD, fontSize: 12, fontWeight: 700 }}>Platinum</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}> for a </span>
            <span style={{ color: AMEX_GOLD, fontSize: 12, fontWeight: 700 }}>1.5× jackpot multiplier</span>
          </div>
          <div style={{ color: AMEX_GOLD, fontSize: 12, fontWeight: 600, flexShrink: 0 }}>›</div>
        </div>
      </div>

      {/* Partner apps */}
      <div style={{ margin: '14px 20px 0' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>Also eligible via</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {PARTNER_APPS.map(app => (
            <div key={app.id} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 20, padding: '6px 12px',
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: 5, background: app.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 8, fontWeight: 800, color: '#fff', flexShrink: 0,
              }}>{app.letter}</div>
              <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, fontWeight: 500 }}>{app.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Paused holes */}
      {pausedHoles && pausedHoles.length > 0 && (
        <div style={{ margin: '14px 20px 0' }}>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>6-Month Cooldown</div>
          {pausedHoles.map((p, i) => {
            const resume = new Date(p.resumeDate);
            const daysLeft = Math.ceil((resume - new Date()) / (1000 * 60 * 60 * 24));
            return (
              <div key={i} style={{
                background: 'rgba(255,59,48,0.08)', border: '1px solid rgba(255,59,48,0.2)',
                borderRadius: 12, padding: '10px 14px', marginBottom: 6,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <span style={{ fontSize: 18 }}>⛔</span>
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#fff', fontSize: 12, fontWeight: 600 }}>{p.course} · Hole {p.hole}</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Resumes {resume.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                </div>
                <div style={{ color: '#FF3B30', fontSize: 12, fontWeight: 700 }}>{daysLeft}d</div>
              </div>
            );
          })}
        </div>
      )}

      {/* Recent aces */}
      {recentAces && recentAces.length > 0 && (
        <div style={{ margin: '14px 20px 0' }}>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>My Aces</div>
          {recentAces.map((ace, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '12px 14px', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}>
              <IconStar size={18} />
              <div style={{ flex: 1 }}>
                <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{ace.course} — Hole {ace.hole}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>{ace.date} · {ace.status}</div>
              </div>
              <div style={{ color: ace.verified ? '#34C759' : AMEX_GOLD, fontSize: 12, fontWeight: 600 }}>
                {ace.verified ? 'Verified ✓' : 'Reviewing'}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Simulate button */}
      <div style={{ margin: '20px 20px 0' }}>
        <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, textAlign: 'center', marginBottom: 10 }}>── DEMO ──</div>
        <Btn onClick={onSimulateArrival} color={AMEX_BLUE}>
          📍 Simulate Arrival at Par-3 Tee
        </Btn>
      </div>

      {/* Past Winners */}
      <div style={{ margin: '14px 20px 0' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 }}>Past Winners</div>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
          {PAST_WINNERS.map((w, i, arr) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px',
              borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                background: `linear-gradient(135deg,${AMEX_BLUE}88,${AMEX_GOLD}55)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 700, color: '#fff',
              }}>{w.name[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{w.name}</span>
                  <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11 }}>·</span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{w.course}, {w.city}</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, marginTop: 2 }}>{w.date}</div>
              </div>
              <div style={{
                color: AMEX_GOLD, fontSize: 12, fontWeight: 700, flexShrink: 0,
                background: `${AMEX_GOLD}15`, borderRadius: 8, padding: '3px 8px',
              }}>{w.amount}</div>
            </div>
          ))}
        </div>
      </div>

      {/* T&C link */}
      <div style={{ margin: '14px 20px 0', textAlign: 'center' }}>
        <span onClick={onTerms} style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11, textDecoration: 'underline', cursor: 'pointer' }}>
          Terms &amp; Conditions · Privacy &amp; Data Use
        </span>
      </div>
    </div>
  );
}
