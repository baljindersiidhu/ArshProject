import Icon from "../icons.jsx";
import { SITE } from "../data.js";

const TRUST = [
  { icon: "shield", label: "Licensed & insured" },
  { icon: "check", label: "ESA certified" },
  { icon: "clock", label: "60-min emergency response" },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Edmonton · Alberta · Across Canada</p>
          <h1>
            Power you can <em>trust</em>,
            <br />
            on the job <span className="underline">first time</span>.
          </h1>
          <p className="lede">
            Emergency repairs, panel upgrades and full installations for homes and businesses. Safe, code-compliant and
            delivered by licensed electricians.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={`tel:${SITE.phone}`}>
              <Icon name="phone" size={18} /> Call now
            </a>
            <a className="btn btn-ghost btn-lg" href="#contact">
              Free estimate <Icon name="arrow" size={18} />
            </a>
          </div>

          <ul className="trust" aria-label="Credentials">
            {TRUST.map((t) => (
              <li key={t.label}>
                <Icon name={t.icon} size={16} /> {t.label}
              </li>
            ))}
          </ul>
        </div>

        <figure className="hero-visual" aria-label="Electrical work in progress">
          <img src="/herosection2.jpg" alt="Electrician working on a home electrical panel" fetchPriority="high" />
          <figcaption className="hero-card">
            <span className="hero-card-label">Live dispatch</span>
            <strong>Emergency crew on call</strong>
            <span className="hero-card-meta">
              <span className="pulse" aria-hidden="true" /> Average arrival under 60 min
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
