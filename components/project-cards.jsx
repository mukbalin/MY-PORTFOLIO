"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import portrait from "../public/mukbal.jpg";
import bauchiPreview from "../public/project-bauchi-innovation-network.png";
import friendlyMealsPreview from "../public/project-friendly-meals.png";
import motionGuardPreview from "../public/project-motionguard-ai.svg";
import healthPulsePreview from "../public/project-healthpulse-ai.svg";
import Icon from "./icon";

function ProjectCard({
  number,
  category,
  title,
  image,
  imageAlt,
  description,
  tags,
  href,
  actionLabel = "LIVE SITE",
  privateLabel,
}) {
  const projectImage = (
    <Image
      className="project-screenshot"
      src={image}
      alt={imageAlt || `${title} project preview`}
      width={1440}
      height={900}
      sizes="(max-width: 850px) 100vw, 45vw"
    />
  );

  return (
    <article className="work-card">
      <div className="work-heading">
        <span className="work-number">{number}</span>
        <div>
          <p className="eyebrow">{category}</p>
          <h2>{title}</h2>
        </div>
      </div>
      {href ? (
        <a
          className="project-open frame"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${actionLabel}: ${title} (opens in a new tab)`}
        >
          {projectImage}
          <span className="project-hover">
            <Icon name="diagonal" size={22} />
            {actionLabel}
          </span>
        </a>
      ) : (
        <div className="project-open project-open-static frame">
          {projectImage}
        </div>
      )}
      <div className="work-bottom">
        <div className="tech-chips">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        {href ? (
          <a
            className="text-link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {actionLabel}
            <Icon name="diagonal" size={16} />
          </a>
        ) : (
          <span className="project-card-status">{privateLabel}</span>
        )}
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
        <ProjectCard
          number="01"
          category="ECOSYSTEM / COMMUNITY PLATFORM"
          title="BAUCHI INNOVATION NETWORK"
          image={bauchiPreview}
          imageAlt="Bauchi Innovation Network homepage screenshot"
          description="A directory and ecosystem map connecting startups, innovation hubs, talent, and support organisations across Bauchi State."
          tags={["ECOSYSTEM", "DIRECTORY", "BAUCHI STATE"]}
          href="https://bauchiinnovationnetwork.startupbauchi.com/"
        />
        <ProjectCard
          number="02"
          category="AI / FOOD TECH"
          title="FRIENDLY MEALS"
          image={friendlyMealsPreview}
          imageAlt="Friendly Meals homepage screenshot"
          description="An AI-powered meal companion for generating recipes, planning meals, scanning recipes, and getting help with cooking."
          tags={["AI RECIPES", "MEAL PLANNING", "FOOD TECH"]}
          href="https://friendly-meals-web.vercel.app/"
        />
        <ProjectCard
          number="03"
          category="COMPUTER VISION / PROTOTYPE"
          title="MOTIONGUARD AI"
          image={motionGuardPreview}
          imageAlt="Illustrative MotionGuard AI movement-tracking artwork"
          description="A webcam-based pose-tracking prototype for posture and activity classification, with an experimental possible-fall alert."
          tags={["PYTHON", "MEDIAPIPE", "OPENCV"]}
          privateLabel="PRIVATE REPOSITORY"
        />
        <ProjectCard
          number="04"
          category="HEALTH DATA / EXPLORATORY DASHBOARD"
          title="HEALTHPULSE AI"
          image={healthPulsePreview}
          imageAlt="Illustrative HealthPulse AI dashboard artwork"
          description="An interactive dashboard exploring synthetic healthcare capacity, workforce pressure, and scenarios. Its results are illustrative, not clinical advice."
          tags={["STREAMLIT", "SYNTHETIC DATA", "DATA VISUALIZATION"]}
          href="https://github.com/mukbalin/healthpulse-ai"
          actionLabel="VIEW SOURCE"
        />
        <article className="work-card">
          <div className="work-heading">
            <span className="work-number">05</span>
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
        <p className="eyebrow">PROJECT 05 / PERSONAL WEBSITE</p>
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
