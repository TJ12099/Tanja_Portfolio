import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/site.js";
import { getCaseStudy } from "../data/caseStudies.js";
import { Arrow, Spark } from "../components/Marks.jsx";
import { Screen, Wireframe } from "../components/StudyScreens.jsx";
import HtmlCaseStudy from "./HtmlCaseStudy.jsx";
import "../case-study.css";

const htmlStudies = {
  nexus: {
    title: "Nexus Business Solutions",
    src: "./nexus-case-study.html",
  },
  "karin-bronkhorst": {
    title: "Karin Bronkhorst",
    src: "./karin-case-study.html",
  },
  elmas: {
    title: "Elma's",
    src: "./elmas-case-study.html",
  },
  "riakona-electrical": {
    title: "Riakona Electrical",
    src: "./riakona-case-study.html",
  },
};

const contents = [
  ["overview", "Overview"],
  ["discovery", "Discovery"],
  ["process", "Process"],
  ["design", "Final design"],
  ["impact", "Impact"],
  ["learnings", "Learnings"],
];

export default function CaseStudy() {
  const { id } = useParams();
  const study = getCaseStudy(id);
  const htmlStudy = htmlStudies[id];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (htmlStudy) {
      document.title = `${htmlStudy.title} — Tanja Nel`;
    } else {
      document.title = study ? `${study.title} — Tanja Nel` : "Tanja Nel — UI/UX Portfolio";
    }
    return () => {
      document.title = "Tanja Nel — UI/UX Portfolio";
    };
  }, [study, id, htmlStudy]);

  if (htmlStudy) {
    return <HtmlCaseStudy title={htmlStudy.title} src={htmlStudy.src} />;
  }

  if (!study) {
    return (
      <main id="content" className="cs cs-missing" tabIndex={-1}>
        <div className="wrap">
          <h1>That project isn’t here.</h1>
          <Link to="/" state={{ scrollTo: "work" }}>
            Back to the work
          </Link>
        </div>
      </main>
    );
  }

  const index = projects.findIndex((project) => project.id === study.id);
  const next = projects[(index + 1) % projects.length];

  function jump(target) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(target)?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <main id="content" className="cs" tabIndex={-1}>
      <header className="cs-hero">
        <div className="wrap">
          <Link className="cs-back" to="/" state={{ scrollTo: "work" }}>
            <Arrow />
            All projects
          </Link>
          <div className="cs-hero-grid">
            <div>
              <p className="kicker">
                <Spark />
                {study.kind}
              </p>
              <h1>{study.title}</h1>
              <p className="cs-subtitle">{study.subtitle}</p>
              <dl className="cs-meta">
                <div>
                  <dt>Role</dt>
                  <dd>{study.role}</dd>
                </div>
                <div>
                  <dt>Duration</dt>
                  <dd>{study.duration}</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>{study.tools}</dd>
                </div>
              </dl>
              <a className="btn btn-sage" href={study.liveUrl ?? projects[index].liveUrl} target="_blank" rel="noreferrer">
                View the live site
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
            <figure className="cs-hero-figure">
              <Screen project={study.id} variant={study.screens[0].variant} />
            </figure>
          </div>
          <nav className="cs-contents" aria-label="On this page">
            {contents.map(([target, label]) => (
              <button key={target} type="button" onClick={() => jump(target)}>
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <section className="cs-section" id="overview" aria-labelledby="overview-title">
        <div className="wrap">
          <div className="cs-overview">
            <div>
              <p className="kicker">
                <Spark />
                Project overview
              </p>
              <h2 id="overview-title">What this was</h2>
              <p>{study.overview}</p>
            </div>
            <dl className="cs-facts">
              {study.facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="cs-problem">
            <p className="kicker">
              <Spark />
              Problem and solution
            </p>
            <h2 className="cs-split-title">
              <span>{study.problemTitle}</span>
            </h2>
            <p className="cs-lead">{study.problemLead}</p>
            <p className="cs-body">{study.problemText}</p>
            <div className="cs-split">
              <figure className="cs-frame">
                <Screen project={study.id} variant={study.screens[0].variant} />
              </figure>
              <div className="cs-panel">
                <h3>Problems</h3>
                <ul>
                  {study.problems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="cs-split cs-split-flip">
              <div className="cs-panel cs-panel-sage">
                <h3>What I changed</h3>
                <ul>
                  {study.solutions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <figure className="cs-frame">
                <Screen project={study.id} variant={study.screens[1].variant} />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-section cs-discover" id="discovery" aria-labelledby="discovery-title">
        <div className="wrap">
          <p className="kicker">
            <Spark />
            Exploration and discovery
          </p>
          <h2 id="discovery-title">User persona</h2>
          <p className="cs-intro">{study.discoveryIntro}</p>

          <div className="cs-persona">
            <div className="cs-pains">
              <h3>
                <span className="cs-mini-icon">
                  <Arrow />
                </span>
                Pain points
              </h3>
              <ul>
                {study.persona.pains.map((pain) => (
                  <li key={pain}>{pain}</li>
                ))}
              </ul>
            </div>
            <figure className="cs-person">
              <div className="cs-monogram" aria-hidden="true">
                {study.persona.name.slice(0, 1)}
              </div>
              <figcaption>
                <strong>{study.persona.name}</strong>
                <span>{study.persona.meta}</span>
                <blockquote>“{study.persona.quote}”</blockquote>
              </figcaption>
            </figure>
            <div className="cs-goals">
              <h3>
                <span className="cs-mini-icon">
                  <Arrow />
                </span>
                Goals
              </h3>
              <ol>
                {study.persona.goals.map((goal, goalIndex) => (
                  <li key={goal}>
                    <span>{String(goalIndex + 1).padStart(2, "0")}</span>
                    {goal}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="cs-methods">
            {study.methods.map((method) => (
              <article key={method.title}>
                <h3>{method.title}</h3>
                <p>{method.why}</p>
                <p>{method.found}</p>
                <p className="cs-next">
                  <strong>What changed. </strong>
                  {method.next}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section cs-process" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <div className="cs-process-head">
            <p className="kicker">
              <Spark />
              UX design process
            </p>
            <h2 id="process-title">From the task to a page</h2>
          </div>
          <ol className="cs-phases">
            <li>
              <h3>Discovery</h3>
              <span>Understand the visit</span>
              <i />
            </li>
            <li className="is-focus">
              <h3>Design</h3>
              <span>Order and wireframes</span>
              <i />
            </li>
            <li>
              <h3>Delivery</h3>
              <span>Interface and build</span>
              <i />
            </li>
          </ol>
          <ol className="cs-steps">
            {study.steps.map((step) => (
              <li key={step}>
                <span className="cs-mini-icon">
                  <Arrow />
                </span>
                {step}
              </li>
            ))}
          </ol>
          <p className="cs-process-note">{study.processNote}</p>
          <div className="cs-wires">
            <figure>
              <figcaption>Before</figcaption>
              <Wireframe blocks={study.before} />
              <p>{study.beforeCaption}</p>
            </figure>
            <figure>
              <figcaption>After</figcaption>
              <Wireframe blocks={study.after} />
              <p>{study.afterCaption}</p>
            </figure>
          </div>
        </div>
      </section>

      <section className="cs-section" id="design" aria-labelledby="design-title">
        <div className="wrap">
          <p className="kicker">
            <Spark />
            Final design
          </p>
          <h2 id="design-title">Typography and colour</h2>
          <p className="cs-intro">{study.finalIntro}</p>
          <div className="cs-type">
            <div className="cs-specimen" aria-hidden="true">
              <span>Aa</span>
              <span>Aa</span>
            </div>
            <div>
              <p className="cs-type-name">{study.type.display}</p>
              <p>{study.type.body}</p>
              <p>{study.type.note}</p>
              <div className="cs-weights">
                {study.weights.map((weight) => (
                  <span key={weight} className={weight === "Medium" ? "is-on" : ""}>
                    {weight}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <ul className="cs-swatches">
            {study.colors.map((color, colorIndex) => (
              <li key={color.hex} style={{ background: color.hex }} data-ink={color.ink}>
                <span>{String(colorIndex + 1).padStart(2, "0")}</span>
                <strong>{color.name}</strong>
                <em>{color.hex}</em>
              </li>
            ))}
          </ul>
          <div className="cs-gallery">
            {study.screens.map((screen) => (
              <figure key={screen.variant}>
                <Screen project={study.id} variant={screen.variant} />
                <figcaption>{screen.caption}</figcaption>
              </figure>
            ))}
          </div>
          <a className="btn btn-line" href={projects[index].liveUrl} target="_blank" rel="noreferrer">
            Open the live site
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section className="cs-section cs-impact" id="impact" aria-labelledby="impact-title">
        <div className="wrap">
          <p className="kicker">
            <Spark />
            Impact
          </p>
          <h2 id="impact-title">What the design changed</h2>
          <ol>
            {study.impact.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cs-section" id="learnings" aria-labelledby="learnings-title">
        <div className="wrap">
          <p className="kicker">
            <Spark />
            Learnings
          </p>
          <h2 id="learnings-title">What I’d keep, and what I’d change</h2>
          <div className="cs-learnings">
            {study.learnings.map((item, itemIndex) => (
              <article key={item.title}>
                <span>{String(itemIndex + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="cs-footer-nav">
            <Link to="/" state={{ scrollTo: "work" }}>
              All projects
            </Link>
            <Link to={`/work/${next.id}`}>
              Next: {next.title}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
