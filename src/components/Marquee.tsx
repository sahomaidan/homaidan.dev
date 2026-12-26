const steps = ["Research", "Define", "Design", "Prototype", "Test", "Build"];

/** A band of words pulled sideways by the scroll. Decorative. */
export default function Marquee() {
  return (
    <div className="marquee tone-blue" aria-hidden="true">
      <div className="marquee-row">
        {Array.from({ length: 4 }, (_, set) =>
          steps.map((step, i) => (
            <span key={`${set}-${step}`} className={i % 2 ? "marquee-light" : "marquee-bold"}>
              {step}
            </span>
          )),
        )}
      </div>
    </div>
  );
}
