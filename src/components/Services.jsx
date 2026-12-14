import { useState } from "react";
import Icon from "../icons.jsx";
import { SERVICES } from "../data.js";
import { useInView } from "../hooks.js";

export default function Services({ onQuote }) {
  const [active, setActive] = useState(SERVICES[0].key);
  const [ref, inView] = useInView(0.12);
  const service = SERVICES.find((s) => s.key === active) ?? SERVICES[0];

  return (
    <section id="services" className="section" ref={ref}>
      <div className={`container reveal ${inView ? "is-in" : ""}`}>
        <header className="section-head">
          <p className="eyebrow">01 — Services</p>
          <h2>
            One team for every <em>electrical</em> job.
          </h2>
          <p className="section-sub">Pick a service to see what's included. Each one can be quoted in a click.</p>
        </header>

        <div className="explorer">
          <div className="explorer-list" role="tablist" aria-label="Services" aria-orientation="vertical">
            {SERVICES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                id={`tab-${s.key}`}
                aria-selected={active === s.key}
                aria-controls="service-panel"
                className={`explorer-tab ${active === s.key ? "is-active" : ""}`}
                onClick={() => setActive(s.key)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    const next = SERVICES[(i + (e.key === "ArrowDown" ? 1 : SERVICES.length - 1)) % SERVICES.length];
                    setActive(next.key);
                    document.getElementById(`tab-${next.key}`)?.focus();
                  }
                }}
              >
                <span className="explorer-num">{String(i + 1).padStart(2, "0")}</span>
                <Icon name={s.icon} size={20} />
                <span className="explorer-name">{s.title}</span>
                <Icon name="arrow" size={16} className="explorer-arrow" />
              </button>
            ))}
          </div>

          <div className="explorer-panel" role="tabpanel" id="service-panel" aria-labelledby={`tab-${service.key}`} key={service.key}>
            <div className="explorer-icon">
              <Icon name={service.icon} size={44} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <ul className="checklist">
              {service.points.map((p) => (
                <li key={p}>
                  <Icon name="check" size={18} /> {p}
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn-primary" onClick={() => onQuote(service.title)}>
              Request a quote for this <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
