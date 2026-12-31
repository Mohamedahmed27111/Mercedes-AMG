const Star = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
    <path d="M24 5v19M24 24 7.5 33.5M24 24l16.5 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default Star;
