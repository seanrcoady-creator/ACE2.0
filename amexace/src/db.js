const KEY = 'amexace_db';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
const write = (d) => localStorage.setItem(KEY, JSON.stringify(d));

export const DB = {
  log(event, payload = {}) {
    const db = read();
    if (!db.events) db.events = [];
    db.events.push({ ts: new Date().toISOString(), event, ...payload });

    if (!db.profile) db.profile = { joined: new Date().toISOString(), cardMember: 'JORDAN SMITH', cardLast4: '4891' };

    if (event === 'round_started') {
      db.profile.roundsPlayed = (db.profile.roundsPlayed || 0) + 1;
      if (!db.courses) db.courses = {};
      const k = payload.course;
      db.courses[k] = db.courses[k] || { visits: 0, holes: [] };
      db.courses[k].visits++;
      if (!db.courses[k].holes.includes(payload.holeNumber)) db.courses[k].holes.push(payload.holeNumber);
    }
    if (event === 'playing_partners_seen') {
      if (!db.socialGraph) db.socialGraph = {};
      (payload.partners || []).forEach(p => {
        db.socialGraph[p] = db.socialGraph[p] || { playedWith: 0, firstSeen: new Date().toISOString() };
        db.socialGraph[p].playedWith++;
        db.socialGraph[p].lastSeen = new Date().toISOString();
      });
    }
    if (event === 'ace_recorded') db.profile.aces = (db.profile.aces || 0) + 1;
    if (event === 'instagram_share') { db.profile.instagramShares = (db.profile.instagramShares || 0) + 1; db.profile.socialOptIn = true; }
    if (event === 'monthly_draw_entry') db.profile.monthlyDrawEntries = (db.profile.monthlyDrawEntries || 0) + 1;
    if (event === 'location_ping') {
      if (!db.locations) db.locations = [];
      db.locations.push({ lat: payload.lat, lng: payload.lng, course: payload.course, ts: new Date().toISOString() });
    }

    write(db);
  },
};
