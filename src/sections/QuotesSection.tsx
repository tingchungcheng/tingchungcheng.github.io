import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealText } from "../components/RevealText";
import { useTypingQuote } from "../hooks/useTypingQuote";
import { getLenis } from "../hooks/useSmoothScroll";
import { trackButtonClick } from "../lib/analytics";
import { education, experience } from "../data/aboutTimeline";
import { openWorkProject } from "../lib/workProjectNav";
import portrait from "../../tingcc_1.webp";
import unmMark from "../assets/unm-logo-mark.webp";

// Faint University of Nottingham marks scattered behind the Education chapter.
const UNM_MARKS = ["a", "b", "c", "d"] as const;

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { key: "intro", label: "Intro" },
  { key: "education", label: "Education" },
  { key: "experience", label: "Experience" },
] as const;

// Pinned scrolling only where every chapter fits on one screen.
// Narrow tablets need more height than laptops; anything smaller stacks the chapters.
const PIN_QUERY = [
  "(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 660px)",
  "(prefers-reduced-motion: no-preference) and (min-width: 721px) and (min-height: 760px)",
].join(", ");

export function QuotesSection() {
  const quote = useTypingQuote();
  const storyRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useLayoutEffect(() => {
    const story = storyRef.current;
    const pin = pinRef.current;
    if (!story || !pin) return;

    const mm = gsap.matchMedia();
    mm.add(PIN_QUERY, () => {
      setPinned(true);
      const st = ScrollTrigger.create({
        trigger: story,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          pin.style.setProperty("--about-progress", self.progress.toFixed(4));
          const index = Math.min(
            CHAPTERS.length - 1,
            Math.floor(self.progress * CHAPTERS.length),
          );
          setActive((prev) => (prev === index ? prev : index));
        },
      });
      triggerRef.current = st;

      return () => {
        triggerRef.current = null;
        pin.style.removeProperty("--about-progress");
        setPinned(false);
        setActive(0);
      };
    });

    return () => mm.revert();
  }, []);

  const goToChapter = (index: number) => {
    trackButtonClick(`about_chapter_${CHAPTERS[index].key}`);
    const st = triggerRef.current;
    if (!st) return;
    // Land in the middle of the chapter's scroll band.
    const progress = (index + 0.5) / CHAPTERS.length;
    const y = st.start + progress * (st.end - st.start);
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(y, { duration: 1.1 });
      return;
    }
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const openCaseStudy = (projectId: string) => {
    trackButtonClick("about_experience_case_study", { project_id: projectId });
    openWorkProject(projectId);
  };

  const chapterClass = (index: number) =>
    `about-chapter about-chapter--${CHAPTERS[index].key}${
      !pinned || active === index ? " is-active" : ""
    }`;

  return (
    <section
      id="quotes"
      className={`section about-section${pinned ? " about-section--pinned" : ""}`}
    >
      <div ref={storyRef} className="about-story">
        <div ref={pinRef} className="about-story-pin">
          <div className="section-inner about-inner">
            <div className="editorial-section-head">
              <span>
                02 / About
                {pinned && (
                  <span className="about-head-chapter">
                    {" "}
                    · {CHAPTERS[active].label}
                  </span>
                )}
              </span>
              <span>Malaysia · building in public</span>
            </div>

            <div className="about-chapters">
              {/* 01 — Intro */}
              <div
                className={chapterClass(0)}
                inert={pinned && active !== 0}
              >
                <div className="about-grid">
                  <RevealText as="div" delay={80}>
                    <h2>
                      This is me,{" "}
                      <a
                        className="about-handle-link"
                        href="https://www.linkedin.com/in/ting-chung-cheng-775a10225/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        @tingcccc
                      </a>
                      .
                    </h2>
                    <h3>A Malaysian who read and write huge chunk of code.</h3>
                    <h3>(Well mostly by Agents these days.)</h3>
                  </RevealText>
                  <RevealText as="div" className="about-copy" delay={180}>
                    <figure className="about-portrait-frame">
                      <img src={portrait} alt="Ting Chung Cheng" />
                    </figure>
                    <p>
                      I work across mobile apps, web apps, cloud services and
                      playful experiments — backed by my Computer Science with
                      Artificial Intelligence BSc degree.
                    </p>
                  </RevealText>
                </div>
              </div>

              {/* 02 — Education */}
              <div
                className={chapterClass(1)}
                inert={pinned && active !== 1}
              >
                <div className="about-edu-marks" aria-hidden="true">
                  {UNM_MARKS.map((key) => (
                    <img
                      key={key}
                      className={`about-edu-mark about-edu-mark--${key}`}
                      src={unmMark}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
                <div className="about-grid about-grid--chapter">
                  <div className="about-chapter-intro">
                    <span className="about-chapter-index">02 — Education</span>
                    <h2>Where it all started.</h2>
                    <p className="about-chapter-lede">
                      Three years of CS and AI in Semenyih, ending with a
                      dissertation that taught a camera to read sign language.
                    </p>
                  </div>
                  <article className="about-card">
                    <div className="about-card-meta">
                      <span>{education.period}</span>
                      <span>{education.location}</span>
                    </div>
                    <h4>{education.degree}</h4>
                    <p className="about-card-org">{education.school}</p>
                    <p className="about-card-badge">{education.result}</p>
                    <ul>
                      {education.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </article>
                </div>
              </div>

              {/* 03 — Experience */}
              <div
                className={chapterClass(2)}
                inert={pinned && active !== 2}
              >
                <div className="about-grid about-grid--chapter">
                  <div className="about-chapter-intro">
                    <span className="about-chapter-index">
                      03 — Experience
                    </span>
                    <h2>Where I ship.</h2>
                    <p className="about-chapter-lede">
                      From a WordPress internship to leading a production
                      React Native app used across Southeast Asia.
                    </p>
                  </div>
                  <ol className="about-timeline">
                    {experience.map((job) => (
                      <li
                        key={job.company}
                        className={`about-timeline-item${job.current ? " is-current" : ""}${job.projectId ? " is-linked" : ""}`}
                      >
                        <div className="about-card-meta">
                          <span>{job.period}</span>
                          {job.current && <span>Now</span>}
                        </div>
                        <h4>{job.role}</h4>
                        <p className="about-card-org">{job.company}</p>
                        <ul>
                          {job.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <div className="about-stack">
                          {job.stack.map((tool) => (
                            <span key={tool}>{tool}</span>
                          ))}
                          {job.projectLabel && (
                            <span className="about-case-hint" aria-hidden="true">
                              View {job.projectLabel} →
                            </span>
                          )}
                        </div>
                        {job.projectId && (
                          <button
                            type="button"
                            className="about-timeline-open"
                            aria-label={`Open the ${job.projectLabel} case study in Work`}
                            onClick={() => openCaseStudy(job.projectId!)}
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {pinned && (
              <nav className="about-rail" aria-label="About chapters">
                <div className="about-rail-track" aria-hidden="true">
                  <span className="about-rail-fill" />
                </div>
                <ol>
                  {CHAPTERS.map((chapter, index) => (
                    <li key={chapter.key}>
                      <button
                        type="button"
                        className={active === index ? "is-active" : undefined}
                        aria-current={active === index ? "step" : undefined}
                        onClick={() => goToChapter(index)}
                      >
                        <span>0{index + 1}</span> {chapter.label}
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
        </div>
      </div>

      <div className="section-inner about-inner">
        <RevealText as="div" className="field-note" delay={280}>
          <div className="field-note-label">
            <span>Field note</span>
            <span>Typing through / quotes.json</span>
          </div>
          <blockquote aria-live="polite">
            &ldquo;<span className="quote-typing-text">{quote}</span>
            <span className="typing-cursor" aria-hidden="true">
              |
            </span>
            &rdquo;
          </blockquote>
        </RevealText>
      </div>
      <div className="about-marquee" aria-hidden="true">
        <div className="about-marquee-track">
          <span>DESIGN / BUILD / LEARN / REPEAT /</span>
          <span>DESIGN / BUILD / LEARN / REPEAT /</span>
          <span>DESIGN / BUILD / LEARN / REPEAT /</span>
        </div>
      </div>
    </section>
  );
}
