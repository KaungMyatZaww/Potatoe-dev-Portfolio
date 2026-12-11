import SectionHeader from "../common/SectionHeader";
import useReveal from "../../hooks/useReveal";
import { skills } from "../../data/portfolio";
import "./skill.scss";

/**
 * Skills without an official brand mark (SQL, REST APIs, AWS, mCloud) render a
 * typographic monogram instead of a broken image.
 */
function monogram(name) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 4).toUpperCase();
  return words.map((word) => word[0]).join("").slice(0, 4).toUpperCase();
}

function SkillCell({ skill, index }) {
  const [ref, isVisible] = useReveal({ threshold: 0.1 });
  const ordinal = String(index + 1).padStart(2, "0");

  return (
    <li
      ref={ref}
      className={`skill__cell reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="skill__cell-meta">
        <span className="skill__ordinal">{ordinal}</span>
        <span className="skill__category">{skill.category}</span>
      </div>

      <div className="skill__mark">
        {skill.logo ? (
          <img src={skill.logo} alt="" width="56" height="56" loading="lazy" />
        ) : (
          <span className="skill__monogram" aria-hidden="true">
            {skill.short || monogram(skill.name)}
          </span>
        )}
      </div>

      <h3 className="skill__name">{skill.name}</h3>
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

        <ul className="skill__grid">
          {skills.map((skill, index) => (
            <SkillCell
              key={skill.name}
              skill={skill}
              index={index}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Skill;
