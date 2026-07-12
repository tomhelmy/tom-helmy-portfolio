import PageHero from "../../components/PageHero";

export const metadata = { title: "HR Portfolio" };

const projects = [
  ["Recruiting Workflow", "A practical outline of the full recruiting process, from intake through onboarding."],
  ["Resume Review Checklist", "A clear framework for reviewing formatting, relevance, achievements, and job-specific keywords."],
  ["Interview Guide", "A structured approach to candidate preparation, behavioral questions, evaluation, and follow-up."],
  ["New Hire Onboarding Checklist", "A step-by-step checklist for paperwork, system access, orientation, and early support."],
  ["Employee File Checklist", "A compliance-minded checklist for organizing employee records and required documentation."],
  ["Training Needs Assessment", "A simple framework for identifying skill gaps and matching them to practical development solutions."],
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow="HR portfolio" title="Practical frameworks for organized, people-focused HR.">
        These examples reflect how I think about recruiting, onboarding, documentation, and employee development.
      </PageHero>
      <section className="section">
        <div className="container grid-3">
          {projects.map(([title, description]) => (
            <article className="card" key={title}>
              <p className="eyebrow">HR framework</p>
              <h2>{title}</h2>
              <p className="lead">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
