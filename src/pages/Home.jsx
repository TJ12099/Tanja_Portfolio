import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile, projects } from "../data/site.js";
import { scrollToSection } from "../scroll.js";
import { Spark } from "../components/Marks.jsx";
import Portrait, { avatarUrl, usePrefersReducedMotion } from "../components/Portrait.jsx";
import CardPreview from "../components/CardPreview.jsx";
import cursorLogo from "../assets/cursor-logo.png";
import "../landing.css";

export default function Home() {
  const location = useLocation();
  const slotRef = useRef(null);
  const wordmarkRef = useRef(null);
  const glowRef = useRef(null);
  const sparkRef = useRef(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    let id = location.state?.scrollTo;
    if (!id) {
      try {
        id = localStorage.getItem("portfolioScrollTo") || undefined;
        if (id) localStorage.removeItem("portfolioScrollTo");
      } catch {
        id = undefined;
      }
    }
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    const frame = window.requestAnimationFrame(() => scrollToSection(id));
    return () => window.cancelAnimationFrame(frame);
  }, [location.key, location.state]);

  useEffect(() => {
    if (reduce) return;

    const revealNodes = [
      ...document.querySelectorAll(
        ".role-label, .about-left .info-block, .about-right > *, .block-interests, .projects-wrap > .sheet-title, .foot-brand, .foot-links, .foot-copy",
      ),
    ];

    revealNodes.forEach((el, i) => {
      if (el.classList.contains("reveal") || el.classList.contains("reveal-left") || el.classList.contains("reveal-right")) {
        return;
      }
      const mode = i % 3 === 1 ? "reveal-left" : i % 3 === 2 ? "reveal-right" : "reveal";
      el.classList.add(mode, `reveal-delay-${(i % 5) + 1}`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => observer.observe(el));

    document.querySelectorAll(".hero-spark").forEach((el, i) => {
      el.classList.add(i % 2 === 0 ? "float-soft" : "float-soft-alt", `float-delay-${(i % 3) + 1}`);
    });
    document.querySelectorAll(".skill-row li, .pills li, .exp-sparks .spark").forEach((el, i) => {
      el.classList.add(i % 2 === 0 ? "float-soft" : "float-soft-alt", `float-delay-${(i % 3) + 1}`, "magnetic");
    });
    document.querySelectorAll(".explore, .contact-lines a, .foot-links button").forEach((el) => {
      el.classList.add("magnetic");
    });

    const glow = glowRef.current;
    const spark = sparkRef.current;
    const lockup = wordmarkRef.current;
    const magnets = [...document.querySelectorAll(".magnetic")];
    const desktopCursor = window.matchMedia("(min-width: 1024px)");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let gx = mx;
    let gy = my;
    let sx = mx;
    let sy = my;
    let active = false;
    let raf = 0;

    const clearCursor = () => {
      active = false;
      glow?.classList.remove("is-on");
      spark?.classList.remove("is-on");
      if (lockup) lockup.style.transform = "";
      magnets.forEach((el) => {
        el.style.transform = "";
      });
    };

    const onMove = (event) => {
      if (!desktopCursor.matches) return;
      mx = event.clientX;
      my = event.clientY;
      if (!active) {
        active = true;
        glow?.classList.add("is-on");
        spark?.classList.add("is-on");
      }

      if (lockup) {
        const rect = lockup.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (mx - cx) / Math.max(rect.width, 1);
        const dy = (my - cy) / Math.max(rect.height, 1);
        lockup.style.transform = `translate3d(${dx * 14}px, ${dy * 10}px, 0) rotate(${dx * 1.2}deg)`;
      }

      magnets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mx - cx, my - cy);
        if (dist < 120) {
          const pull = (120 - dist) / 120;
          el.style.transform = `translate3d(${(mx - cx) * pull * 0.22}px, ${(my - cy) * pull * 0.22}px, 0)`;
        } else if (el.style.transform) {
          el.style.transform = "";
        }
      });
    };

    const onLeave = () => {
      clearCursor();
    };

    const onCursorBreakpoint = () => {
      if (!desktopCursor.matches) clearCursor();
    };

    const tick = () => {
      if (desktopCursor.matches) {
        gx += (mx - gx) * 0.12;
        gy += (my - gy) * 0.12;
        sx += (mx - sx) * 0.28;
        sy += (my - sy) * 0.28;

        if (glow) glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        if (spark) spark.style.transform = `translate3d(${sx}px, ${sy}px, 0) rotate(${(sx - gx) * 1.4}deg)`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    desktopCursor.addEventListener("change", onCursorBreakpoint);
    raf = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      desktopCursor.removeEventListener("change", onCursorBreakpoint);
      cancelAnimationFrame(raf);
      clearCursor();
    };
  }, [reduce]);

  return (
    <main className="poster" id="content" tabIndex={-1}>
      {!reduce ? (
        <>
          <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
          <div ref={sparkRef} className="cursor-spark" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path
                fill="currentColor"
                d="M8 0.5 9.2 6.8 15.5 8 9.2 9.2 8 15.5 6.8 9.2 0.5 8 6.8 6.8Z"
              />
            </svg>
          </div>
        </>
      ) : null}

      <header className="poster-hero">
        <div className="hero-stage">
          <h1 className="poster-title">
            <span className="role-label">
              UX Designer /
              <br />
              Web Developer
            </span>
            <span className="wordmark" ref={wordmarkRef}>
              <span className="hero-spark hero-spark-p">
                <Spark />
              </span>
              <span className="hero-spark hero-spark-io hero-spark-io-a">
                <Spark />
              </span>
              <span className="hero-spark hero-spark-io hero-spark-io-b">
                <Spark />
              </span>
              <span className="portfolio-word" aria-hidden="true">
                portfolio
              </span>
              <span className="script-overlay">Tanja Nel</span>
              <span className="visually-hidden">portfolio — Tanja Nel</span>
            </span>
          </h1>
        </div>
      </header>

      <section className="about-sheet" id="about" aria-labelledby="about-title">
        <div className="about-layout">
          <div className="about-left">
            <div className="portrait-slot" ref={slotRef}>
              <img
                src={avatarUrl}
                alt="Illustrated portrait of Tanja Nel"
                width="633"
                height="692"
              />
            </div>

            <section className="info-block block-contact" id="contact" aria-labelledby="contact-title">
              <SheetTitle id="contact-title">Contact</SheetTitle>
              <p className="contact-lines">
                <a href={`mailto:${profile.email}`}>
                  <MailIcon />
                  {profile.email}
                </a>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                  <PhoneIcon />
                  {profile.phone}
                </a>
              </p>
            </section>

            <section className="info-block block-languages" aria-labelledby="languages-title">
              <SheetTitle id="languages-title">Languages</SheetTitle>
              <ul className="langs">
                {profile.languages.map((language) => (
                  <li key={language.name}>
                    <span>{language.name}</span>
                    {language.level ? <em>{language.level}</em> : null}
                  </li>
                ))}
              </ul>
            </section>

            <section className="info-block block-skills" aria-labelledby="skills-title">
              <SheetTitle id="skills-title">Technical Skills</SheetTitle>
              <ul className="skill-row">
                <li>
                  <FigmaMark />
                  <span className="visually-hidden">Figma</span>
                </li>
                <li className="skill-canva">
                  <span aria-hidden="true">Canva</span>
                  <span className="visually-hidden">Canva</span>
                </li>
                <li className="skill-cursor">
                  <img src={cursorLogo} alt="" aria-hidden="true" />
                  <span className="visually-hidden">Cursor</span>
                </li>
              </ul>
            </section>
          </div>

          <div className="about-right">
            <div className="about-me">
              <SheetTitle id="about-title">About Me</SheetTitle>
              <p>{profile.about}</p>
            </div>

            <section className="info-block block-education" aria-labelledby="education-title">
              <SheetTitle id="education-title">Education</SheetTitle>
              <p className="edu-title">{profile.education.title}</p>
              <p>{profile.education.school}</p>
              <p className="edu-years">({profile.education.years})</p>
            </section>

            <section className="info-block block-experience" aria-labelledby="experience-title">
              <SheetTitle id="experience-title">Experience</SheetTitle>
              <ol className="timeline">
                {profile.experience.map((item) => (
                  <li key={item.role}>
                    <strong>{item.role}</strong>
                    <span>
                      {item.place} | {item.years}
                    </span>
                    {item.text ? <p>{item.text}</p> : null}
                  </li>
                ))}
              </ol>
              <div className="exp-sparks" aria-hidden="true">
                <Spark />
                <Spark />
                <Spark />
              </div>
            </section>
          </div>

          <section className="info-block block-interests" aria-labelledby="interests-title">
            <SheetTitle id="interests-title">Interests</SheetTitle>
            <ul className="pills">
              {profile.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      <section className="projects" id="work" aria-labelledby="work-title">
        <div className="wrap projects-wrap">
          <SheetTitle id="work-title">My Projects</SheetTitle>
          <ol className="stack">
            {projects.map((project, index) => (
              <li
                key={project.id}
                className="stack-card"
                style={{ "--stack-i": index }}
              >
                <div className="stack-head">
                  <span className="stack-num">{String(index + 1).padStart(2, "0")}</span>
                  <div className="stack-meta">
                    <p className="stack-kicker">Client</p>
                    <h3>{project.client}</h3>
                  </div>
                  {project.external ? (
                    <a
                      className="explore"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Explore Project
                      <span className="visually-hidden">: {project.client}</span>
                    </a>
                  ) : (
                    <Link className="explore" to={`/work/${project.id}`}>
                      Explore Project
                      <span className="visually-hidden">: {project.client}</span>
                    </Link>
                  )}
                </div>
                <div className="stack-preview">
                  <CardPreview id={project.id} />
                </div>
              </li>
            ))}
            <li className="stack-spacer" aria-hidden="true" />
          </ol>
        </div>
      </section>

      <footer className="poster-foot">
        <div className="foot-brand">
          <span className="foot-word" aria-hidden="true">
            Tanja Nel
          </span>
          <span className="foot-script" aria-hidden="true">
            Tanja Nel
          </span>
          <span className="visually-hidden">Tanja Nel</span>
        </div>
        <nav className="foot-links" aria-label="Footer">
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}>
            Home
          </button>
          <button type="button" onClick={() => scrollToSection("about")}>
            About
          </button>
          <button type="button" onClick={() => scrollToSection("work")}>
            Works
          </button>
          <button type="button" onClick={() => scrollToSection("contact")}>
            Contact
          </button>
        </nav>
        <p className="foot-copy">
          © All rights reserved by <span>Tanja Nel</span>
        </p>
      </footer>

      <Portrait
        slotRef={slotRef}
        skipIntro={Boolean(location.state?.scrollTo)}
      />
    </main>
  );
}

function SheetTitle({ id, children }) {
  return (
    <h2 id={id} className="sheet-title">
      <Spark />
      <span>{children}</span>
    </h2>
  );
}

function MailIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2Z"
      />
    </svg>
  );
}

function FigmaMark() {
  return (
    <svg viewBox="0 0 38 57" aria-hidden="true">
      <path fill="currentColor" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
      <path fill="currentColor" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
      <path fill="currentColor" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
      <path fill="currentColor" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
      <path fill="currentColor" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
    </svg>
  );
}

