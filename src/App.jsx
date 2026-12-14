import { useCallback, useState } from "react";
import { FloatingActions, Footer, Header, MobileMenu, ProgressBar, TopBar } from "./components/Chrome.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import { About, BeforeAfter, Stats, WhyUs } from "./components/Trust.jsx";
import { Areas, FAQ, Gallery, Testimonials } from "./components/Showcase.jsx";
import Contact from "./components/Contact.jsx";
import ClickSpark from "./bits/ClickSpark.jsx";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [preselectService, setPreselectService] = useState(null);

  // A "Request a quote" button on a service pre-fills the contact form, then scrolls to it.
  const quoteFor = useCallback((title) => {
    setPreselectService(title);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const clearPreselect = useCallback(() => setPreselectService(null), []);

  return (
    <ClickSpark sparkColor="#F4B331" sparkSize={12} sparkRadius={22} sparkCount={9} duration={450} style={{ height: "auto" }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ProgressBar />
      <TopBar />
      <Header onMenu={() => setMenuOpen((o) => !o)} menuOpen={menuOpen} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main id="main">
        <Hero />
        <Services onQuote={quoteFor} />
        <WhyUs />
        <Stats />
        <About />
        <BeforeAfter />
        <Gallery />
        <Testimonials />
        <Areas />
        <FAQ />
        <Contact preselectService={preselectService} onPreselectDone={clearPreselect} />
      </main>

      <Footer />
      <FloatingActions />
    </ClickSpark>
  );
}
