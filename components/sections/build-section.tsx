import { ScoreGrid } from "@/components/ui/score-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteMetrics } from "@/lib/generated-site-metrics";
import { stackGroups } from "@/lib/site-data";

export function BuildSection() {
  return (
    <section id="build" className="content-section split-section">
      <div className="stack-panel">
        <SectionHeading
          eyebrow="Build"
          title="How I built this site"
          description="A Next.js frontend backed by my own Spring Boot API and Postgres database, which powers the contact form below."
        />

        <div className="stack-groups">
          {stackGroups.map((group) => (
            <article key={group.label} className="stack-group">
              <span>{group.label}</span>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="timeline-panel">
        <article className="timeline-item">
          <span>Footprint</span>
          <h3>What the build looks like</h3>
          <ScoreGrid items={siteMetrics.bundleStats} />
        </article>

        <article className="timeline-item">
          <span>Lighthouse</span>
          <h3>Latest Lighthouse results</h3>
          <ScoreGrid items={siteMetrics.lighthouseCategories} />
          <ul className="achievement-list">
            {siteMetrics.lighthouseVitals.map((metric) => (
              <li key={metric.label}>
                <strong>{metric.label}:</strong> {metric.value}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
