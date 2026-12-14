import { useEffect, useRef, useState } from "react";
import { HOURS, SITE } from "./data.js";

// Reveal an element once when it scrolls into view.
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

// Count from 0 to target once `active` becomes true. Respects reduced motion.
export function useCountUp(target, active, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return value;
}

// Scroll progress from 0 to 100 for the top progress bar.
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? (el.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

// Id of the section currently in the middle of the viewport.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // ids is a constant array defined at module level
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return active;
}

// Current Edmonton time, refreshed every 30 seconds.
function edmontonNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE.timezone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    day: dayMap[get("weekday")] ?? 1,
    hour: Number(get("hour")) % 24,
    minute: Number(get("minute")),
  };
}

// Live open/closed status for the Edmonton office.
export function useOfficeStatus() {
  const [status, setStatus] = useState(() => computeStatus(edmontonNow()));
  useEffect(() => {
    const id = setInterval(() => setStatus(computeStatus(edmontonNow())), 30000);
    return () => clearInterval(id);
  }, []);
  return status;
}

function computeStatus({ day, hour, minute }) {
  const now = hour + minute / 60;
  const isSat = day === 6;
  const isSun = day === 0;
  const hours = isSat ? HOURS.saturday : HOURS.weekday;
  const openToday = !isSun && now >= hours.open && now < hours.close;

  if (openToday) {
    return { open: true, label: `Open now · closes ${hours.close}:00` };
  }
  if (isSun) return { open: false, label: "Closed Sunday · emergency 24/7" };
  if (!isSat && now < HOURS.weekday.open) return { open: false, label: `Opens today ${HOURS.weekday.open}:00` };
  if (isSat && now < HOURS.saturday.open) return { open: false, label: `Opens today ${HOURS.saturday.open}:00` };
  return { open: false, label: "Closed · emergency 24/7" };
}
