import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Human Resources • Recruiting • Employee Development</p>
            <h1>People-first HR with a practical business mindset.</h1>
            <p className="lead">
              I’m Tom Helmy, an HR and recruiting professional with hands-on experience in
              full-cycle recruiting, onboarding, payroll, employee relations, HR compliance,
              and supporting growing teams.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="/Tom-Helmy-Resume.pdf" target="_blank" rel="noopener noreferrer">
                Download résumé
              </a>
              <Link className="button secondary" href="/experience">
                View experience
              </Link>
            </div>
          </div>
          <div className="portrait-placeholder" aria-label="Tom Helmy monogram">
            <div className="hero-monogram">
              <strong>TH</strong>
              <span>Human Resources • Recruiting • Compliance</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container grid-4">
          <div className="card stat"><strong>8 → 45</strong><span>Supported company growth</span></div>
          <div className="card stat"><strong>Full Cycle</strong><span>Recruiting from sourcing through onboarding</span></div>
          <div className="card stat"><strong>2</strong><span>HRCI-authorized course certificates</span></div>
          <div className="card stat"><strong>HR + Legal</strong><span>Career focus in compliance and employment law</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">What I bring</p>
              <h2>Experience across the employee lifecycle.</h2>
            </div>
            <p>
              I combine recruiting experience with day-to-day HR operations, employee support,
              compliance awareness, and a strong commitment to continued professional growth.
            </p>
          </div>
          <div className="grid-3">
            <div className="card">
              <h3>Talent Acquisition</h3>
              <p className="lead">Sourcing, screening, interviewing, hiring coordination, onboarding, and candidate experience.</p>
            </div>
            <div className="card">
              <h3>People Operations</h3>
              <p className="lead">Payroll, benefits support, HRIS administration, employee records, orientation, and offboarding.</p>
            </div>
            <div className="card">
              <h3>Employee Relations & Compliance</h3>
              <p className="lead">Investigations, performance matters, workplace policies, I-9, E-Verify, and personnel documentation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Professional direction</p>
              <h2>Building a career at the intersection of HR and law.</h2>
            </div>
            <p>
              My long-term goal is to combine practical HR experience with legal education to
              help organizations build fair, organized, and compliant workplaces.
            </p>
          </div>
          <div className="hero-actions">
            <Link className="button primary" href="/about">Read my story</Link>
            <Link className="button secondary" href="/certifications">View certifications</Link>
          </div>
        </div>
      </section>
    </>
  );
}
