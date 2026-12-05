import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightUpIcon, HamburgerMenuIcon } from "@solar-icons/react/linear";
import { content, locales, type Locale } from "@/content/portfolio";
import { ContactForm } from "@/components/contact-form";
import { PortraitGallery } from "@/components/portrait-gallery";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  return { title: content[locale as Locale].title, description: content[locale as Locale].intro } as Metadata;
}

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!locales.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const t = content[locale];
  const navTargets = ["intro", "education", "projects", "contact"] as const;
  return <main>
    <header className="site-header">
      <Link className="wordmark" href={`/${locale}`} aria-label="Aruzhan Zhenissova, home">AZ<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{t.nav.map((label, i) => <a key={label} href={`#${navTargets[i]}`}>{label}</a>)}</nav>
      <nav className="language-switch" aria-label={t.language}>
        {locales.map((item) => <Link key={item} href={`/${item}`} lang={item} aria-current={locale === item ? "page" : undefined} data-testid={`lang-${item}`}>{item.toUpperCase()}</Link>)}
      </nav>
      <details className="mobile-nav"><summary aria-label={t.menu} data-testid="menu"><HamburgerMenuIcon size={22} /></summary><nav aria-label={t.menu}>{t.nav.map((label, i) => <a key={label} href={`#${navTargets[i]}`}>{label}</a>)}</nav></details>
    </header>

    <section id="intro" data-section="intro" className="hero section-wrap">
      <div className="hero-copy"><p className="eyebrow"><span className="status-dot" />{t.eyebrow}</p><h1>{t.headline}</h1><p className="lead">{t.intro}</p><div className="hero-links"><a className="button button-dark" href="#projects">{t.nav[2]} <ArrowRightUpIcon size={17} /></a><a className="text-link" href="#contact">{t.nav[3]} <span aria-hidden="true">↘</span></a></div></div>
      <PortraitGallery label={t.portraitGallery} portraits={[
        { src: "/portraits/portrait-3.jpg", alt: t.portraitAlt3, shape: "portrait-main" },
        { src: "/portraits/portrait-2.jpg", alt: t.portraitAlt2, shape: "portrait-side portrait-side-one" },
        { src: "/portraits/portrait-1.jpg", alt: t.portraitAlt1, shape: "portrait-side portrait-side-two" },
      ]} />
      <a className="scroll-note" href="#education">↓ &nbsp;{t.scroll}</a>
    </section>

    <section id="education" data-section="education" className="section-wrap section-grid">
      <div className="section-index">01 / {t.education}</div><div className="section-content"><h2>{t.education}</h2><p className="section-lead">{t.educationLead}</p><div className="education-card"><div><strong>{t.university}</strong><p>{t.degree}</p></div><span className="card-mark">KBTU</span></div></div>
    </section>

    <section id="subjects" data-section="subjects" className="section-wrap section-grid subjects-section">
      <div className="section-index">02 / {t.courses}</div><div className="section-content"><h2>{t.courses}</h2><ul className="course-list">{t.courseList.map((course, i) => <li key={course}><span>0{i + 1}</span>{course}</li>)}</ul></div>
    </section>

    <section id="activities" data-section="activities" className="section-wrap section-grid activity-section">
      <div className="section-index">03 / {t.activity}</div><div className="section-content"><h2>{t.activity}</h2><p className="section-lead">{t.activityLead}</p><div className="interest-tags">{t.interests.map((item) => <span key={item}>{item}</span>)}</div><div className="activity-points"><p>↗ &nbsp;{t.volunteer}</p><p>↗ &nbsp;{t.mentors}</p></div></div>
    </section>

    <section id="projects" data-section="projects" className="work-section">
      <div className="section-wrap work-inner"><div className="section-index">04 / {t.work}</div><div className="section-content"><h2>{t.work}</h2><p className="section-lead">{t.workLead}</p><article className="experience-card"><div className="experience-head"><div><span className="eyebrow">{t.experience}</span><h3>{t.role}</h3><p>{t.company}</p></div><span className="experience-symbol">M.</span></div><ul>{t.workItems.map((item) => <li key={item}>{item}</li>)}</ul></article><div className="project-grid">{t.projects.map((project, i) => <article className="project-card" key={project.name}><span className="project-number">0{i + 1}</span><div><p className="eyebrow">{project.kind}</p><h3>{project.name}</h3><p>{project.text}</p><a className="project-link" href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel={project.href.startsWith("http") ? "noreferrer" : undefined} aria-label={`${project.name} — ${t.github}`}>{t.github} <ArrowRightUpIcon size={16} /></a></div></article>)}</div></div></div>
    </section>

    <section id="plans" data-section="plans" className="section-wrap plan-section"><div className="section-index">05 / {t.future}</div><div><h2>{t.future}</h2><p className="section-lead">{t.futureText}</p></div><span className="plan-star" aria-hidden="true">✳</span></section>

    <section id="contact" data-section="contact" className="contact-section"><div className="section-wrap contact-inner"><div className="section-index">06 / CONTACT</div><div className="contact-copy"><h2>{t.contact}</h2><p>{t.contactText}</p><div className="social-links"><a href="https://github.com/suhpaek" target="_blank" rel="noreferrer">{t.github} <ArrowRightUpIcon size={15} /></a><a href="https://www.linkedin.com/in/aruzhan-zhenisova" target="_blank" rel="noreferrer">{t.linkedin} <ArrowRightUpIcon size={15} /></a></div></div><ContactForm labels={{ name: t.nameLabel, email: t.emailLabel, message: t.messageLabel, send: t.send, sending: t.sending, sent: t.sent, unavailable: t.unavailable, failed: t.failed }} /></div></section>

    <footer id="privacy" data-section="privacy" className="site-footer"><div className="section-wrap footer-inner"><div><span className="wordmark">AZ<span>.</span></span><p>{t.footer}</p></div><p className="privacy-copy">{t.privacy}</p><a href="#intro" className="back-top">↑ <span className="sr-only">Back to top</span></a></div></footer>
  </main>;
}
