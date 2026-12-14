import { useEffect, useState } from "react";
import Icon from "../icons.jsx";
import { AREAS, FAQS, GALLERY, GALLERY_FILTERS, TESTIMONIALS } from "../data.js";
import { useInView } from "../hooks.js";

export function Gallery() {
  const [ref, inView] = useInView(0.1);
  const [filter, setFilter] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  const items = filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter);
  const current = openIndex !== null ? items[openIndex] : null;

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i - 1 + items.length) % items.length);
    };
    document.body.classList.add("no-scroll");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, items.length]);

  return (
    <section id="gallery" className="section" ref={ref}>
      <div className={`container reveal ${inView ? "is-in" : ""}`}>
        <header className="section-head">
          <p className="eyebrow">05 — Our work</p>
          <h2>
            Recent <em>projects</em>.
          </h2>
          <p className="section-sub">Real work, real results. Filter by type or open a project to see it larger.</p>
        </header>

        <div className="filters" role="group" aria-label="Filter projects">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`chip ${filter === f ? "is-active" : ""}`}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setOpenIndex(null);
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="gallery">
          {items.map((item, i) => (
            <button key={item.label} type="button" className="gallery-item" onClick={() => setOpenIndex(i)}>
              <img src={item.image} alt={item.label} loading="lazy" />
              <span className="gallery-cat">{item.category}</span>
              <span className="gallery-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.label} onClick={() => setOpenIndex(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={current.image} alt={current.label} />
            <figcaption>
              <span>{current.category}</span>
              <strong>{current.label}</strong>
            </figcaption>
          </figure>
          <button type="button" className="lightbox-close" onClick={() => setOpenIndex(null)} aria-label="Close">
            <Icon name="close" size={22} />
          </button>
          <button
            type="button"
            className="lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((i) => (i - 1 + items.length) % items.length);
            }}
            aria-label="Previous project"
          >
            <Icon name="arrowLeft" size={22} />
          </button>
          <button
            type="button"
            className="lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((i) => (i + 1) % items.length);
            }}
            aria-label="Next project"
          >
            <Icon name="arrow" size={22} />
          </button>
        </div>
      )}
    </section>
  );
}

export function Testimonials() {
  const [ref, inView] = useInView(0.1);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6500);
    return () => clearInterval(id);
  }, [paused, count]);

  const t = TESTIMONIALS[index];

  return (
    <section id="reviews" className="section section-alt" ref={ref}>
      <div className={`container reveal ${inView ? "is-in" : ""}`}>
        <header className="section-head">
          <p className="eyebrow">06 — Reviews</p>
          <h2>
            What our <em>clients</em> say.
          </h2>
          <div className="rating">
            <span className="stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="star" size={18} className="icon-fill" />
              ))}
            </span>
            <span>4.9 / 5 from 400+ reviews</span>
          </div>
        </header>

        <div
          className="quote-card"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <blockquote key={index} className="quote-text">
            <p>“{t.text}”</p>
            <footer>
              <span className="avatar" aria-hidden="true">
                {t.initials}
              </span>
              <span>
                <strong>{t.name}</strong>
                <small>
                  {t.city} · <Icon name="check" size={12} /> Verified
                </small>
              </span>
            </footer>
          </blockquote>

          <div className="quote-controls">
            <div className="dots" role="tablist" aria-label="Choose review">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Review from ${item.name}`}
                  className={i === index ? "is-active" : ""}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <div className="quote-arrows">
              <button type="button" onClick={() => setIndex((i) => (i - 1 + count) % count)} aria-label="Previous review">
                <Icon name="arrowLeft" size={18} />
              </button>
              <button type="button" onClick={() => setIndex((i) => (i + 1) % count)} aria-label="Next review">
                <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  const [ref, inView] = useInView(0.1);
  return (
    <section className="section" ref={ref} aria-labelledby="areas-title">
      <div className={`container reveal ${inView ? "is-in" : ""}`}>
        <header className="section-head">
          <p className="eyebrow">07 — Service areas</p>
          <h2 id="areas-title">
            Where we <em>work</em>.
          </h2>
        </header>
        <ul className="areas">
          {AREAS.map((a, i) => (
            <li key={a.name} style={{ "--d": `${i * 80}ms` }}>
              <Icon name="pin" size={20} />
              <div>
                <strong>{a.name}</strong>
                <span>{a.note}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section section-alt" aria-labelledby="faq-title">
      <div className="container faq-wrap">
        <header className="section-head">
          <p className="eyebrow">08 — FAQ</p>
          <h2 id="faq-title">
            Common <em>questions</em>.
          </h2>
        </header>
        <div className="faq">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-btn-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Icon name="plus" size={20} />
                    </span>
                  </button>
                </h3>
                <div className="faq-panel" id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
