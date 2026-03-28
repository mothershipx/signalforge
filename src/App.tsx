import { ArrowRight, BadgeDollarSign, Radar, Sparkles } from "lucide-react";

import { Ribbons } from "./components/Ribbons";
import { SpotlightCard } from "./components/SpotlightCard";
import "./App.css";

const cards = [
  {
    title: "Find buyer urgency",
    copy: "Cluster market chatter, search spikes, and founder notes into one live board so weak signals stop looking random.",
  },
  {
    title: "Score launch windows",
    copy: "Spot categories where spend is rising before the rest of the market catches up, then package the opportunity fast.",
  },
  {
    title: "Ship the brief",
    copy: "Export a founder-ready plan with buyer angle, offer framing, and the next three tests worth paying for.",
  },
];

function App() {
  return (
    <div className="signalforge-app">
      <header className="hero-shell">
        <Ribbons />
        <div className="hero-backdrop" />
        <div className="hero-content">
          <div className="hero-copy">
            <div className="eyebrow">
              <Radar size={16} />
              Signalforge
            </div>
            <h1>Turn scattered market signals into a product thesis in one sitting.</h1>
            <p>
              A cinematic board for founders who want to scan demand, pressure-test an offer, and walk away with a sharper business
              direction before lunch.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#playbook">
                See the playbook
                <ArrowRight size={18} />
              </a>
              <div className="hero-proof">
                <BadgeDollarSign size={18} />
                Built for paid operators, not passive dashboards
              </div>
            </div>
          </div>
          <div className="hero-panel">
            <div className="glass-panel">
              <p className="panel-label">This week</p>
              <div className="panel-metric">+34%</div>
              <p className="panel-copy">in buyer pull for AI workflow tools across bootstrapped teams</p>
              <div className="panel-tags">
                <span>Search lift</span>
                <span>Founders asking for ROI proof</span>
                <span>Low-code fatigue</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="content-shell">
        <section className="feature-grid" id="playbook">
          {cards.map((card) => (
            <SpotlightCard className="feature-card" key={card.title}>
              <Sparkles className="feature-icon" size={18} />
              <h2>{card.title}</h2>
              <p>{card.copy}</p>
            </SpotlightCard>
          ))}
        </section>

        <section className="story-band">
          <div>
            <p className="band-label">Why teams use it</p>
            <h2>When a market smells interesting, Signalforge helps you decide if it deserves a build budget.</h2>
          </div>
          <div className="story-points">
            <div>
              <strong>01</strong>
              <span>Collect trend fragments from search, forums, investor notes, and sales calls.</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Translate the noise into one buyer problem, one offer angle, and one next experiment.</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Send the brief to your founder team so execution starts from a better commercial position.</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
