import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import Icon from "../icons.jsx";
import { EMAILJS, SERVICES, SITE } from "../data.js";
import { useInView } from "../hooks.js";

const EMPTY = { name: "", phone: "", email: "", service: "", date: "", message: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!/^[+()\-\s\d]{7,}$/.test(form.phone.trim())) errors.phone = "Enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Enter a valid email address.";
  return errors;
}

export default function Contact({ preselectService, onPreselectDone }) {
  const [ref, inView] = useInView(0.1);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" }); // idle | sending | sent | error
  const today = new Date().toISOString().split("T")[0];

  // Pre-fill the service when a visitor clicks "Request a quote" on a service card.
  useEffect(() => {
    if (!preselectService) return;
    setForm((f) => ({ ...f, service: preselectService }));
    onPreselectDone?.();
  }, [preselectService, onPreselectDone]);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ state: "error", message: "Please fix the highlighted fields." });
      return;
    }

    setStatus({ state: "sending", message: "Sending your request…" });
    try {
      // Same EmailJS service, template and public key as the live site.
      const result = await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          name: form.name,
          phone: form.phone,
          email: form.email,
          service: form.service,
          date: form.date,
          message: form.message,
        },
        { publicKey: EMAILJS.publicKey }
      );

      if (result.status === 200) {
        setForm(EMPTY);
        setStatus({ state: "sent", message: "Quote request sent. We'll be in touch within 30 minutes." });
      } else {
        throw new Error(`EmailJS status ${result.status}`);
      }
    } catch (err) {
      console.error(err);
      setStatus({
        state: "error",
        message: `We couldn't send your request. Please call ${SITE.phoneDisplay} instead.`,
      });
    }
  };

  const field = (key, label, input) => (
    <div className={`field ${errors[key] ? "has-error" : ""}`}>
      <label htmlFor={key}>{label}</label>
      {input}
      {errors[key] && (
        <span className="field-error" id={`${key}-error`}>
          {errors[key]}
        </span>
      )}
    </div>
  );

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className={`container contact-grid reveal ${inView ? "is-in" : ""}`}>
        <div className="contact-info">
          <p className="eyebrow">09 — Contact</p>
          <h2>
            Get your <em>free</em> quote.
          </h2>
          <p className="section-sub">
            Tell us about your project and we'll reply within 30 minutes during business hours. Emergency? Call us
            directly, 24/7.
          </p>

          <ul className="contact-list">
            <li>
              <Icon name="phone" size={20} />
              <div>
                <span>Phone</span>
                <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
              </div>
            </li>
            <li>
              <Icon name="mail" size={20} />
              <div>
                <span>Email</span>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </li>
            <li>
              <Icon name="pin" size={20} />
              <div>
                <span>Office</span>
                <p>{SITE.address}</p>
              </div>
            </li>
            <li>
              <Icon name="clock" size={20} />
              <div>
                <span>Hours</span>
                <p>Mon–Fri 7:00–20:00 · Sat 8:00–18:00 · Emergency 24/7</p>
              </div>
            </li>
          </ul>
        </div>

        <form className="quote-form" onSubmit={submit} noValidate aria-describedby="form-status">
          <h3>Request a free estimate</h3>

          <div className="form-row">
            {field(
              "name",
              "Full name *",
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="John Smith"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
            )}
            {field(
              "phone",
              "Phone *",
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 (780) 000-0000"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
            )}
          </div>

          {field(
            "email",
            "Email *",
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          )}

          <div className="form-row">
            {field(
              "service",
              "Service needed",
              <select id="service" value={form.service} onChange={(e) => set("service", e.target.value)}>
                <option value="">Choose a service…</option>
                {SERVICES.map((s) => (
                  <option key={s.key} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            )}
            {field(
              "date",
              "Preferred date",
              <input id="date" type="date" min={today} value={form.date} onChange={(e) => set("date", e.target.value)} />
            )}
          </div>

          {field(
            "message",
            "Message",
            <textarea
              id="message"
              rows={4}
              placeholder="Describe the issue or project…"
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
            />
          )}

          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={status.state === "sending"}>
            <Icon name="bolt" size={18} />
            {status.state === "sending" ? "Sending…" : "Send free quote request"}
          </button>

          <p
            id="form-status"
            className={`form-status is-${status.state}`}
            role="status"
            aria-live="polite"
          >
            {status.message || "We reply within 30 minutes · No obligation · Free"}
          </p>
        </form>
      </div>
    </section>
  );
}
