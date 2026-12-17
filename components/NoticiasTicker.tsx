"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NOTICIAS } from "@/data/noticias";

const AUTO_ROTATE_MS = 2000;

export function NoticiasTicker() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || NOTICIAS.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % NOTICIAS.length);
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  if (NOTICIAS.length === 0) return null;

  const current = NOTICIAS[activeIndex] ?? NOTICIAS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + NOTICIAS.length) % NOTICIAS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % NOTICIAS.length);
  };

  return (
    <section
      className="home-news-ticker"
      id="noticias"
      aria-label="Notícias recentes"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="container">
        <div className="news-ticker-topbar">
          <div className="news-ticker-heading">
            <span className="eyebrow">
              <span className="eyebrow-dot"></span> Notícias recentes · Ordem
              cronológica
            </span>
          </div>

          <div className="news-ticker-controls">
            <div className="news-ticker-dots" role="tablist" aria-label="Selecionar notícia">
              {NOTICIAS.map((noticia, idx) => (
                <button
                  key={noticia.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Ver notícia ${idx + 1}: ${noticia.titulo}`}
                  className={`news-ticker-dot${idx === activeIndex ? " active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>

            <div className="news-ticker-arrows">
              <button
                type="button"
                className="news-ticker-arrow"
                aria-label="Notícia anterior"
                onClick={handlePrev}
              >
                ‹
              </button>
              <span className="news-ticker-counter">
                {activeIndex + 1}/{NOTICIAS.length}
              </span>
              <button
                type="button"
                className="news-ticker-arrow"
                aria-label="Próxima notícia"
                onClick={handleNext}
              >
                ›
              </button>
            </div>

            <Link className="news-ticker-all" href="/noticias">
              Ver todas ({NOTICIAS.length}) <span>↗</span>
            </Link>
          </div>
        </div>

        <article key={current.id} className="news-ticker-slide">
          <Link href={`/noticias#${current.id}`} className="news-ticker-thumb">
            <Image
              src={current.imagem}
              alt={current.imagemAlt}
              width={current.imagemWidth}
              height={current.imagemHeight}
              className="news-ticker-img"
            />
          </Link>

          <div className="news-ticker-body">
            <div className="news-ticker-meta">
              <span className="news-ticker-date">{current.data}</span>
              <span>·</span>
              <span>{current.local}</span>
              <span>·</span>
              <span>{current.categoria}</span>
            </div>
            <h3>
              <Link href={`/noticias#${current.id}`}>{current.titulo}</Link>
            </h3>
            <p>{current.resumo}</p>
          </div>

          <div className="news-ticker-action">
            <Link
              className="button button-light news-ticker-btn"
              href={`/noticias#${current.id}`}
            >
              Ler notícia <span>↗</span>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
