
"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import styles from "./cpQualityOfWork.module.scss";

const videos = [
  {
    id: "vaishno-devi",
    src: "/images/video/vaishno-devi-darbar.mp4",
    category: "PROJECT SHOWCASE",
    title: "Mata Vaishno Devi Darbar",
    location: "KATRA, JAMMU & KASHMIR",
    description: "Craftsmanship showcased at a landmark destination.",
  },
  {
    id: "special-installation",
    src: "/images/video/impossible-made-possible.mp4",
    category: "SPECIALIZED INSTALLATION",
    title: "Impossible. Achieved.",
    location: "CUSTOM STRUCTURAL METALWORK",
    description: "A challenging installation, brought together with precision.",
  },
  {
    id: "laser-cutting",
    src: "/images/video/laser-cutting.mp4",
    category: "CNC LASER CUTTING",
    title: "Precision in Every Cut.",
    location: "DETAILED METAL FABRICATION",
    description: "Intricate patterns shaped with clean, accurate cuts.",
  },
];

export default function CpQualityOfWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === activeIndex) {
        const playback = video.play();
        if (playback) void playback.catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  const showPrevious = () => {
    setActiveIndex((current) =>
      (current - 1 + videos.length) % videos.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      (current + 1) % videos.length
    );
  };

  const handlePointerDown = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    suppressClick.current = false;

    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    if (!pointerStart.current) return;

    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;

    pointerStart.current = null;

    if (
      Math.abs(deltaX) < 45 ||
      Math.abs(deltaX) < Math.abs(deltaY) * 1.2
    ) {
      return;
    }

    suppressClick.current = true;

    if (deltaX < 0) {
      showNext();
    } else {
      showPrevious();
    }
  };

  const handlePointerCancel = () => {
    pointerStart.current = null;
  };

  const handleCardClick = (index: number) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }

    setActiveIndex(index);
  };

  return (
    <section
      className={`container-fluid ${styles.qualitySection}`}
      aria-labelledby="quality-title"
    >
      <div className={`container ${styles.qualityContainer}`}>
        <header className={styles.sectionHeader}>
          <div className={styles.sectionHeading}>
            <div className={styles.eyebrow}>
              <span />
              QUALITY IN EVERY DETAIL
            </div>

            <h2
              id="quality-title"
              className={styles.sectionTitle}
            >
              The Quality of Work <span>We Show.</span>
            </h2>
          </div>

          <p className={styles.sectionDescription}>
            A closer look at the craftsmanship, precision and
            challenging projects behind Majestic Metalworks.
          </p>
        </header>

        <div
          className={styles.carouselShell}
          role="region"
          aria-roledescription="carousel"
          aria-label="Quality of work videos"
        >
          <div
            className={styles.carouselStage}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onLostPointerCapture={handlePointerCancel}
          >
            {videos.map((video, index) => {
              const isActive = index === activeIndex;

              const isPrevious =
                index ===
                (activeIndex - 1 + videos.length) % videos.length;

              const positionClass = isActive
                ? styles.activeCard
                : isPrevious
                  ? styles.previousCard
                  : styles.nextCard;

              return (
                <button
                  key={video.id}
                  type="button"
                  className={`${styles.videoCard} ${positionClass}`}
                  onClick={() => handleCardClick(index)}
                  aria-label={`Show video: ${video.title}`}
                  aria-pressed={isActive}
                  tabIndex={isActive ? 0 : -1}
                >
                  <video
                    ref={(element) => {
                      videoRefs.current[index] = element;
                    }}
                    src={video.src}
                    muted
                    loop
                    playsInline
                    preload={isActive ? "auto" : "metadata"}
                    aria-hidden="true"
                  />

                  <span
                    className={styles.videoOverlay}
                    aria-hidden="true"
                  />

                  <span className={styles.videoTop}>
                    <span>{video.category}</span>
                    <span className={styles.videoNumber}>
                      0{index + 1} / 03
                    </span>
                  </span>

                  <span className={styles.videoContent}>
                    <span className={styles.videoLocation}>
                      {video.location}
                    </span>

                    <span className={styles.videoTitle}>
                      {video.title}
                    </span>

                    <span className={styles.videoDescription}>
                      {video.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className={styles.carouselControls}>
            <button
              type="button"
              className={styles.arrowButton}
              onClick={showPrevious}
              aria-label="Previous video"
            >
              ←
            </button>

            <div className={styles.carouselProgress}>
              {videos.map((video, index) => (
                <span
                  key={video.id}
                  className={
                    index === activeIndex
                      ? styles.progressActive
                      : ""
                  }
                />
              ))}
            </div>

            <button
              type="button"
              className={styles.arrowButton}
              onClick={showNext}
              aria-label="Next video"
            >
              →
            </button>
          </div>

          <p className={styles.swipeHint}>
            SWIPE TO EXPLORE
          </p>
        </div>
      </div>
    </section>
  );
}
