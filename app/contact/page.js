import PageHero from "../../components/PageHero";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s connect.">
        I’m open to opportunities in Human Resources, recruiting, talent acquisition, people
        operations, employee relations, learning and development, and HR compliance.
      </PageHero>
      <section className="section">
        <div className="container contact-grid">
          <div className="card">
            <h2>Contact information</h2>
            <a className="contact-link" href="mailto:tomhelmy0@gmail.com">tomhelmy0@gmail.com</a>
            <a className="contact-link" href="https://www.linkedin.com/in/tomhelmy" target="_blank" rel="noopener noreferrer">
              LinkedIn profile
            </a>
            <a className="contact-link" href="/Tom-Helmy-Resume.pdf" target="_blank" rel="noopener noreferrer">Download résumé</a>
          </div>
          <div className="card">
            <h2>Location & availability</h2>
            <p className="lead">Based in Orange County, California.</p>
            <p className="lead">
              Available for on-site, hybrid, and selected remote opportunities depending on the role.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
