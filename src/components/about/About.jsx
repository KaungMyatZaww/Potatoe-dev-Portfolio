import SectionHeader from "../common/SectionHeader";
import useReveal from "../../hooks/useReveal";
import "./about.scss";

const FACTS = [
  { label: "Base", value: "Yangon, Myanmar" },
  { label: "Focus", value: "Full-Stack / Backend" },
  { label: "Status", value: "Open to relocation" },
];

function About() {
  const [copyRef, copyVisible] = useReveal();

  return (
    <div className="about">

      <div className="about__inner">
        <SectionHeader
          index="01"
          kicker="Who i am."
          title="Systems that run in production."
        />

        <div
          ref={copyRef}
          className={`about__copy reveal ${copyVisible ? "is-visible" : ""}`}
        >
          <p>
            I build production web systems end to end — database schema, APIs,
            UI, and the Linux servers they run on. Most of my work is TypeScript
            and Node.js, with React and Next.js on the front.
          </p>

          <p>
            I am the sole developer of 1875 Baydin x U9, a telco billing
            platform in production with 133,740 registered users and 115,734
            active accounts. I also built BizFlow CRM Desktop, an offline-first
            Electron and React CRM with signed licensing and release
            infrastructure, and owned five modules in a greenfield enterprise
            CRM.
          </p>

          <p>
            My core stack is TypeScript, Node.js, NestJS, React, Next.js,
            PostgreSQL, Redis, Prisma, Docker and Linux. I am based in Yangon
            and open to full-stack and backend roles in Myanmar and Thailand.
          </p>

          <dl className="about__facts">
            {FACTS.map((fact) => (
              <div className="about__fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="about__actions">
            <a className="btn btn--ghost" href="#project">
              See more
            </a>
            <a className="about__mail" href="#contact">
              Or get in touch →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
