import Mark from "./Mark";

// The <H/> mark on layered colour blocks, beside the name on the home page.
export default function HeroMark() {
  return (
    <div className="hero-mark">
      <div className="hero-mark-frame">
        <Mark />
      </div>
    </div>
  );
}
