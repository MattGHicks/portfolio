'use client';

import Link from 'next/link';
import Image from 'next/image';
import '@/styles/case-study.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ScrollAnimations from '@/components/ScrollAnimations';

export default function SystemRevize() {

  return (
    <>
      <Navigation isHomepage={false} />
      <ScrollAnimations />

      <main id="main" className="cs-page" style={{ "--cs-hero-bg": "url(/images/heroes/revize.jpg)" } as React.CSSProperties}>
        {/* Hero */}
        <section className="cs-hero">
          <div className="cs-hero-container">
            <Link href="/#work" className="cs-back">
              <svg viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 4.5H13M13 4.5L9.5 1M13 4.5L9.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to work
            </Link>

            <p className="cs-label">Revize · Dec 2022 – now</p>
            <h1 className="cs-title">Revize at scale:<br />218 government sites</h1>
            <p className="cs-subtitle">Nearly four years of fully remote work: 218 approved website designs for cities, counties, libraries and special districts across 44 states, five Horizon Interactive awards as designer of record, all built on Revize&apos;s Figma design system.</p>

            <div className="cs-tags">
              <span className="cs-tag">Variables</span>
              <span className="cs-tag">Tokens</span>
              <span className="cs-tag">Modes</span>
              <span className="cs-tag">Component Library</span>
              <span className="cs-tag">Figma</span>
              <span className="cs-tag">Design Systems</span>
            </div>
          </div>
        </section>

        {/* Content: Overview */}
        <section className="cs-content">
          <div className="cs-content-container">
            <div className="cs-section animate-on-scroll">
              <p className="cs-section-label">Overview</p>
              <h2 className="cs-section-title">218 approved designs in 44 states</h2>
              <p className="cs-paragraph">Since December 2022 I have taken government websites from client kickoff to approved design and developer handoff at Revize Software Systems: 218 approved designs across 44 states, from small villages and library districts to counties and mid-sized cities. Five of them won Horizon Interactive awards with me as designer of record (three Gold, one Best in Category, one Silver).</p>
              <p className="cs-paragraph">Every one of them is built on Revize&apos;s Figma design system, which I contribute to and retheme for each client. The goal was never just consistency; it was speed without sacrifice.</p>
              <p className="cs-paragraph">Every component is built with Figma variables, design tokens, and modes. For each client I retheme the brand slots, move the type to the concept, and bind every fill, gap and radius to a variable, so a color change carries through every board and developers get specs they can trust. On Haw River, North Carolina, a full green-to-blue retheme carried through 632 variable bindings.</p>
            </div>

            <div className="cs-section animate-on-scroll">
              <p className="cs-section-label">Architecture</p>
              <h2 className="cs-section-title">Variables, tokens, and modes</h2>
              <p className="cs-paragraph">The system is built on three layers: primitive tokens (raw color values), semantic tokens (what colors mean), and component tokens (how components use them). This separation means a single brand color change cascades through the entire system automatically.</p>
              <div className="cs-chips">
                <span className="cs-chip">Primitive tokens</span>
                <span className="cs-chip">Semantic tokens</span>
                <span className="cs-chip">Component tokens</span>
                <span className="cs-chip">Light / Dark modes</span>
                <span className="cs-chip">Responsive variants</span>
                <span className="cs-chip">Auto-layout</span>
              </div>
            </div>
          </div>
        </section>

        {/* Design Showcase */}
        <section className="cs-showcase">
          <div className="cs-showcase-container">
            <p className="cs-showcase-label animate-on-scroll">Design System / Component Library / Figma</p>
            <div className="cs-screens cs-screens--1 animate-on-scroll">
              <figure className="cs-screen">
                <div className="cs-screen-img">
                  <Image src="/images/cs/revize/system-overview.jpg" alt="Revize Design System overview — component library, variables panel, and token structure" width={1440} height={7571} sizes="(max-width: 768px) 100vw, 928px" />
                </div>
                <figcaption className="cs-screen-caption">System Overview</figcaption>
              </figure>
            </div>
            <div className="cs-screens cs-screens--2 animate-on-scroll" style={{ marginTop: '24px' }}>
              <figure className="cs-screen">
                <div className="cs-screen-img">
                  <Image src="/images/cs/revize/components.jpg" alt="Component library — buttons, cards, navigation, forms, and layout components" width={1440} height={1150} sizes="(max-width: 768px) 100vw, 928px" />
                </div>
                <figcaption className="cs-screen-caption">Component Library</figcaption>
              </figure>
              <figure className="cs-screen">
                <div className="cs-screen-img">
                  <Image src="/images/cs/revize/variables.jpg" alt="Variable structure — primitive, semantic, and component token layers" width={1441} height={1877} sizes="(max-width: 768px) 100vw, 928px" />
                </div>
                <figcaption className="cs-screen-caption">Token Architecture</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Content: Components */}
        <section className="cs-content">
          <div className="cs-content-container">
            <div className="cs-section animate-on-scroll">
              <p className="cs-section-label">Components</p>
              <h2 className="cs-section-title">Everything a government site needs</h2>
              <p className="cs-paragraph">The library includes every component a government website could need: navigation systems, hero sections, content blocks, card grids, calendars, forms, footers, and accessibility widgets. Each component is built with real constraints in mind — ADA compliance, mobile responsiveness, and CMS integration requirements.</p>
              <div className="cs-tools">
                <div className="cs-tool">
                  <p className="cs-tool-name">Navigation</p>
                  <p className="cs-tool-desc">Mega menus, mobile drawers, breadcrumbs, and skip links — all with keyboard navigation built in.</p>
                </div>
                <div className="cs-tool">
                  <p className="cs-tool-name">Content Blocks</p>
                  <p className="cs-tool-desc">Hero sections, text blocks, image galleries, accordions, and tabbed interfaces.</p>
                </div>
                <div className="cs-tool">
                  <p className="cs-tool-name">Cards &amp; Grids</p>
                  <p className="cs-tool-desc">News cards, event cards, department cards, and staff directories with flexible grid layouts.</p>
                </div>
                <div className="cs-tool">
                  <p className="cs-tool-name">Forms &amp; Inputs</p>
                  <p className="cs-tool-desc">Contact forms, search bars, filters, and input fields with validation states.</p>
                </div>
              </div>
            </div>

            <div className="cs-section animate-on-scroll">
              <p className="cs-section-label">Impact</p>
              <h2 className="cs-section-title">The numbers that matter</h2>
              <div className="cs-decisions">
                <div className="cs-decision">
                  <span className="cs-decision-name">Approved designs</span>
                  <span className="cs-decision-value">218 government website designs approved across 44 states since December 2022.</span>
                </div>
                <div className="cs-decision">
                  <span className="cs-decision-name">Awards</span>
                  <span className="cs-decision-value">Five Horizon Interactive awards as designer of record, 2024–2025: Gold for Golden, CO, Waukesha, WI and Gardner, KS; Best in Category for St. George, UT; Silver for Iosco-Arenac District Library, MI.</span>
                </div>
                <div className="cs-decision">
                  <span className="cs-decision-name">Accessibility</span>
                  <span className="cs-decision-value">Every design is checked against WCAG 2.1 with a 399-item checklist before handoff. Rankin County, MS was approved on the first concept with zero contrast failures across 58 text and background pairs.</span>
                </div>
                <div className="cs-decision">
                  <span className="cs-decision-name">Handoff</span>
                  <span className="cs-decision-value">Developers get pixel-perfect specs with real token values, not approximations. Less back-and-forth, faster builds.</span>
                </div>
              </div>
            </div>

            <div className="cs-section animate-on-scroll">
              <p className="cs-section-label">Outcome</p>
              <h2 className="cs-section-title">A foundation that scales</h2>
              <p className="cs-paragraph">A shared design system is what lets a small design team ship this much work at this quality. When every component is built right once, you stop fixing the same problems on every project and start solving new ones.</p>

              <div className="cs-figma-wrapper">
                <a href="https://www.figma.com/design/EAwoUKZDIZBUMX6C4F5quY/Design-System-V4?node-id=2002-5958&t=jeZoBB23Q8RsFIr7-1" target="_blank" rel="noopener" className="cs-figma-btn">
                  <svg width="20" height="30" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
                    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
                    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
                    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
                    <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
                  </svg>
                  View Design System in Figma
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Next */}
        <section className="cs-next animate-on-scroll">
          <div className="cs-next-container">
            <p className="cs-next-label">Next System</p>
            <Link href="/system/ai-workflow" className="cs-next-link">
              <span className="cs-next-title">AI-Augmented Design Workflow</span>
              <span className="cs-next-arrow">&#8599;</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
