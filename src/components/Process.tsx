import type { Stage, Step, StepVisual } from "@/projects/types";
import Heading from "./Heading";

/** One stage of the work: what it was for, my role in it, and every step with its goal and result. */
export default function Process({ stage }: { stage: Stage }) {
  return (
    <section id={stage.title.toLowerCase()} className="case-part stage">
      <div className={`stage-top tone-${stage.tone}`}>
        <div className="wrap section split">
          <Heading title={stage.title} accent={stage.accent} size="large" />
          <div>
            <p className="stage-role">
              <span>My role</span> {stage.role}
            </p>
            <p className="lead">{stage.text}</p>
          </div>
        </div>
      </div>
      <ol className="wrap steps">
        {stage.steps.map((step, i) => (
          <StepRow key={step.title} step={step} number={i + 1} />
        ))}
      </ol>
    </section>
  );
}

function StepRow({ step, number }: { step: Step; number: number }) {
  return (
    <li className="step">
      <div className="step-name">
        <p className="step-number" aria-hidden="true">
          {number}
        </p>
        <h3>{step.title}</h3>
        {step.when && <p className="small">{step.when}</p>}
      </div>
      <div className="step-body">
        <dl>
          <div>
            <dt>The goal</dt>
            <dd>{step.goal}</dd>
          </div>
          <div>
            <dt>What we did</dt>
            <dd>{step.did}</dd>
          </div>
          <div className="step-result">
            <dt>What we learned</dt>
            <dd>{step.learned}</dd>
          </div>
        </dl>
        {step.visual && <Visual visual={step.visual} />}
      </div>
    </li>
  );
}

function Visual({ visual }: { visual: StepVisual }) {
  switch (visual.kind) {
    case "questions":
      return (
        <ul className="step-questions">
          {visual.items.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      );
    case "quotes":
      return (
        <ul className="step-quotes">
          {visual.items.map(([text, who]) => (
            <li key={text}>
              <blockquote>“{text}”</blockquote>
              <p className="small">{who}</p>
            </li>
          ))}
        </ul>
      );
    case "matrix":
      return (
        <div className="step-matrix" role="region" aria-label={visual.label} tabIndex={0}>
          <table>
            <thead>
              <tr>
                <td className="step-key">
                  <span className="has" /> Found <span className="has-not" /> Not found
                </td>
                {visual.columns.map((name) => (
                  <th key={name} scope="col">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {cells.map((has, i) => (
                    <td key={i}>
                      <span className={has ? "has" : "has-not"}>
                        <span className="sr-only">{has ? "Yes" : "Not found"}</span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "scores":
      return (
        <div className="step-scores">
          {visual.figures.map(([figure, text]) => (
            <p key={text} className="score">
              <b>{figure}</b> {text}
            </p>
          ))}
          <ul>
            {visual.people.map(([count, text]) => (
              <li key={text}>
                <span className="people" role="img" aria-label={`${count} of ${visual.outOf} people`}>
                  {Array.from({ length: visual.outOf }, (_, i) => (
                    <i key={i} data-on={i < count || undefined} />
                  ))}
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      );
  }
}
