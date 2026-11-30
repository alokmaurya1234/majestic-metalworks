
"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./cpAboutJourney.module.scss";

const milestones = [
  {
    number: "01",
    label: "LOCAL ROOTS",
    period: "1990 · THE BEGINNING",
    title: "A Small Beginning. A Lasting Vision.",
    graphTitle: "A small workshop in Jalandhar.",
    graphDescription:
      "One man's vision, built through hard work, honesty and local trust.",
    paragraphs: [
      "Every great story has a beginning. For Majestic Metalworks, it began in 1990 with Daya Ram, son of Maharaja Din, and a small shop in Jalandhar. With hard work, honesty, and a passion for craftsmanship, he slowly built relationships with local customers and earned their trust.",
    ],
  },
  {
    number: "02",
    label: "EXPANDING REACH",
    period: "GROWING THROUGH TRUST",
    title: "From Local Relationships to New Opportunities.",
    graphTitle: "Growing beyond local boundaries.",
    graphDescription:
      "New cities, corporate projects and government defence assignments opened new doors.",
    paragraphs: [
      "As the years passed, those relationships opened new doors. The business grew from serving local needs to working across cities, taking on corporate projects, government defence work, and eventually international assignments.",
    ],
  },
  {
    number: "03",
    label: "FAMILY LEGACY",
    period: "THE NEXT GENERATION",
    title: "One Dream. A Family Legacy.",
    graphTitle: "A legacy carried forward.",
    graphDescription:
      "The next generation joined with the same dedication and a shared vision.",
    paragraphs: [
      "What started as one man's dream gradually became a family legacy.",
      "His three sons, Rahul, Sunny, and Baljinder, joined him with the same dedication and a shared vision for the future.",
    ],
  },
  {
    number: "04",
    label: "TODAY",
    period: "THE JOURNEY CONTINUES",
    title: "A Growing Name. The Same Values.",
    graphTitle: "A wider reach. The same values.",
    graphDescription:
      "Associated with projects for Indian Railways, ITC, Reliance Malls and many others.",
    paragraphs: [
      "Today, Majestic Metalworks is proud to be associated with projects for Indian Railways, ITC, Reliance Malls, and many others. From a small workshop to a growing name in the industry, the journey continues with the same values that started it all: trust, hard work, and quality craftsmanship.",
    ],
  },
];

const graphPoints = [
  { label: "LOCAL", x: 22, y: 225 },
  { label: "CITIES", x: 165, y: 168 },
  { label: "FAMILY", x: 310, y: 108 },
  { label: "GLOBAL", x: 478, y: 25 },
];

const graphPath =
  "M 22 225 C 85 210 103 168 165 168 S 250 128 310 108 S 410 55 478 25";

export default function CpAboutJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const graphPathRef = useRef<SVGPathElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    const path = graphPathRef.current;

    if (!section || !list || !path) return;

    const cards = Array.from(
      list.querySelectorAll<HTMLElement>("[data-journey-step]")
    );

    const nodes = section.querySelectorAll<SVGGElement>(
      "[data-graph-node]"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pathLength = path.getTotalLength();

    if (reducedMotion) {
      path.style.strokeDasharray = "none";
      path.style.strokeDashoffset = "0";
    } else {
      path.style.strokeDasharray = String(pathLength);
      path.style.strokeDashoffset = String(pathLength);
    }

    let frame = 0;

    const updateJourney = () => {
      frame = 0;

      const listRect = list.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const totalDistance =
        listRect.height + viewportHeight * 0.56;

      const progress = Math.min(
        1,
        Math.max(
          0,
          (viewportHeight * 0.78 - listRect.top) /
            Math.max(totalDistance, 1)
        )
      );

      if (!reducedMotion) {
        path.style.strokeDashoffset = String(
          pathLength * (1 - progress)
        );
      }

      const viewportCenter = viewportHeight / 2;

      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distance = Math.abs(center - viewportCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex((current) =>
        current === closestIndex ? current : closestIndex
      );

      nodes.forEach((node, index) => {
        node.classList.toggle(
          styles.nodeReached,
          index <= closestIndex
        );

        node.classList.toggle(
          styles.nodeActive,
          index === closestIndex
        );
      });
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateJourney);
    };

    updateJourney();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  const activeMilestone = milestones[activeIndex];

  return (
    <section
      ref={sectionRef}
      className={`${styles.journeySection} container-fluid`}
      aria-labelledby="about-journey-title"
    >
      <div className={`container ${styles.journeyContainer}`}>
        <header className={styles.sectionHeader}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            THE JOURNEY OF MAJESTIC METALWORKS
          </div>

          <h2
            id="about-journey-title"
            className={styles.sectionTitle}
          >
            A Legacy Forged in <span>Metal.</span>
          </h2>

          <p className={styles.sectionDescription}>
            From a small workshop in Jalandhar to opportunities
            across borders, every chapter has been built on trust,
            dedication and craftsmanship.
          </p>
        </header>

        <div className={styles.journeyLayout}>
          <ol
            ref={listRef}
            className={styles.milestoneList}
          >
            {milestones.map((item, index) => (
              <li
                key={item.number}
                data-journey-step
                className={`${styles.milestone} ${
                  activeIndex === index
                    ? styles.activeMilestone
                    : ""
                }`}
              >
                <article className={styles.storyCard}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardNumber}>
                      {item.number}
                    </span>

                    <span className={styles.cardLabel}>
                      {item.label}
                    </span>
                  </div>

                  <div className={styles.cardBody}>
                    <p className={styles.storyPeriod}>
                      <span />
                      {item.period}
                    </p>

                    <h3 className={styles.storyTitle}>
                      {item.title}
                    </h3>

                    <div className={styles.storyContent}>
                      {item.paragraphs.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className={styles.cardBottom}>
                    <span>MAJESTIC METALWORKS</span>
                    <span className={styles.cardLine} />
                  </div>
                </article>
              </li>
            ))}
          </ol>

          <div className={styles.graphColumn}>
            <div className={styles.graphPanel}>
              <div className={styles.graphHeader}>
                <span className={styles.graphEyebrow}>
                  THE GROWTH JOURNEY
                </span>

                <span className={styles.graphRange}>
                  1990 — TODAY
                </span>
              </div>

              <div
                key={activeIndex}
                className={styles.graphStory}
                aria-live="polite"
              >
                <span className={styles.graphStage}>
                  CHAPTER {activeMilestone.number} / 04
                </span>

                <h3 className={styles.graphTitle}>
                  {activeMilestone.graphTitle}
                </h3>

                <p className={styles.graphDescription}>
                  {activeMilestone.graphDescription}
                </p>
              </div>

              <div className={styles.graphCanvas}>
                <svg
                  className={styles.graphSvg}
                  viewBox="0 0 500 250"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Illustrative growth journey from local beginnings to international assignments"
                >
                  <defs>
                    <linearGradient
                      id="journeyGraphGradient"
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#F36B24" />
                      <stop offset="100%" stopColor="#FFBA79" />
                    </linearGradient>
                  </defs>

                  <g className={styles.graphGrid}>
                    {[45, 95, 145, 195, 245].map((y) => (
                      <line
                        key={y}
                        x1="10"
                        y1={y}
                        x2="490"
                        y2={y}
                      />
                    ))}

                    {[25, 140, 255, 370, 485].map((x) => (
                      <line
                        key={x}
                        x1={x}
                        y1="10"
                        x2={x}
                        y2="245"
                      />
                    ))}
                  </g>

                  <path
                    className={styles.graphTrack}
                    d={graphPath}
                  />

                  <path
                    ref={graphPathRef}
                    className={styles.graphPath}
                    d={graphPath}
                  />

                  {graphPoints.map((point, index) => (
                    <g
                      key={point.label}
                      data-graph-node
                      className={
                        index === activeIndex
                          ? styles.nodeActive
                          : index < activeIndex
                            ? styles.nodeReached
                            : ""
                      }
                    >
                      <circle
                        className={styles.graphNode}
                        cx={point.x}
                        cy={point.y}
                        r="7"
                      />

                      <text
                        className={styles.graphNodeLabel}
                        x={point.x}
                        y={point.y + (index === 3 ? 22 : index === 0 ? 17 : -15)}
                        textAnchor={
                          index === 0
                            ? "start"
                            : index === graphPoints.length - 1
                              ? "end"
                              : "middle"
                        }
                      >
                        {point.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className={styles.graphFooter}>
                <div className={styles.graphLegend}>
                  <span />
                  ILLUSTRATIVE GROWTH JOURNEY
                </div>

                <span className={styles.graphStart}>
                  JALANDHAR
                </span>
              </div>

              <span
                className={styles.graphWatermark}
                aria-hidden="true"
              >
                1990
              </span>
            </div>
          </div>
        </div>

        <div className={styles.journeyFooter}>
          <span className={styles.footerLine} />

          <p>
            BUILT ON TRUST. CARRIED FORWARD BY CRAFTSMANSHIP.
          </p>

          <span className={styles.footerLine} />
        </div>

        <p className={styles.graphNote}>
          The growth curve is illustrative and does not represent
          measured business data.
        </p>
      </div>
    </section>
  );
}
