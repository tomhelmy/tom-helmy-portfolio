import PageHero from "../../components/PageHero";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About me" title="A career built around people, growth, and accountability.">
        I enjoy helping organizations find the right people, supporting employees throughout
        their careers, and bringing structure to fast-moving workplaces.
      </PageHero>
      <section className="section">
        <div className="container narrow">
          <div className="card">
            <h2>My story</h2>
            <p>
              My background includes recruiting, human resources, tax operations, administration,
              and real estate. Over time, I realized the part of my work I enjoyed most was working
              directly with people—finding strong candidates, helping new employees get started,
              solving workplace problems, and supporting managers with day-to-day HR needs.
            </p>
            <p>
              As an HR Generalist and Recruiter, I handled full-cycle recruiting while also
              supporting payroll, benefits, employee records, employee relations, investigations,
              performance management, compliance, and offboarding. That broad experience taught me
              how closely recruiting connects with the rest of the employee lifecycle.
            </p>
            <p>
              I continue to invest in my development through HRCI-authorized coursework in Talent
              Acquisition and Learning & Development, and I am pursuing an ABA-approved Paralegal
              Certificate because of my interest in employment law and workplace compliance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
