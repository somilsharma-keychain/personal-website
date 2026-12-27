import { profile } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">{profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-text">{profile.summary}</p>
      </div>
    </section>
  );
}
