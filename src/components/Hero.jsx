import { Link } from "react-router-dom";
import { projects } from "../data/site.js";
import { Spark } from "./Marks.jsx";
import { scrollToSection } from "../scroll.js";

export default function Hero() {
  return (
    <div className="hero-shell">
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div className="hero-display">
            <span className="word" aria-hidden="true">
              Portfolio
            </span>
            <h1 id="hero-title" className="word word-sage">
              Portfolio
            </h1>
            <span className="word word-faint" aria-hidden="true">
              Portfolio
            </span>
          </div>

          <div className="hero-copy">
            <p className="kicker kicker-light">
              <Spark />
              Tanja · Web &amp; UI/UX
            </p>
            <p className="lede">Interfaces people can read at a glance.</p>
            <p className="hero-support">
              I’m a web developer focused on UI/UX. The work so far is a therapy
              practice, a client dashboard, and a family restaurant.
            </p>
            <ol className="hero-index">
              {projects.map((project, index) => (
                <li key={project.id}>
                  <Link to={`/work/${project.id}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {project.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <a
        className="scroll-btn"
        href="#about"
        onClick={(event) => {
          event.preventDefault();
          scrollToSection("about");
        }}
      >
        <span aria-hidden="true">
          Scroll
          <br />
          down
        </span>
        <span className="visually-hidden">Scroll to about</span>
      </a>
    </div>
  );
}
