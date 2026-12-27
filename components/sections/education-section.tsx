import { SectionHeading } from "@/components/ui/section-heading";
import { achievements, education } from "@/lib/site-data";

export function EducationSection() {
  return (
    <section id="education" className="content-section">
      <SectionHeading
        eyebrow="Education"
        title="Where I studied"
        description="I studied physics at BITS Pilani, then did a master's in computer science, with certifications picked up along the way."
      />

      <div className="systems-stack">
        {education.map((entry) => (
          <article key={entry.school} className="system-card">
            <div>
              <p className="system-card__eyebrow">{entry.eyebrow}</p>
              <h3>{entry.school}</h3>
            </div>

            <ul>
              {entry.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </article>
        ))}

        <article className="system-card">
          <div>
            <p className="system-card__eyebrow">Certifications & Test Scores</p>
            <h3>Credentials</h3>
          </div>

          <ul>
            {achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
