import { site, domains } from "@/data/content";
import ResumeButtons from "./ResumeButtons";

const Hero = () => (
  <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-28">
    <div>
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted">
        <span className={domains.uiux.text}>UI/UX Design</span> + <span className={domains.qa.text}>Software Testing</span>
      </p>
      <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">{site.name}</h1>
      <p className="mt-3 font-display text-xl text-ink sm:text-2xl">{site.role}</p>
      <p className="mt-5 max-w-xl text-base leading-7 text-muted">{site.intro}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className="button-lift inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper">View projects</a>
        <a href="#contact" className="button-lift inline-flex rounded-full border border-ink px-5 py-3 text-sm font-semibold">Get in touch</a>
      </div>
      <div className="mt-6"><ResumeButtons /></div>
    </div>
    <div className="portrait-stage relative mx-auto">
      <div className="portrait-aura" aria-hidden="true" />
      <div className="portrait-orbit portrait-orbit-outer" aria-hidden="true" />
      <div className="portrait-orbit portrait-orbit-inner" aria-hidden="true" />
      <div className="portrait-frame">
        <img
          src="/Prabu_photo.jpeg"
          alt="Naveen Prabu P"
          className="portrait-image"
        />
        <div className="portrait-vignette" aria-hidden="true" />
        <div className="portrait-overline">
          <span className="portrait-live-dot" />
          NAVEEN PRABU / PORTFOLIO
        </div>
        <div className="portrait-caption">
          <span>DESIGN WITH INTENT</span>
          <span className="portrait-caption-mark">NP.</span>
        </div>
      </div>
      <div className="portrait-chip">
        <span className="portrait-chip-mark">✳</span>
        <span>UI/UX <i>+</i> QA</span>
      </div>
      <div className="portrait-index" aria-hidden="true">
        <span>01</span>
        <span />
        <span>02</span>
      </div>
    </div>
  </section>
);

export default Hero;
