import { experience } from "@/lib/content";

export default function ExperienceList({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className={`rows${detailed ? " rows-detailed" : ""}`}>
      {experience.map((job) => (
        <li key={job.role} className="row row-job">
          <p className="row-dates">{job.dates}</p>
          <div>
            <h3 className="row-title">{job.role}</h3>
            <p className="row-place">{job.place}</p>
            {detailed && <p className="row-text">{job.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
