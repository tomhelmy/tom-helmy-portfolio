import PageHero from "../../components/PageHero";

export const metadata = { title: "Certifications" };

const certs = [
  {
    title: "Talent Acquisition",
    issuer: "HRCI-authorized course offered through Coursera",
    image: "/certificates/talent-acquisition.png",
    description:
      "Coursework focused on workforce planning, job analysis, sourcing, interviewing, candidate selection, onboarding, and the candidate experience.",
  },
  {
    title: "Learning and Development",
    issuer: "HRCI-authorized course offered through Coursera",
    image: "/certificates/learning-development.png",
    description:
      "Coursework focused on adult learning, training needs, coaching, development programs, performance support, and evaluating learning outcomes.",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero eyebrow="Certifications & learning" title="Continuous learning that supports practical HR work.">
        I pursue training that strengthens both my recruiting skills and my ability to support
        employees throughout their development.
      </PageHero>
      <section className="section">
        <div className="container grid-2">
          {certs.map((cert) => (
            <article className="card" key={cert.title}>
              <img className="cert-image" src={cert.image} alt={`${cert.title} certificate`} />
              <p className="eyebrow">{cert.issuer}</p>
              <h2>{cert.title}</h2>
              <p className="lead">{cert.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
