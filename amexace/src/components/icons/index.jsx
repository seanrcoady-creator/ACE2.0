export const IconGPS = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="3" fill={color} />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.5" opacity="0.4" />
  </svg>
);

export const IconCamera = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="6" width="20" height="15" rx="3" stroke={color} strokeWidth="1.8" />
    <circle cx="12" cy="13.5" r="4" stroke={color} strokeWidth="1.8" />
    <path d="M8 6V5a1 1 0 011-1h6a1 1 0 011 1v1" stroke={color} strokeWidth="1.8" />
  </svg>
);

export const IconCheck = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 12l5 5L20 7" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconFlag = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 21V4" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M4 4l16 5-16 5" fill={color} opacity="0.85" />
  </svg>
);

export const IconStar = ({ size = 24, color = '#B5A469' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} />
  </svg>
);

export const IconEdit = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconInstagram = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="2" width="20" height="20" rx="5" stroke="url(#igGrad)" strokeWidth="2" />
    <circle cx="12" cy="12" r="5" stroke="url(#igGrad)" strokeWidth="2" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="url(#igGrad)" />
    <defs>
      <linearGradient id="igGrad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f09433" />
        <stop offset="25%" stopColor="#e6683c" />
        <stop offset="50%" stopColor="#dc2743" />
        <stop offset="75%" stopColor="#cc2366" />
        <stop offset="100%" stopColor="#bc1888" />
      </linearGradient>
    </defs>
  </svg>
);

export const IconShield = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconTrophy = ({ size = 32, color = '#B5A469' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M8 4h16v10a8 8 0 01-16 0V4z" fill={color} opacity="0.9" />
    <path d="M4 6h4v6a4 4 0 01-4-4V6z" fill={color} opacity="0.5" />
    <path d="M28 6h-4v6a4 4 0 004-4V6z" fill={color} opacity="0.5" />
    <rect x="13" y="22" width="6" height="4" fill={color} opacity="0.7" />
    <rect x="9" y="26" width="14" height="2" rx="1" fill={color} />
  </svg>
);
