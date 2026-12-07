import { profile } from "../data/site.js";
import { Spark } from "./Marks.jsx";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact-panel">
          <div>
            <p className="kicker kicker-light">
              <Spark />
              Contact
            </p>
            <h2>Get in touch.</h2>
            <p>
              GitHub is the best place to find me for now. Each card above opens
              a case study, with the live site linked from there.
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="btn btn-sage"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              {profile.githubLabel}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            {profile.email ? (
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            ) : null}
          </div>
          <p className="legal">© {year} {profile.name}</p>
        </div>
      </div>
    </section>
  );
}
