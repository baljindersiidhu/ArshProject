import Icon from "../icons.jsx";
import { SITE } from "../data.js";
import Lightning from "../bits/Lightning.jsx";
import RotatingText from "../bits/RotatingText.jsx";
import BlurText from "../bits/BlurText.jsx";
import Magnet from "../bits/Magnet.jsx";
import ElectricBorder from "../bits/ElectricBorder.jsx";
import ScrollVelocity from "../bits/ScrollVelocity.jsx";

const ROTATING = ["panel upgrades", "EV chargers", "emergency repairs", "full rewiring", "smart lighting"];

const TRUST = [
  { icon: "shield", label: "Licensed & insured" },
  { icon: "check", label: "ESA certified" },
  { icon: "clock", label: "60-min emergency response" },
];

export default function Hero() {
  return (
    <>
      <section id="top" className="hero">
        <div className="hero-lightning" aria-hidden="true">
          <Lightning
            color="#F4B331"
            bolts={1}
            branches={0.45}
            xOffset={0.55}
            angle={-6}
            thickness={1.1}
            glow={0.9}
            intensity={0.9}
            speed={0.8}
            flicker={0.5}
            mouseStrength={0.6}
          />
        </div>
        <div className="hero-fade" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-on-dark">
              <span className="live-dot" aria-hidden="true" /> Edmonton · Alberta · Across Canada
            </p>

            <h1>
              Licensed electricians for
              <RotatingText
                texts={ROTATING}
                mainClassName="hero-rotate"
                highlight
                highlightColor="#F4B331"
                staggerFrom="last"
                staggerDuration={0.02}
                rotationInterval={2600}
                splitBy="characters"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
              />
            </h1>

            <BlurText
              text="Safe, code-compliant electrical work for homes and businesses, from a single outlet to a full commercial fit-out."
              className="lede"
              delay={45}
              animateBy="words"
              direction="bottom"
            />

            <div className="hero-actions">
              <Magnet padding={60} magnetStrength={4}>
                <a className="btn btn-amber btn-lg" href={`tel:${SITE.phone}`}>
                  <Icon name="phone" size={18} /> Call {SITE.phoneDisplay}
                </a>
              </Magnet>
              <Magnet padding={60} magnetStrength={4}>
                <a className="btn btn-outline-light btn-lg" href="#contact">
                  Free estimate <Icon name="arrow" size={18} />
                </a>
              </Magnet>
            </div>

            <ul className="trust" aria-label="Credentials">
              {TRUST.map((t) => (
                <li key={t.label}>
                  <Icon name={t.icon} size={16} /> {t.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-visual-wrap">
            <ElectricBorder color="#F4B331" speed={0.8} chaos={0.45} thickness={2} borderRadius={18} theme="dark">
              <figure className="hero-visual">
                <img
                  src="/herosection2.jpg"
                  alt="Hi-Ampere electrician working on a home electrical panel"
                  width="1067"
                  height="1600"
                  fetchPriority="high"
                />
                <figcaption className="hero-card">
                  <span className="hero-card-label">Live dispatch</span>
                  <strong>Emergency crew on call</strong>
                  <span className="hero-card-meta">
                    <span className="live-dot" aria-hidden="true" /> Average arrival under 60 min
                  </span>
                </figcaption>
              </figure>
            </ElectricBorder>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <ScrollVelocity
          texts={["Panel upgrades ⚡ EV chargers ⚡ Emergency repairs ⚡ Rewiring ⚡ Smart lighting ⚡ Inspections ⚡ "]}
          velocity={40}
          numCopies={4}
          parallaxClassName="ticker-parallax"
          scrollerClassName="ticker-scroller"
        />
      </div>
    </>
  );
}
