// A receipt with the delivery fee already in the total.
export default function EasyPickArt() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <text x="-8" y="232" className="svg-display" fontSize="262" fill="#94afcd" textAnchor="start">EASY</text>
      <text x="-8" y="482" className="svg-display" fontSize="262" fill="#94afcd" textAnchor="start">EASY</text>
      <text x="452" y="232" className="svg-display" fontSize="262" fill="#94afcd" textAnchor="start">PICK</text>
      <text x="452" y="482" className="svg-display" fontSize="262" fill="#94afcd" textAnchor="start">PICK</text>
      <g transform="translate(262 -30) rotate(-4 135 215)">
        <rect x="26" y="0" width="270" height="456" fill="var(--red)" />
        <g className="art-lift">
          <path d="M0 0H270V430L255 444L240 430L225 444L210 430L195 444L180 430L165 444L150 430L135 444L120 430L105 444L90 430L75 444L60 430L45 444L30 430L15 444L0 430Z" fill="var(--canvas)" />
          <text x="26" y="104" className="svg-display" fontSize="46" fill="var(--java)" textAnchor="start">YOUR BASKET</text>
          <rect x="26" y="136" width="120" height="10" fill="var(--java)" />
          <rect x="208" y="136" width="36" height="10" fill="#917e79" />
          <rect x="26" y="170" width="92" height="10" fill="var(--java)" />
          <rect x="202" y="170" width="42" height="10" fill="#917e79" />
          <rect x="26" y="204" width="138" height="10" fill="var(--java)" />
          <rect x="196" y="204" width="48" height="10" fill="#917e79" />
          <rect x="26" y="246" width="218" height="2" fill="var(--java)" />
          <text x="26" y="286" className="svg-accent" fontSize="26" fill="var(--java)" textAnchor="start">Delivery</text>
          <text x="244" y="286" className="svg-accent" fontSize="26" fill="var(--java)" textAnchor="end">included</text>
          <rect x="26" y="306" width="218" height="2" fill="var(--java)" />
          <text x="26" y="370" className="svg-display" fontSize="28" fill="var(--red)" textAnchor="start">TOTAL</text>
          <text x="244" y="370" className="svg-display" fontSize="38" fill="var(--red)" textAnchor="end">BD 3.070</text>
        </g>
      </g>
      <g className="art-drop">
        <g transform="translate(560 306) rotate(9)">
          <path d="M0 46L42 0H214V92H42Z" fill="var(--cream)" />
          <circle cx="42" cy="46" r="9" fill="var(--blue)" />
          <text x="66" y="57" className="svg-accent" fontSize="32" fill="var(--red)" textAnchor="start">full price</text>
        </g>
      </g>
    </svg>
  );
}
