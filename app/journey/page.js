import PageHero from "../../components/PageHero";

export const metadata = { title: "Career Journey" };

const journey = [
  ["2012–2015", "Golden West College", "Liberal Arts and Science; GPA 3.64 and honors recognition."],
  ["2019–2020", "Optima Tax Relief", "Built experience in administration, case documentation, and tax operations."],
  ["2021–Present", "SoCal Coastal Properties", "Expanded recruiting, screening, onboarding, and client-facing experience."],
  ["2023", "SurePrep", "Strengthened accuracy and process discipline in high-volume tax data verification."],
  ["2023–2025", "Safeway Tax Relief", "Managed recruiting and broad HR responsibilities while supporting organizational growth."],
  ["2026", "HRCI-Authorized Coursework", "Completed Talent Acquisition and Learning & Development certificates."],
  ["In Progress", "Paralegal Studies", "Pursuing an ABA-approved Paralegal Certificate with an interest in employment law."],
];

export default function JourneyPage() {
  return (
    <>
      <PageHero eyebrow="Career journey" title="A path shaped by growth, responsibility, and continued learning.">
        Each step has added something different: people skills, accuracy, operations, recruiting,
        compliance, and a stronger understanding of how organizations work.
      </PageHero>
      <section className="section">
        <div className="container timeline">
          {journey.map(([date, title, description]) => (
            <article className="timeline-item" key={`${date}-${title}`}>
              <div className="timeline-date">{date}</div>
              <div className="card">
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
