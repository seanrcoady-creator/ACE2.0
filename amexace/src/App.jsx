import { useState, useRef, useEffect, useCallback } from 'react';
import IOSDevice from './components/IOSDevice';
import HomeScreen from './screens/HomeScreen';
import TandCScreen from './screens/TandCScreen';
import ArrivalScreen from './screens/ArrivalScreen';
import RecordingScreen from './screens/RecordingScreen';
import AceScreen from './screens/AceScreen';
import NearMissScreen from './screens/NearMissScreen';
import ShareScreen from './screens/ShareScreen';
import ReviewScreen from './screens/ReviewScreen';
import JackpotScreen from './screens/JackpotScreen';
import YearLimitScreen from './screens/YearLimitScreen';
import { AMEX_BLUE, ANNUAL_LIMIT, HOLE_PAUSE_MONTHS, SAMPLE_PARTNERS } from './constants';
import { DB } from './db';
import { useGPS } from './hooks/useGPS';
import { haptics } from './services/haptics';
import { scheduleYearResetReminder, registerPushNotifications } from './services/notifications';

const SCREENS = ['home', 'terms', 'arrival', 'recording', 'nearmiss', 'ace', 'share', 'review', 'jackpot', 'yearlimit'];

export default function App() {
  const [accepted, setAccepted] = useState(() => !!localStorage.getItem('amexace_accepted'));
  const [screen, setScreen] = useState('home');
  const [jackpot, setJackpot] = useState(() => {
    const s = localStorage.getItem('amexace_jackpot');
    const v = s ? parseInt(s) : 284750;
    return v >= 100000 ? v : 284750;
  });
  const [annualPaid, setAnnualPaid] = useState(() => {
    try {
      const d = JSON.parse(localStorage.getItem('amexace_annual') || '{}');
      const thisYear = new Date().getFullYear();
      return d.year === thisYear ? d.paid : 0;
    } catch { return 0; }
  });
  const [pausedHoles, setPausedHoles] = useState(() => {
    try { return JSON.parse(localStorage.getItem('amexace_paused') || '[]'); } catch { return []; }
  });
  const [vibrating, setVibrating] = useState(false);
  const [activeHole, setActiveHole] = useState(null); // the hole GPS has detected
  const [recentAces, setRecentAces] = useState(() => {
    try { return JSON.parse(localStorage.getItem('amexace_aces') || '[]'); } catch { return []; }
  });
  const deviceRef = useRef(null);
  const wonAmount = useRef(0);
  const yearLimitReached = annualPaid >= ANNUAL_LIMIT;

  const persist = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  // ── Real GPS arrival handler ────────────────────────────────────────────────
  const handleGPSArrival = useCallback(async (hole) => {
    setActiveHole(hole);
    DB.log('location_ping', { lat: hole.lat, lng: hole.lng, course: hole.course });
    DB.log('round_started', { course: hole.course, holeNumber: hole.number, yards: hole.yards, par: 3 });
    DB.log('playing_partners_seen', { partners: SAMPLE_PARTNERS.map(p => p.name) });

    await haptics.arrival();
    setVibrating(true);
    setTimeout(() => setVibrating(false), 600);

    if (deviceRef.current) {
      deviceRef.current.classList.add('vibrating');
      setTimeout(() => deviceRef.current?.classList.remove('vibrating'), 500);
    }
    setScreen('arrival');
  }, []);

  const { status: gpsStatus, clearNearbyHole } = useGPS({
    enabled: accepted,
    onArrival: handleGPSArrival,
  });

  // Demo fallback — still lets testers trigger the flow without being on a real course
  const simulateArrival = async () => {
    const hole = { name: 'The Island Green', number: 7, yards: 162, course: 'Pebble Beach Golf Links', lat: 36.5684, lng: -121.9486 };
    await handleGPSArrival(hole);
  };

  // Register push notifications on first accepted launch
  useEffect(() => {
    if (accepted) registerPushNotifications();
  }, [accepted]);

  const handleAccept = () => {
    localStorage.setItem('amexace_accepted', '1');
    DB.log('onboarding_complete', { cardMember: 'JORDAN SMITH' });
    setAccepted(true);
  };

  const isHolePaused = (course, holeNum) => {
    const now = new Date();
    return pausedHoles.some(p => p.course === course && p.hole === holeNum && now < new Date(p.resumeDate));
  };

  const currentHole = activeHole ?? { name: 'The Island Green', number: 7, yards: 162, course: 'Pebble Beach Golf Links' };

  const handleAceRecorded = () => {
    DB.log('ace_recorded', { course: currentHole.course, hole: currentHole.number });
    haptics.success();
    const newAce = {
      course: currentHole.course, hole: currentHole.number,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      status: 'Under Review', verified: false,
    };
    setRecentAces(prev => {
      const updated = [newAce, ...prev].slice(0, 5);
      persist('amexace_aces', updated);
      return updated;
    });
    setScreen('ace');
  };

  const handleVerified = async () => {
    const prize = jackpot;
    wonAmount.current = prize;

    const resumeDate = new Date();
    resumeDate.setMonth(resumeDate.getMonth() + HOLE_PAUSE_MONTHS);
    const newPaused = [
      ...pausedHoles.filter(p => !(p.course === currentHole.course && p.hole === currentHole.number)),
      { course: currentHole.course, hole: currentHole.number, resumeDate: resumeDate.toISOString() },
    ];
    setPausedHoles(newPaused);
    persist('amexace_paused', newPaused);

    const newAnnualPaid = annualPaid + prize;
    setAnnualPaid(newAnnualPaid);
    persist('amexace_annual', { year: new Date().getFullYear(), paid: newAnnualPaid });

    const newAce = {
      course: currentHole.course, hole: currentHole.number,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      status: 'Verified', verified: true,
    };
    setRecentAces(prev => {
      const updated = [newAce, ...prev].slice(0, 5);
      persist('amexace_aces', updated);
      return updated;
    });

    await haptics.success();
    DB.log('ace_verified', { course: currentHole.course, hole: currentHole.number, prize, annualTotalAfter: newAnnualPaid });
    const newJackpot = newAnnualPaid >= ANNUAL_LIMIT ? 0 : 284750;
    setJackpot(newJackpot);
    localStorage.setItem('amexace_jackpot', String(newJackpot));

    if (newAnnualPaid >= ANNUAL_LIMIT) {
      setScreen('yearlimit');
    } else {
      setScreen('jackpot');
    }
  };

  if (!accepted) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: 20 }}>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}>AmexAce — Project ACE</div>
        <IOSDevice>
          <TandCScreen onAccept={handleAccept} />
        </IOSDevice>
      </div>
    );
  }

  const holePaused = isHolePaused(currentHole.course, currentHole.number);

  const screenMap = {
    home: <HomeScreen jackpot={jackpot} yearLimitReached={yearLimitReached} pausedHoles={pausedHoles} onSimulateArrival={simulateArrival} recentAces={recentAces} onTerms={() => setScreen('terms')} gpsStatus={gpsStatus} />,
    terms: <TandCScreen onAccept={() => setScreen('home')} />,
    arrival: <ArrivalScreen hole={currentHole} vibrating={vibrating} holePaused={holePaused} yearLimitReached={yearLimitReached} onRecord={() => setScreen('recording')} onDismiss={() => { clearNearbyHole(); setScreen('home'); }} />,
    recording: <RecordingScreen hole={currentHole} onAce={handleAceRecorded} onNoAce={() => setScreen('nearmiss')} />,
    nearmiss: <NearMissScreen hole={currentHole} onUpload={() => setScreen('home')} onSkip={() => setScreen('home')} />,
    ace: <AceScreen hole={currentHole} onContinue={() => setScreen('share')} />,
    share: <ShareScreen hole={currentHole} onDone={() => setScreen('review')} />,
    review: <ReviewScreen hole={currentHole} partners={SAMPLE_PARTNERS} jackpot={jackpot} onVerify={handleVerified} onReject={() => setScreen('review')} />,
    jackpot: <JackpotScreen amount={wonAmount.current} hole={currentHole} onDone={() => setScreen('home')} />,
    yearlimit: <YearLimitScreen onSetReminder={() => scheduleYearResetReminder(new Date().getFullYear() + 1)} onContinue={() => setScreen('nearmiss')} />,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: 20, padding: '20px 0' }}>
      <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}>
        AmexAce — Interactive Prototype
      </div>

      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', maxWidth: 500 }}>
        {SCREENS.map((s, i, arr) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div
              onClick={() => setScreen(s)}
              style={{
                padding: '4px 10px', borderRadius: 20, fontSize: 11, cursor: 'pointer',
                background: screen === s ? AMEX_BLUE : 'rgba(255,255,255,0.08)',
                color: screen === s ? '#fff' : 'rgba(255,255,255,0.3)',
                fontWeight: screen === s ? 700 : 400,
                transition: 'all 0.2s',
              }}
            >{s}</div>
            {i < arr.length - 1 && <div style={{ color: 'rgba(255,255,255,0.15)', fontSize: 10 }}>›</div>}
          </div>
        ))}
      </div>

      <div ref={deviceRef}>
        <IOSDevice>
          {screenMap[screen]}
        </IOSDevice>
      </div>

      <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11, textAlign: 'center', maxWidth: 400 }}>
        Use the breadcrumb above to jump between screens, or tap through the flow naturally.
      </div>
    </div>
  );
}
