import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/lib/site-data";

export function SkillsSection() {
  return (
    <section id="skills" className="content-section">
      <SectionHeading
        eyebrow="Skills"
        title="What I work with"
        description="React, Next.js, and TypeScript on the frontend; Java, Spring Boot, and Postgres on the backend. Enough of both to ship a feature end to end without waiting on anyone."
      />

      <div className="skill-groups">
        {skillGroups.map((group) => (
          <article key={group.label} className="skill-card">
            <span>{group.label}</span>
            <ul className="skill-chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
