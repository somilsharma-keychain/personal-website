import { profile } from "@/lib/site-data";
import ContactForm from "../contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="content-section contact-section">
      <p className="eyebrow">Contact</p>
      <h2>Open to good full-stack work.</h2>
      <p>
        Based in {profile.location}, working with US-based teams. Reach out if
        you are hiring for full-stack or frontend roles or just want to talk
        product and engineering.
      </p>
      <ContactForm />
      <p className="contact-alt">Or reach me directly</p>
      <div className="hero-meta hero-meta-centered">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={`tel:${profile.phone}`}>{profile.phone}</a>
        <a href={profile.resumeHref} download>
          Resume
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}
