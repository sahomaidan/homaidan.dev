// A feed scrolling past, held by a pause button and a timer.
export default function PausePointArt() {
  return (
    <svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <text x="-10" y="168" className="svg-display" fontSize="190" fill="#ebe3ae" textAnchor="start">SCROLL SCROLL</text>
      <text x="-10" y="356" className="svg-display" fontSize="190" fill="#ebe3ae" textAnchor="start">SCROLL SCROLL</text>
      <text x="-10" y="544" className="svg-display" fontSize="190" fill="#ebe3ae" textAnchor="start">SCROLL SCROLL</text>
      <g className="art-lift">
        <rect x="180" y="-190" width="240" height="250" fill="var(--red)" />
        <rect x="180" y="80" width="240" height="300" fill="var(--blue)" />
        <rect x="180" y="400" width="240" height="250" fill="var(--red)" />
        <rect x="202" y="330" width="96" height="10" fill="var(--java)" />
        <rect x="202" y="350" width="62" height="10" fill="var(--java)" />
        <rect x="202" y="14" width="96" height="10" fill="var(--cream)" />
        <rect x="202" y="34" width="62" height="10" fill="var(--cream)" />
      </g>
      <circle cx="300" cy="210" r="112" fill="var(--cream)" />
      <circle cx="300" cy="210" r="98" fill="none" stroke="#d3cc9c" strokeWidth="12" />
      <path d="M300 112a98 98 0 1 1 -98 98" fill="none" stroke="var(--red)" strokeWidth="12" />
      <rect x="264" y="160" width="26" height="100" fill="var(--java)" />
      <rect x="310" y="160" width="26" height="100" fill="var(--java)" />
    </svg>
  );
}
