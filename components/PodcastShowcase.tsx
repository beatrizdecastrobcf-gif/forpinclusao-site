"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  PODCAST_EPISODES,
  PODCAST_INFO,
  PODCAST_RESERVED_TABS,
} from "@/data/podcast";

export function PodcastShowcase() {
  const [selectedId, setSelectedId] = useState(PODCAST_EPISODES[0].id);
  const current = PODCAST_EPISODES.find((ep) => ep.id === selectedId);
  const reserved = PODCAST_RESERVED_TABS.find((tab) => tab.id === selectedId);
  const episodeTabs = [
    ...PODCAST_EPISODES.map(({ id, numero }) => ({ id, numero })),
    ...PODCAST_RESERVED_TABS.map(({ id, numero }) => ({ id, numero })),
  ];

  return (
    <section className="podcast-section section-pad" id="podcast">
      <div className="container">
        <div className="section-heading podcast-heading">
          <div>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> {PODCAST_INFO.sigla} ·{" "}
              {PODCAST_INFO.vinculo}
            </p>
            <h2>
              Podcast: POD_Di - <em>Diálogos Inclusivos</em>
            </h2>
          </div>

          <div className="podcast-tabs" role="tablist" aria-label="Episódios do podcast">
            {episodeTabs.map((tab) => {
              const isActive = tab.id === selectedId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab${isActive ? " active" : ""}`}
                  onClick={() => setSelectedId(tab.id)}
                >
                  <span>{tab.numero}</span>
                </button>
              );
            })}
          </div>
        </div>

        {reserved ? (
          <div className="acervo-empty" role="tabpanel">
            <div className="podcast-badges">
              <span className="pill">{reserved.numero}</span>
            </div>
            <h3>{reserved.titulo}</h3>
            <p>{reserved.mensagem}</p>
          </div>
        ) : current ? (
          <div className="podcast-card" role="tabpanel">
          <div className="podcast-visual">
            {current.image ? (
              <Image
                src={current.image}
                alt={current.descricaoImagem}
                width={current.imageWidth ?? 819}
                height={current.imageHeight ?? 1024}
                className="podcast-cover-img"
              />
            ) : (
              <div className="podcast-cover-card">
                <div className="podcast-cover-top">
                  <span>{PODCAST_INFO.sigla}</span>
                  <span>{current.numero}</span>
                </div>
                <div className="podcast-cover-badge" aria-hidden="true">
                  ♫
                </div>
                <div>
                  <p className="podcast-cover-kicker">
                    {PODCAST_INFO.nome} · YouTube
                  </p>
                  <h4>{current.titulo}</h4>
                </div>
                <div className="podcast-cover-meta">
                  <span>Mediação: {current.mediacao}</span>
                  <span>{PODCAST_INFO.instagramHandle}</span>
                </div>
              </div>
            )}
          </div>

          <div className="podcast-body">
            <div className="podcast-badges">
              <span className="pill">{current.numero}</span>
              {current.lancamento && (
                <span className="pill">Lançamento: {current.lancamento}</span>
              )}
              {current.acessibilidade.map((item) => (
                <span key={item} className="pill pill-accent">
                  {item}
                </span>
              ))}
            </div>

            <h3>{current.titulo}</h3>
            <p className="podcast-synopsis">{current.sinopse}</p>

            <dl className="podcast-people">
              <div>
                <dt>Mediação</dt>
                <dd>{current.mediacao}</dd>
              </div>
              <div>
                <dt>Participação</dt>
                <dd>{current.participantes.join(" · ")}</dd>
              </div>
            </dl>

            <div className="podcast-actions">
              {current.youtubeUrl ? (
                <a
                  className="button button-green"
                  href={current.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Assistir no YouTube <span>↗</span>
                </a>
              ) : (
                <Link className="button button-green" href="/podcast">
                  Ver detalhes e acessibilidade <span>↗</span>
                </Link>
              )}
              <Link className="arrow-link" href="/acervo">
                Ver podcasts no Acervo <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
        ) : null}
      </div>
    </section>
  );
}
