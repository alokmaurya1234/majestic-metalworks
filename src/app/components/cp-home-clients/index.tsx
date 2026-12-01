
"use client";

import { useEffect, useState } from "react";
import styles from "./cpHomeClients.module.scss";

interface ClientItem {
  id: string;
  name: string;
  monogram: string;
  category: string;
}

const clientItems: ClientItem[] = [
  {
    id: "itc",
    name: "ITC",
    monogram: "ITC",
    category: "CORPORATE ASSOCIATION",
  },
  {
    id: "reliance",
    name: "Reliance Group",
    monogram: "R",
    category: "CORPORATE ASSOCIATION",
  },
  {
    id: "nit-jalandhar",
    name: "NIT College Jalandhar",
    monogram: "NIT",
    category: "INSTITUTIONAL ASSOCIATION",
  },
  {
    id: "iti",
    name: "ITI Mardi",
    monogram: "ITI",
    category: "INSTITUTIONAL ASSOCIATION",
  },
  {
    id: "nivia-sports",
    name: "Nivia Sports",
    monogram: "N",
    category: "CORPORATE ASSOCIATION",
  },
];

const AUTO_SLIDE_INTERVAL = 3000;

const positionClasses: Record<number, string> = {
  [-2]: styles.farLeft,
  [-1]: styles.left,
  0: styles.active,
  1: styles.right,
  2: styles.farRight,
};

export default function CpHomeClients() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalClients = clientItems.length;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalClients);
    }, AUTO_SLIDE_INTERVAL);

    return () => window.clearInterval(interval);
  }, [totalClients]);

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % totalClients);
  };

  const showPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + totalClients) % totalClients
    );
  };

  const getRelativePosition = (index: number) => {
    let offset = index - activeIndex;

    if (offset > 2) offset -= totalClients;
    if (offset < -2) offset += totalClients;

    return offset;
  };

  return (
    <section
      id="home-clients"
      className={`container-fluid ${styles.clientsSection}`}
      aria-labelledby="clients-title"
    >
      <div className={`container ${styles.clientsContainer}`}>
        <header className={styles.clientsHeader}>
          <div className={styles.eyebrow}>
            <span />
            OUR CLIENTS
            <span />
          </div>

          <h2 id="clients-title" className={styles.sectionTitle}>
            Built on relationships.
            <span> Backed by trust.</span>
          </h2>

          <p className={styles.sectionDescription}>
            A selection of organisations featured in Majestic
            Metal Works&apos; existing client portfolio.
          </p>
        </header>

        <div
          className={styles.carouselStage}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client portfolio"
        >
          {clientItems.map((client, index) => {
            const offset = getRelativePosition(index);
            const isActive = offset === 0;

            return (
              <button
                key={client.id}
                type="button"
                className={`${styles.clientCard} ${positionClasses[offset]}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${client.name}`}
                aria-pressed={isActive}
                tabIndex={isActive ? 0 : -1}
              >
                <span className={styles.cardGraphic} aria-hidden="true">
                  <span className={styles.graphicGrid} />
                  <span className={styles.graphicRing} />
                  <span className={styles.graphicLine} />

                  <span className={styles.graphicMonogram}>
                    {client.monogram}
                  </span>

                  <span className={styles.graphicCaption}>
                    MAJESTIC METALWORKS
                  </span>
                </span>

                <span className={styles.cardOverlay} aria-hidden="true" />

                <span className={styles.cardContent}>
                  <span className={styles.cardLabel}>
                    {client.category}
                  </span>

                  <span className={styles.clientName}>
                    {client.name}
                  </span>

                  <span className={styles.cardBottomLine}>
                    <span>CLIENT PORTFOLIO</span>
                    <span>MM / 1990</span>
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
            aria-label="Previous client"
          >
            ←
          </button>

          <div className={styles.pagination} role="group" aria-label="Select a client">
            {clientItems.map((client, index) => (
              <button
                key={client.id}
                type="button"
                className={`${styles.paginationItem} ${
                  activeIndex === index ? styles.paginationActive : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${client.name}`}
                aria-pressed={activeIndex === index}
              />
            ))}
          </div>

          <button
            type="button"
            className={styles.arrowButton}
            onClick={showNext}
            aria-label="Next client"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
