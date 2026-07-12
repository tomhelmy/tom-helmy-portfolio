import PageHero from "../../components/PageHero";
import { skills } from "../../components/data";

export const metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <>
      <PageHero eyebrow="Skills & systems" title="A broad HR toolkit, grounded in hands-on experience.">
        These are the areas I have worked in directly or strengthened through professional study.
      </PageHero>
      <section className="section">
        <div className="container grid-2">
          {Object.entries(skills).map(([group, items]) => (
            <section className="card" key={group}>
              <h2>{group}</h2>
              <div className="tag-list">
                {items.map((item) => <span className="tag" key={item}>{item}</span>)}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
