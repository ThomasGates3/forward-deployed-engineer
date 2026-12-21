import { navItems } from "@/content/site";

/* Neon minimalism: one subject, one accent, one light.
   The light is the cyan orb in the photo. The neon line sits on the glass floor under him and the
   floor reflects him. Nothing else glows. */
export function Hero() {
  return (
    <section className="hero" aria-label="Introduction" data-testid="hero">
      <nav className="hero-nav" aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.label} href={item.href}>{item.label}</a>
        ))}
      </nav>

      <div className="hero-stage">
        <h1 className="hero-title">Thomas Gates III</h1>
        <img
          className="hero-subject"
          src="/hero/subject.webp"
          alt="Thomas Gates III sitting on a rooftop with his laptop open, a cyan orb glowing beside him"
          width={1200}
          height={680}
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-line" aria-hidden />
      </div>

      <div className="hero-floor">
        <img className="hero-reflection" src="/hero/subject.webp" alt="" width={1200} height={680} aria-hidden decoding="async" />
        <div className="hero-copy">
          <p className="hero-role">Forward Deployed Engineer</p>
          <p className="hero-lede">
            I build AI systems that collapse hours of busywork into seconds. Some of these are
            production apps; others are live demos you can try below.
          </p>
          <a href="#gallery" className="hero-cta" data-testid="hero-cta">View projects <span aria-hidden>→</span></a>
        </div>
      </div>
    </section>
  );
}
