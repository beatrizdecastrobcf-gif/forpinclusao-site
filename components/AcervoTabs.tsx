"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ACERVO_PUBLICACOES,
  type AcervoCategoria,
  type Publicacao,
} from "@/data/acervo";
import { PODCAST_EPISODES, PODCAST_INFO } from "@/data/podcast";

type TabId = "todos" | AcervoCategoria | "podcasts";

const TABS: { id: TabId; label: string; count: number }[] = [
  {
    id: "todos",
    label: "Todos",
    count: ACERVO_PUBLICACOES.length + PODCAST_EPISODES.length,
  },
  {
    id: "artigos",
    label: "Artigos em periódicos",
    count: ACERVO_PUBLICACOES.filter((p) => p.categoria === "artigos").length,
  },
  {
    id: "livros",
    label: "Livros publicados",
    count: ACERVO_PUBLICACOES.filter((p) => p.categoria === "livros").length,
  },
  {
    id: "podcasts",
    label: "Podcasts",
    count: PODCAST_EPISODES.length,
  },
  {
    id: "teses",
    label: "Teses & dissertações",
    count: ACERVO_PUBLICACOES.filter((p) => p.categoria === "teses").length,
  },
  {
    id: "textos",
    label: "Textos da pesquisa",
    count: ACERVO_PUBLICACOES.filter((p) => p.categoria === "textos").length,
  },
];

function filterPublicacoes(tab: TabId): Publicacao[] {
  if (tab === "podcasts") return [];
  if (tab === "todos") return ACERVO_PUBLICACOES;
  return ACERVO_PUBLICACOES.filter((p) => p.categoria === tab);
}

export function AcervoTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("todos");
  const list = filterPublicacoes(activeTab);
  const showPodcasts = activeTab === "todos" || activeTab === "podcasts";

  return (
    <>
      <div
        className="filter-tabs"
        role="tablist"
        aria-label="Filtrar produções por tipo de texto acadêmico"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-tab${isActive ? " active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.label}</span>
              <b>{tab.count}</b>
            </button>
          );
        })}
      </div>

      <div role="tabpanel">
        {list.length > 0 && (
          <div className="acervo-list">
            {list.map((item, index) => (
              <article key={item.id} className="acervo-item">
                <div className="acervo-item-main">
                  <div className="acervo-item-meta">
                    <span className="pill">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="acervo-type">{item.tipoLabel}</span>
                  </div>
                  <h3>{item.titulo}</h3>
                  <p className="acervo-authors">{item.autores}</p>
                  <p className="acervo-ref">{item.referencia}</p>
                </div>
                <div className="acervo-item-action">
                  <a
                    className="button button-green"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.linkLabel} <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {showPodcasts && (
          <div
            className={
              list.length > 0 ? "acervo-podcasts-block" : "podcast-list"
            }
          >
            {list.length > 0 && (
              <div className="acervo-subhead">
                <h2>
                  Podcast <em>{PODCAST_INFO.nome}</em> ({PODCAST_INFO.sigla})
                </h2>
                <p>
                  Canal no YouTube: <strong>{PODCAST_INFO.youtubeNome}</strong>
                </p>
              </div>
            )}

            <div className="podcast-list">
              {PODCAST_EPISODES.map((ep) => (
                <article key={ep.id} className="podcast-detail-card">
                  <div className="podcast-detail-media">
                    {ep.image && (
                      <Image
                        src={ep.image}
                        alt={ep.descricaoImagem}
                        width={ep.imageWidth ?? 819}
                        height={ep.imageHeight ?? 1024}
                        className="podcast-cover-img"
                      />
                    )}
                  </div>

                  <div className="podcast-detail-content">
                    <div className="podcast-badges">
                      <span className="pill">{ep.numero}</span>
                      {ep.lancamento && (
                        <span className="pill">Lançamento: {ep.lancamento}</span>
                      )}
                      {ep.acessibilidade.map((item) => (
                        <span key={item} className="pill pill-accent">
                          {item}
                        </span>
                      ))}
                    </div>

                    <h2>{ep.titulo}</h2>
                    <p className="podcast-synopsis">{ep.sinopse}</p>

                    <dl className="podcast-people">
                      <div>
                        <dt>Mediação</dt>
                        <dd>{ep.mediacao}</dd>
                      </div>
                      <div>
                        <dt>Participação</dt>
                        <dd>{ep.participantes.join(" · ")}</dd>
                      </div>
                      <div>
                        <dt>Acessibilidade</dt>
                        <dd>{ep.recursosAcessibilidade.join(" · ")}</dd>
                      </div>
                    </dl>

                    <details className="podcast-alt-box">
                      <summary>Descrição da imagem (audiodescrição)</summary>
                      <p>{ep.descricaoImagem}</p>
                    </details>

                    {ep.youtubeUrl && (
                      <div className="podcast-actions">
                        <a
                          className="button button-green"
                          href={ep.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Assistir episódio no YouTube <span>↗</span>
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {list.length === 0 && !showPodcasts && (
          <div className="acervo-empty">
            <h3>Seção em organização</h3>
            <p>
              Os registros desta categoria serão adicionados em breve ao acervo
              do FORPInclusão.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
