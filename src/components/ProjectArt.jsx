export default function ProjectArt({ name }) {
  if (name === "nexus") return <NexusArt />;
  if (name === "elmas") return <ElmasArt />;
  return <KarinArt />;
}

function KarinArt() {
  return (
    <div className="art art-karin" aria-hidden="true">
      <div className="karin-panel">
        <span className="karin-orb karin-orb-a" />
        <span className="karin-orb karin-orb-b" />
      </div>
      <div className="karin-copy">
        <strong>Welcome</strong>
        <span className="karin-lines">
          <i />
          <i />
        </span>
        <em className="mini-pill">Practice</em>
      </div>
    </div>
  );
}

function NexusArt() {
  return (
    <div className="art art-nexus" aria-hidden="true">
      <div className="nx-window">
        <div className="nx-top">
          <i />
          <i />
          <i />
          <b>Clients</b>
        </div>
        <div className="nx-pills">
          <span>Records</span>
          <span className="on">Follow-ups</span>
          <span>Tasks</span>
        </div>
        <div className="nx-rows">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

function ElmasArt() {
  return (
    <div className="art art-elmas" aria-hidden="true">
      <span className="plate plate-main" />
      <span className="plate plate-sage" />
      <span className="plate plate-ivory" />
      <div className="elmas-copy">
        <strong>Elma's</strong>
        <small>Since 1992</small>
        <div className="elmas-pills">
          <span>Breakfast</span>
          <span>Burgers</span>
          <span>Waffles</span>
        </div>
      </div>
    </div>
  );
}
