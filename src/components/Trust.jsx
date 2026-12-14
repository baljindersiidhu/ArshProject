import { useRef, useState } from "react";
import Icon from "../icons.jsx";
import { STATS, WHY_US } from "../data.js";
import { useInView } from "../hooks.js";
import SpotlightCard from "../bits/SpotlightCard.jsx";
import CountUp from "../bits/CountUp.jsx";

// Free photos: Unsplash (Eugene Chystiakov), Pexels #257736. Swap for real Hi-Ampere job photos when available.
const BEFORE_IMG = "https://images.unsplash.com/photo-1761251947512-a293e482919f?auto=format&fit=crop&w=1400&q=75";
const AFTER_IMG = "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1400";
const ABOUT_IMG = "https://images.unsplash.com/photo-1758101755915-462eddc23f57?auto=format&fit=crop&w=1200&q=75";

export function WhyUs() {
  const [ref, inView] = useInView(0.12);
  return (
    <section className="section section-dark" id="why" ref={ref}>
      <div className={`container reveal ${inView ? "is-in" : ""}`}>
        <div className="why-head">
          <div>
            <p className="eyebrow eyebrow-on-dark">02 — Why Hi-Ampere</p>
            <h2>
              Licensed people, <em>honest</em> prices.
            </h2>
          </div>
          <p className="section-sub">
            Licensed expertise, fast response and transparent pricing, so the work is done right the first time.
          </p>
        </div>
        <div className="why-cards">
          {WHY_US.map((item, i) => (
            <SpotlightCard
              key={item.title}
              className="why-card"
              spotlightColor="rgba(244, 179, 49, 0.28)"
              intensity={0.22}
              theme="dark"
              style={{ "--d": `${i * 70}ms` }}
            >
              <span className="why-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="stats" aria-label="Company numbers">
      <div className="container stats-grid">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-num">
              <CountUp to={s.target} separator="," duration={2.2} />
              <span>{s.suffix}</span>
            </div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  const [ref, inView] = useInView(0.12);
  return (
    <section id="about" className="section" ref={ref}>
      <div className={`container about-grid reveal ${inView ? "is-in" : ""}`}>
        <figure className="about-photo">
          <img src={ABOUT_IMG} alt="Electrician testing an electrical panel with a multimeter" loading="lazy" width="1200" height="900" />
          <figcaption>
            <strong>5+</strong> years of excellence
          </figcaption>
        </figure>
        <div>
          <p className="eyebrow">03 — About</p>
          <h2>
            Built in Edmonton, <em>trusted</em> across Canada.
          </h2>
          <p className="section-sub">
            Founded in Edmonton in 2021, Hi-Ampere has grown into a respected electrical contractor. The work stays the
            same: quality workmanship, honest pricing and a focus on safety.
          </p>
          <p className="section-sub">
            Every electrician is fully licensed and ESA-certified. We bring modern equipment and a customer-first
            approach to every job, from a single outlet to whole commercial systems.
          </p>
          <div className="about-points">
            <div>
              <Icon name="shield" size={22} />
              <strong>ESA certified</strong>
              <span>Every electrician holds valid ESA certification.</span>
            </div>
            <div>
              <Icon name="check" size={22} />
              <strong>Permit ready</strong>
              <span>We handle permits and inspections from start to finish.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BeforeAfter() {
  const [ref, inView] = useInView(0.2);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const box = useRef(null);

  const setFromClientX = (clientX) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(Math.max(pct, 4), 96));
  };

  const onKey = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(p - 4, 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(p + 4, 96));
  };

  return (
    <section className="section section-alt" ref={ref}>
      <div className={`container reveal ${inView ? "is-in" : ""}`}>
        <header className="section-head">
          <p className="eyebrow">04 — Transformations</p>
          <h2>
            Before &amp; <em>after</em>.
          </h2>
          <p className="section-sub">Drag the handle to compare an outdated panel with a modern upgrade.</p>
        </header>

        <div
          className="compare"
          ref={box}
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setFromClientX(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          {/* After = full layer underneath, visible to the right of the handle */}
          <figure className="compare-side compare-after">
            <img src={AFTER_IMG} alt="Modern breaker panel with neat, labelled wiring" loading="lazy" draggable="false" />
            <span className="compare-tag compare-tag-right">After</span>
            <figcaption>Modern 200A breaker panel</figcaption>
          </figure>
          {/* Before = top layer, clipped to the left of the handle */}
          <figure className="compare-side compare-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img src={BEFORE_IMG} alt="Old exposed electrical panel on a cracked wall" loading="lazy" draggable="false" />
            <span className="compare-tag">Before</span>
            <figcaption>Outdated, exposed panel</figcaption>
          </figure>
          <div className="compare-handle" style={{ left: `${pos}%` }}>
            <button
              type="button"
              role="slider"
              aria-label="Compare before and after"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(pos)}
              onKeyDown={onKey}
            >
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
