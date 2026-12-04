"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import portrait from "../public/mukbal.jpg";
import bauchiPreview from "../public/project-bauchi-innovation-network.png";
import friendlyMealsPreview from "../public/project-friendly-meals.png";
import Icon from "./icon";

function ProjectLinkCard({
  number,
  category,
  title,
  image,
  description,
  tags,
  href,
}) {
  return (
    <article className="work-card">
      <div className="work-heading">
        <span className="work-number">{number}</span>
        <div>
          <p className="eyebrow">{category}</p>
          <h2>{title}</h2>
        </div>
      </div>
      <a
        className="project-open frame"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${title} website (opens in a new tab)`}
      >
        <Image
          className="project-screenshot"
          src={image}
          alt={`${title} homepage`}
          width={1440}
          height={900}
          sizes="(max-width: 850px) 100vw, 45vw"
        />
        <span className="project-hover">
          <Icon name="diagonal" size={22} />
          VISIT LIVE SITE
        </span>
      </a>
      <div className="work-bottom">
        <div className="tech-chips">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <a
          className="text-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          LIVE SITE
          <Icon name="diagonal" size={16} />
        </a>
      </div>
      <p className="project-description">{description}</p>
    </article>
  );
}

function Preview() {
  return (
    <div className="project-art" aria-hidden="true">
      <div className="mini-site-nav">
        <strong>MB.</strong>
        <span>ABOUT &nbsp; PROJECTS &nbsp; CONTACT</span>
      </div>
      <div className="mini-site-body">
        <div>
          <small>A LITTLE BIT OF ME.</small>
          <strong>
            MUKBAL
            <br />
            <em>ONLINE</em>
          </strong>
        </div>
        <div className="mini-site-portrait">
          <Image src={portrait} alt="" sizes="225px" />
        </div>
        <div className="mini-site-role">
          WEB
          <br />
          <span>WITH FEELING</span>
        </div>
      </div>
      <div className="mini-site-bottom">
        <span>IDEAS INTO EXPERIENCES</span>
        <span>01 / 04</span>
      </div>
    </div>
  );
}
export default function ProjectCards() {
  const dialog = useRef(null);
  return (
    <>
      <div className="work-grid">
        <ProjectLinkCard
          number="01"
          category="ECOSYSTEM / COMMUNITY PLATFORM"
          title="BAUCHI INNOVATION NETWORK"
          image={bauchiPreview}
          description="A directory and ecosystem map connecting startups, innovation hubs, talent, and support organisations across Bauchi State."
          tags={["ECOSYSTEM", "DIRECTORY", "BAUCHI STATE"]}
          href="https://bauchiinnovationnetwork.startupbauchi.com/"
        />
        <ProjectLinkCard
          number="02"
          category="AI / FOOD TECH"
          title="FRIENDLY MEALS"
          image={friendlyMealsPreview}
          description="An AI-powered meal companion for generating recipes, planning meals, scanning recipes, and getting help with cooking."
          tags={["AI RECIPES", "MEAL PLANNING", "FOOD TECH"]}
          href="https://friendly-meals-web.vercel.app/"
        />
        <article className="work-card">
          <div className="work-heading">
            <span className="work-number">03</span>
            <div>
              <p className="eyebrow">FRONT-END / CREATIVE DEVELOPMENT</p>
              <h2>
                PERSONAL <span>PORTFOLIO</span>
              </h2>
            </div>
          </div>
          <button
            className="project-open frame"
            type="button"
            onClick={() => dialog.current.showModal()}
            aria-label="View personal portfolio details"
          >
            <Preview />
            <span className="project-hover">
              <Icon name="diagonal" size={22} />
              EXPLORE PROJECT
            </span>
          </button>
          <div className="work-bottom">
            <div className="tech-chips">
              <span>NEXT.JS</span>
              <span>REACT</span>
              <span>TAILWIND CSS</span>
            </div>
            <button
              type="button"
              className="text-link"
              onClick={() => dialog.current.showModal()}
            >
              VIEW DETAILS
              <Icon name="diagonal" size={16} />
            </button>
          </div>
        </article>
        <article className="next-project frame">
          <span className="project-orbit" aria-hidden="true">
            <i />
          </span>
          <p className="eyebrow">THE NEXT CHAPTER</p>
          <h2>
            YOUR IDEA.
            <br />
            <span>OUR NEXT BUILD.</span>
          </h2>
          <p>
            A new website, a fresh perspective, or an idea waiting to happen.
            Let&apos;s make it real.
          </p>
          <Link href="/contact" className="button primary-button">
            START A CONVERSATION
            <Icon name="diagonal" size={16} />
          </Link>
        </article>
      </div>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
      >
        <button
          className="dialog-close"
          type="button"
          onClick={() => dialog.current.close()}
          aria-label="Close project details"
        >
          <Icon name="close" size={22} />
        </button>
        <p className="eyebrow">PROJECT 03 / PERSONAL WEBSITE</p>
        <h2 id="project-dialog-title">
          PERSONAL <span>PORTFOLIO</span>
        </h2>
        <Preview />
        <p>
          A responsive Next.js portfolio designed to bring my work and
          personality together, with expressive motion, a considered visual
          system, searchable skills, and a contact form that opens an email
          draft.
        </p>
        <div className="tech-chips">
          <span>NEXT.JS</span>
          <span>REACT</span>
          <span>TAILWIND CSS</span>
          <span>CANVAS</span>
        </div>
        <Link
          href="/"
          className="button primary-button"
          onClick={() => dialog.current.close()}
        >
          EXPLORE LIVE SITE
          <Icon name="diagonal" size={17} />
        </Link>
      </dialog>
    </>
  );
}
