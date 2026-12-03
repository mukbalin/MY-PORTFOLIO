import Image from "next/image";
import Link from "next/link";
import portrait from "../public/mukbal.jpg";
import Icon from "../components/icon";
export default function Home() {
  return (
    <main id="main" className="landing">
      <section className="creative-hero page-shell" aria-labelledby="hero-name">
        <div className="hero-meta">
          <span>
            <i className="status-dot" /> INDEPENDENT DEVELOPER
          </span>
          <span>BAUCHI, NIGERIA · AVAILABLE WORLDWIDE</span>
        </div>
        <div className="hero-content">
          <div className="hero-copy">
            <p className="hero-greeting">A LITTLE CODE. A LOT OF CHARACTER.</p>
            <h1 id="hero-name">
              <span>MUKHTAR</span>
              <span className="hero-name-accent">
                BELLO<span>.</span>
              </span>
            </h1>
            <p className="hero-roleline">
              WEB DEVELOPER <span>×</span> CREATIVE THINKER
            </p>
            <p className="hero-intro">
              I turn good ideas into thoughtful, interactive experiences for the
              web — made to feel as good as they look.
            </p>
            <div className="hero-actions">
              <Link className="button primary-button" href="/projects">
                EXPLORE MY WORK <Icon name="diagonal" size={17} />
              </Link>
              <Link className="hero-secondary-link" href="/about">
                A LITTLE ABOUT ME <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-color-shape" aria-hidden="true" />
            <div className="hero-portrait">
              <Image
                src={portrait}
                alt="Mukhtar Bello, web developer"
                sizes="(max-width: 700px) 80vw, 42vw"
                priority
              />
            </div>
            <div
              className="hero-sticker"
              aria-label="Thoughtfully made on the web"
            >
              <span>THOUGHTFULLY MADE</span>
              <strong>✳</strong>
              <span>ON THE WEB</span>
            </div>
            <p className="hero-image-caption">MUKBAL — THAT&apos;S ME.</p>
          </div>
        </div>
        <div className="hero-bottomline">
          <span>SCROLL A LITTLE. THERE&apos;S MORE.</span>
          <span className="hero-scroll-mark" aria-hidden="true">
            ↓
          </span>
          <span>01 — 04</span>
        </div>
      </section>
      <div className="creative-marquee" aria-hidden="true">
        <div>
          <span>DESIGN WITH INTENTION</span>
          <i>✳</i>
          <span>CODE WITH FEELING</span>
          <i>✳</i>
          <span>MAKE THE INTERNET HUMAN</span>
          <i>✳</i>
          <span>DESIGN WITH INTENTION</span>
          <i>✳</i>
          <span>CODE WITH FEELING</span>
          <i>✳</i>
          <span>MAKE THE INTERNET HUMAN</span>
          <i>✳</i>
        </div>
      </div>
      <section
        className="home-intro page-shell"
        aria-labelledby="home-intro-title"
      >
        <p className="eyebrow">01 / THE WAY I SEE IT</p>
        <h2 id="home-intro-title">
          GOOD DESIGN MAKES
          <br />
          ROOM FOR <span>GOOD CODE.</span>
        </h2>
        <p>
          I care about the whole experience — the first impression, the tiny
          details, and how everything moves when you get curious.
        </p>
      </section>
      <section
        className="home-work page-shell"
        aria-labelledby="home-work-title"
      >
        <div className="home-section-heading">
          <div>
            <p className="eyebrow">02 / SOMETHING I MADE</p>
            <h2 id="home-work-title">
              SELECTED <span>WORK</span>
            </h2>
          </div>
          <Link className="text-link" href="/projects">
            ALL PROJECT DETAILS <Icon name="diagonal" size={15} />
          </Link>
        </div>
        <Link href="/projects" className="home-project-card">
          <div className="home-project-art" aria-hidden="true">
            <span className="project-art-index">01</span>
            <span className="project-art-monogram">
              M<span>B</span>.
            </span>
            <span className="project-art-spark">✳</span>
            <span className="project-art-caption">
              A DIGITAL HOME, MADE PERSONAL.
            </span>
          </div>
          <div className="home-project-copy">
            <p className="eyebrow">PERSONAL WEBSITE · 2026</p>
            <h3>
              THE MUKBAL
              <br />
              PORTFOLIO
            </h3>
            <p>
              A small corner of the internet for big ideas, useful work, and the
              details in between.
            </p>
            <span className="project-card-link">
              TAKE A LOOK <Icon name="diagonal" size={16} />
            </span>
          </div>
        </Link>
      </section>
      <section className="home-cta page-shell">
        <p className="eyebrow">03 / HAVE A GOOD ONE?</p>
        <h2>
          LET&apos;S MAKE
          <br />
          <span>IT REAL.</span>
        </h2>
        <Link className="button primary-button" href="/contact">
          TELL ME ABOUT IT <Icon name="diagonal" size={17} />
        </Link>
        <span className="home-cta-spark" aria-hidden="true">
          ✳
        </span>
      </section>
    </main>
  );
}
