// Small drawings for the skill cards. The classes are animated in globals.css:
// a-pop scales in, a-draw draws a line, a-slide moves into place. --d is the
// delay in seconds.
const at = (d: number, rest: object = {}) => ({ "--d": `${d}s`, ...rest }) as React.CSSProperties;

const RED = "var(--red)";
const BLUE = "var(--blue)";
const CREAM = "var(--cream)";
const CANVAS = "var(--canvas)";

/** A question, an answer, and the finding they lead to. */
function Research() {
  return (
    <>
      <g className="a-pop" style={at(0, { transformOrigin: "14px 74px" })}>
        <path d="M14 8h112v50H34L14 74Z" fill={CANVAS} />
        <path className="a-draw" style={at(0.35)} pathLength={1} d="M30 25h78" stroke={RED} strokeWidth="5" />
        <path className="a-draw" style={at(0.5)} pathLength={1} d="M30 41h50" stroke={RED} strokeWidth="5" />
      </g>
      <g className="a-pop" style={at(0.8, { transformOrigin: "226px 142px" })}>
        <path d="M108 76h118v66l-20-16h-98Z" fill={RED} />
        <path className="a-draw" style={at(1.15)} pathLength={1} d="M124 93h84" stroke={CREAM} strokeWidth="5" />
        <path className="a-draw" style={at(1.3)} pathLength={1} d="M124 109h56" stroke={CREAM} strokeWidth="5" />
      </g>
      <g className="a-pop" style={at(1.7, { transformOrigin: "186px 38px" })}>
        <circle cx="186" cy="38" r="24" fill={CREAM} />
        <path className="a-draw" style={at(2)} pathLength={1} d="m175 38 8 9 15-18" stroke={RED} strokeWidth="5" />
      </g>
    </>
  );
}

/** Blocks land in a frame until it is a screen. */
function Design() {
  return (
    <>
      <path className="a-draw" style={at(0)} pathLength={1} d="M22 6h196v138H22Z" stroke={RED} strokeWidth="3" />
      <rect className="a-slide" style={at(0.5, { "--y": "-26px" })} x="34" y="18" width="172" height="16" fill={RED} />
      <rect className="a-slide" style={at(0.75, { "--x": "-34px" })} x="34" y="44" width="80" height="88" fill={BLUE} />
      <rect className="a-slide" style={at(1, { "--x": "34px" })} x="126" y="44" width="80" height="12" fill="#231815" />
      <rect className="a-slide" style={at(1.15, { "--x": "34px" })} x="126" y="66" width="58" height="8" fill="var(--rule)" />
      <rect className="a-slide" style={at(1.3, { "--x": "34px" })} x="126" y="82" width="68" height="8" fill="var(--rule)" />
      <rect className="a-pop" style={at(1.6, { transformOrigin: "156px 119px" })} x="126" y="106" width="60" height="26" fill="var(--red-bright)" />
      <path className="a-slide" style={at(1.9, { "--x": "40px", "--y": "24px" })} d="m172 114 26 10-11 4-5 11Z" fill="#231815" stroke={CANVAS} strokeWidth="2.5" />
    </>
  );
}

/** Lines of code written one after another. */
function FrontEnd() {
  const lines: [number, number, string][] = [
    [66, 30, BLUE],
    [84, 74, CREAM],
    [102, 52, CREAM],
    [102, 88, BLUE],
    [84, 60, CREAM],
    [66, 38, BLUE],
  ];
  return (
    <>
      <path className="a-slide" style={at(0, { "--x": "30px" })} d="M40 46 14 75l26 29" stroke={BLUE} strokeWidth="9" />
      <path className="a-slide" style={at(0, { "--x": "-30px" })} d="m200 46 26 29-26 29" stroke={BLUE} strokeWidth="9" />
      {lines.map(([x, width, colour], i) => (
        <path
          key={i}
          className="a-draw"
          style={at(0.5 + i * 0.28)}
          pathLength={1}
          d={`M${x} ${25 + i * 20}h${width}`}
          stroke={colour}
          strokeWidth="7"
        />
      ))}
    </>
  );
}

/** A database stacks up, then sends its data to the screen. */
function BackEnd() {
  return (
    <>
      <rect className="a-pop" style={at(0, { transformOrigin: "186px 75px" })} x="146" y="34" width="80" height="82" fill={CANVAS} />
      {[104, 66, 28].map((y, i) => (
        <g key={y} className="a-slide" style={at(0.3 + i * 0.25, { "--y": "-40px" })}>
          <path d={`M14 ${y}v20c0 7 17 13 38 13s38-6 38-13v-20Z`} fill={i === 1 ? CREAM : BLUE} />
          <ellipse cx="52" cy={y} rx="38" ry="12" fill={i === 1 ? "#fffbe0" : "#c4d5e8"} />
        </g>
      ))}
      {[54, 75, 96].map((y, i) => (
        <g key={y}>
          <path className="a-draw" style={at(1.2 + i * 0.3)} pathLength={1} d={`M98 ${y}h40`} stroke={CREAM} strokeWidth="3" />
          <path className="a-draw" style={at(1.55 + i * 0.3)} pathLength={1} d={`M160 ${y}h${[52, 34, 44][i]}`} stroke={RED} strokeWidth="7" />
        </g>
      ))}
    </>
  );
}

const skillArt = { research: Research, design: Design, frontEnd: FrontEnd, backEnd: BackEnd };
export default skillArt;
