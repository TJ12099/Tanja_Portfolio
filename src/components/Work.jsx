import { Link } from "react-router-dom";
import { projects } from "../data/site.js";
import { Arrow, Spark } from "./Marks.jsx";
import ProjectArt from "./ProjectArt.jsx";

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">
              <Spark />
              Selected work
            </p>
            <h2>Three live projects.</h2>
          </div>
          <p className="section-note">
            A practice, a product, and a restaurant. Open a card for the case
            study.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <Link
              key={project.id}
              id={project.id}
              className="project-card"
              to={`/work/${project.id}`}
            >
              <div className="project-card-media">
                <div className="project-card-art">
                  <ProjectArt name={project.art} />
                </div>
                <span className="project-card-open">Read the case study</span>
              </div>
              <div className="project-card-body">
                <p className="project-card-kind">{project.kind}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <span className="project-card-go">
                  Read the case study
                  <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
