import elmasCard from "../assets/Elmas-Card.jpg";
import elmasLogo from "../assets/Elmas-logo.png";
import karinCard from "../assets/Karin-Card.jpg";
import karinLogo from "../assets/Karin-logo.png";
import nexusCard from "../assets/Nexus-Card.jpg";
import nexusLogo from "../assets/Nexus-logo.png";
import riakonaCard from "../assets/Riakona-Card.jpg";
import riakonaLogo from "../assets/Riakona-logo.png";

const brand = {
  "karin-bronkhorst": {
    mark: "pv-mark-karin",
    glow: "pv-glow-karin",
    blank: "pv-blank-karin",
    card: karinCard,
    logo: karinLogo,
    blurb:
      "Bryanston educational psychology practice — a calm first visit for children, teens, and adults.",
  },
  nexus: {
    mark: "pv-mark-nexus",
    glow: "pv-glow-nexus",
    blank: "pv-blank-nexus",
    card: nexusCard,
    logo: nexusLogo,
    blurb:
      "Consultant workspace where client records, follow-ups, and next steps live in one place.",
  },
  elmas: {
    mark: "pv-mark-elmas",
    glow: "pv-glow-elmas",
    blank: "pv-blank-elmas",
    card: elmasCard,
    logo: elmasLogo,
    blurb:
      "Family restaurant at Mayville Mall — real food, specials, and a clearer path to visit.",
  },
  "riakona-electrical": {
    mark: "pv-mark-riakona",
    glow: "pv-glow-riakona",
    blank: "pv-blank-riakona",
    card: riakonaCard,
    logo: riakonaLogo,
    blurb:
      "24/7 Pretoria electrician — emergency work, installs, backup power, and a clear way to call.",
  },
};

export default function CardPreview({ id }) {
  const active = brand[id];

  return (
    <div className="pv-board">
      <div className="pv-shot" aria-hidden="true">
        {active ? <img src={active.card} alt="" /> : null}
      </div>
      <div className="pv-side">
        <div
          className={`pv-tile pv-mark${active ? ` ${active.mark}` : ""}`}
          aria-hidden="true"
        >
          {active ? <img src={active.logo} alt="" /> : null}
        </div>
        <div
          className={`pv-tile pv-glow${active ? ` ${active.glow}` : ""}`}
          aria-hidden="true"
        />
        <div
          className={`pv-tile pv-blank${active ? ` ${active.blank}` : ""}`}
        >
          {active?.blurb ? (
            <>
              <span className="pv-blurb-kicker" aria-hidden="true">
                About
              </span>
              <p className="pv-blurb">{active.blurb}</p>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
