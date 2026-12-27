import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/lib/site-data";

export function ExperienceSection() {
  return (
    <section id="experience" className="content-section">
      <SectionHeading
        eyebrow="Experience"
        title="Work I have done so far"
        description="I started with internships, picked up product ownership early, and ended up building 0→1 products and flows with real business impact."
      />

      <div className="systems-stack">
        {experiences.map((experience) => (
          <article
            key={`${experience.company}-${experience.title}`}
            className="system-card"
          >
            <div>
              <p className="system-card__eyebrow">{experience.eyebrow}</p>
              <h3>
                {experience.title}
                <span className="company-link">
                  {" "}
                  at{" "}
                  <a href={experience.href} target="_blank" rel="noreferrer">
                    {experience.company}
                  </a>
                </span>
              </h3>
            </div>

            <ul>
              {experience.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
