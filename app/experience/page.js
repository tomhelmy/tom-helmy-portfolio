import PageHero from "../../components/PageHero";
import { experience } from "../../components/data";

export const metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <PageHero eyebrow="Professional experience" title="Hands-on recruiting, HR operations, and detail-driven work.">
        My experience reflects both people-facing responsibilities and the operational discipline
        needed to keep processes accurate, organized, and moving.
      </PageHero>
      <section className="section">
        <div className="container timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.company}>
              <div className="timeline-date">
                <div>{item.dates}</div>
                <div>{item.location}</div>
              </div>
              <div className="card">
                <h2>{item.role}</h2>
                <h3>{item.company}</h3>
                <p>{item.summary}</p>
                <ul className="list">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
