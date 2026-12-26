import { designProcess } from "@/lib/content";

// Each diamond opens out to explore, then closes in on a decision. The two
// steps under it line up with its two halves.
export default function DoubleDiamond() {
  return (
    <div className="diamonds">
      {designProcess.map((half) => (
        <div key={half.focus} className={`diamond diamond-${half.tone}`}>
          <svg viewBox="0 0 640 320" aria-hidden="true">
            <path className="diamond-open" d="M0 160 320 0v320Z" />
            <path className="diamond-close" d="M640 160 320 0v320Z" />
            <text x="320" y="174" textAnchor="middle">
              {half.focus}
            </text>
          </svg>
          <ol className="diamond-steps">
            {half.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <p className="diamond-example">{step.example}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
