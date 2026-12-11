import SectionHeader from "../common/SectionHeader";
import useReveal from "../../hooks/useReveal";
import "./about.scss";

/**
 * About as a lead and a proof panel rather than a stack of paragraphs.
 *
 * Left column: the chapter heading, one lead paragraph, and the actions.
 * Right column: three receipts, divided by hairlines — the platform metrics,
 * then the two CRM engagements. Everything here is copy that already exists
 * elsewhere on the site; the core-stack sentence was removed because the
 * Skills section now carries it.
 *
 * The whole section is one grid with named areas, so the mobile order
 * (heading, intro, proof, details, actions) is the source order. Nothing is
 * duplicated to reorder it, and no card is drawn around any of it.
 */

const PROOF = [
  {
    name: "1875 Baydin x U9",
    metrics: [
      { value: "133,740", label: "registered users" },
      { value: "115,734", label: "active accounts" },
    ],
    detail: "Sole developer, telco billing platform",
  },
  {
    name: "BizFlow CRM Desktop",
    detail:
      "Offline-first Electron + React, signed licensing and release infrastructure.",
  },
  {
    name: "Enterprise CRM",
    detail: "Owned five modules, greenfield.",
  },
];

const FACTS = [
  { label: "Base", value: "Yangon, Myanmar" },
  { label: "Focus", value: "Full-Stack / Backend" },
  { label: "Status", value: "Open to relocation · Myanmar & Thailand" },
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
          className={`about__lead reveal ${copyVisible ? "is-visible" : ""}`}
        >
          <p>
            I build production web systems end to end — database schema, APIs,
            UI, and the Linux servers they run on. Most of my work is TypeScript
            and Node.js, with React and Next.js on the front.
          </p>
        </div>

        <ul className="about__proof">
          {PROOF.map((entry) => (
            <li className="about__proof-entry" key={entry.name}>
              <h3 className="about__proof-name">{entry.name}</h3>

              {entry.metrics && (
                <dl className="about__metrics">
                  {entry.metrics.map((metric) => (
                    <div className="about__metric" key={metric.label}>
                      <dt className="about__metric-label">{metric.label}</dt>
                      <dd className="about__metric-value">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <p className="about__proof-detail">{entry.detail}</p>
            </li>
          ))}
        </ul>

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
  );
}

export default About;
