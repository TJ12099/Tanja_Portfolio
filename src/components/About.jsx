import { focus, profile } from "../data/site.js";
import { Spark } from "./Marks.jsx";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-copy">
            <p className="kicker">
              <Spark />
              About me
            </p>
            <h2>Hello, I’m Tanja.</h2>
            <p className="role">{profile.role}</p>
            <p>
              I design and build the pages people actually use. I pay attention
              to the first screen, the order of the information, and how easy it
              is to call, book, or find the next task.
            </p>
            <p>
              The three projects below are live: a psychology practice, a product
              dashboard, and a neighbourhood restaurant.
            </p>
            <a
              className="btn btn-sage"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              {profile.githubLabel}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>

          <div className="about-visual">
            <div className="about-frame">
              <span className="frame-mark" aria-hidden="true">
                T
              </span>
              <p className="frame-kicker">
                <Spark />
                Focus
              </p>
              <p className="frame-title">
                Clear screens.
                <br />
                Obvious next steps.
              </p>
            </div>
            <a
              className="about-chip"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <strong>TJ12099</strong>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="focus-grid">
          {focus.map((item, index) => (
            <article key={item.title}>
              <p>{String(index + 1).padStart(2, "0")}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
