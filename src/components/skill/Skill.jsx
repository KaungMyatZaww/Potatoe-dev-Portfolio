import SectionHeader from "../common/SectionHeader";
import useReveal from "../../hooks/useReveal";
import { skills, skillLanes, skillProof } from "../../data/portfolio";
import BrushStroke from "./BrushStroke";
import "./skill.scss";

/**
 * Skills as two registers rather than a wall of equal cells.
 *
 *   1. Proof cards — a handful of tools that carry a receipt, not just a name.
 *      Every line of copy is supplied; `TODO` placeholders render underlined.
 *   2. Stroke lanes — all thirty tools, grouped by layer in request order, with
 *      a drawn ink rule beneath each row.
 *
 * Marks without an official logo (SQL, REST APIs, AWS) carry no logo and no
 * empty slot, so no invented badge is put where a brand mark would be.
 */

const TODO_PATTERN = /^TODO\b/;

function placeholder(text) {
  return TODO_PATTERN.test(text) ? " is-todo" : "";
}

function ProofCard({ card, index }) {
  const [ref, isVisible] = useReveal({ threshold: 0.2 });

  return (
    <li
      ref={ref}
      className={`skill__card reveal ${isVisible ? "is-visible" : ""}`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <div className="skill__card-marks" aria-hidden="true">
        {card.logos.map((src, position) => (
          <img
            key={`${src}-${position}`}
            src={src}
            alt=""
            width="32"
            height="32"
            loading="lazy"
          />
        ))}
      </div>

      <h3 className="skill__card-name">{card.name}</h3>
      <p className={`skill__card-evidence${placeholder(card.evidence)}`}>
        {card.evidence}
      </p>
      <p className={`skill__card-project${placeholder(card.project)}`}>
        {card.project}
      </p>
    </li>
  );
}

function Lane({ lane, tools, index }) {
  const [ref, isVisible] = useReveal({ threshold: 0.2 });

  return (
    <li className="skill__lane">
      <h3 className="skill__lane-title">{lane.label}</h3>

      <ul className="skill__tools">
        {tools.map((tool) => (
          <li className="skill__tool" key={tool.name}>
            {/* No logo? No slot either — a reserved column would leave a gap
                and a word in it would only repeat the name beside it. */}
            {tool.logo && (
              <span className="skill__tool-mark" aria-hidden="true">
                <img
                  src={tool.logo}
                  alt=""
                  width="24"
                  height="24"
                  loading="lazy"
                />
              </span>
            )}
            <span className="skill__tool-name">{tool.name}</span>
          </li>
        ))}
      </ul>

      <div
        ref={ref}
        className={`skill__stroke-wrap ${isVisible ? "is-visible" : ""}`}
        style={{
          "--stroke-index": index,
          // Heaviest at the top lane, drying out toward the base of the sheet.
          "--stroke-weight": 1 - index * 0.175,
        }}
      >
        <BrushStroke index={index} />
      </div>
    </li>
  );
}

function Skill() {
  return (
    <div className="skill">
      <div className="skill__inner">
        <SectionHeader
          index="03"
          kicker="Technologies I've worked with"
          title="Skills & Technologies"
          jp="技術"
        />

        <ul className="skill__proof">
          {skillProof.map((card, index) => (
            <ProofCard key={card.name} card={card} index={index} />
          ))}
        </ul>

        <ul className="skill__lanes">
          {skillLanes.map((lane, index) => (
            <Lane
              key={lane.id}
              lane={lane}
              index={index}
              tools={skills.filter((skill) => skill.lane === lane.id)}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Skill;
