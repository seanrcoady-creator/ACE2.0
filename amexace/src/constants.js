export const AMEX_BLUE  = '#016FD0';
export const AMEX_DARK  = '#00175A';
export const AMEX_GOLD  = '#B5A469';

export const ANNUAL_LIMIT = 5_000_000;
export const HOLE_PAUSE_MONTHS = 6;

export const formatJackpot = (n) => '$' + n.toLocaleString('en-US');

export const PARTNER_APPS = [
  { id: 'golfshot',   name: 'Golfshot',      color: '#1E6B3C', letter: 'G'  },
  { id: 'arccos',     name: 'Arccos Golf',   color: '#C41230', letter: 'A'  },
  { id: '18birdies',  name: '18Birdies',     color: '#F5A623', letter: '18' },
  { id: 'gamebook',   name: 'Golf Gamebook', color: '#2D6DA8', letter: 'GB' },
  { id: 'gdr',        name: 'GDR Golf',      color: '#6B3FA0', letter: 'GD' },
  { id: 'skygolf',    name: 'SkyDroid Golf', color: '#00796B', letter: 'SK' },
];

export const SAMPLE_HOLE = {
  name: 'The Island Green',
  number: 7,
  yards: 162,
  course: 'Pebble Beach Golf Links',
};

export const SAMPLE_PARTNERS = [
  { name: 'Alex Rivera', hdcp: 'Handicap 8',  emoji: '🏌️', color: '#5856D6' },
  { name: 'Sam Chen',    hdcp: 'Handicap 14', emoji: '⛳️', color: '#FF9500' },
];

export const PAST_WINNERS = [
  { name: 'James T.',  course: 'Augusta National', city: 'Augusta, GA',    date: 'Mar 14, 2026', amount: '$312,000' },
  { name: 'Claire M.', course: 'St Andrews Links',  city: 'St Andrews, UK', date: 'Jan 29, 2026', amount: '$289,500' },
  { name: 'David R.',  course: 'Torrey Pines GC',   city: 'San Diego, CA',  date: 'Dec 6, 2025',  amount: '$241,750' },
  { name: 'Sarah K.',  course: 'Royal Melbourne',   city: 'Melbourne, AU',  date: 'Oct 18, 2025', amount: '$198,000' },
];
