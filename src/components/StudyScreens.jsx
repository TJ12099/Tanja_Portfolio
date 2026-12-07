export function Screen({ project, variant }) {
  if (project === "karin-bronkhorst") return <Karin variant={variant} />;
  if (project === "nexus") return <Nexus variant={variant} />;
  return <Elmas variant={variant} />;
}

export function Wireframe({ blocks }) {
  return (
    <div className="cs-wire" aria-hidden="true">
      {blocks.map((block) => (
        <div key={block.label} className={`cs-wire-block is-${block.size}`}>
          {block.label}
        </div>
      ))}
    </div>
  );
}

function Karin({ variant }) {
  if (variant === "services") {
    return (
      <div className="ui ui-karin" aria-hidden="true">
        <div className="ui-karin-bar">Services</div>
        <ul className="ui-list">
          <li>Play therapy</li>
          <li>EMDR</li>
          <li>Sandplay</li>
          <li>Individual therapy</li>
        </ul>
      </div>
    );
  }
  if (variant === "contact") {
    return (
      <div className="ui ui-karin" aria-hidden="true">
        <div className="ui-karin-bar">Get in touch</div>
        <div className="ui-contact">
          <span>Phone</span>
          <span>Email</span>
          <span>Bryanston</span>
        </div>
      </div>
    );
  }
  return (
    <div className="ui ui-karin" aria-hidden="true">
      <div className="ui-karin-top">
        <i />
        <div>
          <strong>Karin Bronkhorst</strong>
          <em>Educational psychologist</em>
        </div>
      </div>
      <div className="ui-karin-split">
        <div className="ui-karin-photo" />
        <div className="ui-karin-copy">
          <p>Welcome</p>
          <small>Mrs Karin Bronkhorst</small>
          <b>About me</b>
        </div>
      </div>
    </div>
  );
}

function Nexus({ variant }) {
  if (variant === "signin") {
    return (
      <div className="ui ui-nexus" aria-hidden="true">
        <div className="ui-nexus-card">
          <small>Nexus Business Solutions</small>
          <strong>Intelligent client management</strong>
          <em>Records, follow-ups, and next steps.</em>
          <span />
          <span />
          <b>Sign in</b>
        </div>
      </div>
    );
  }
  if (variant === "record") {
    return (
      <div className="ui ui-nexus" aria-hidden="true">
        <div className="ui-nexus-record">
          <header>Client</header>
          <div>
            <p>Record</p>
            <span />
            <span />
          </div>
          <aside>
            <p>Next step</p>
            <b>Due tomorrow</b>
          </aside>
        </div>
      </div>
    );
  }
  return (
    <div className="ui ui-nexus" aria-hidden="true">
      <div className="ui-nexus-list">
        <header>
          <b>Follow-ups</b>
          <i>Due</i>
        </header>
        <span className="is-due">Call · due today</span>
        <span>Email · waiting</span>
        <span>Review · Friday</span>
      </div>
    </div>
  );
}

function Elmas({ variant }) {
  if (variant === "today") {
    return (
      <div className="ui ui-elmas" aria-hidden="true">
        <div className="ui-elmas-top">Today at Elma’s</div>
        <div className="ui-elmas-special">
          <strong>Senior special</strong>
          <em>Weekdays</em>
        </div>
        <div className="ui-elmas-special is-soft">
          <strong>Tuesday waffle</strong>
          <em>Today</em>
        </div>
      </div>
    );
  }
  if (variant === "visit") {
    return (
      <div className="ui ui-elmas" aria-hidden="true">
        <div className="ui-elmas-top">Come say hello</div>
        <ul className="ui-elmas-facts">
          <li>Mayville Mall</li>
          <li>Call the restaurant</li>
          <li>Order for delivery</li>
        </ul>
      </div>
    );
  }
  return (
    <div className="ui ui-elmas" aria-hidden="true">
      <div className="ui-elmas-top">
        <span>Mayville Mall · Pretoria</span>
        <b>Call us</b>
      </div>
      <div className="ui-elmas-hero">
        <p>Real food, more to enjoy</p>
        <div>
          <span>Breakfast</span>
          <span>Burgers</span>
          <span>Waffles</span>
          <span>Kiddies</span>
        </div>
      </div>
    </div>
  );
}
