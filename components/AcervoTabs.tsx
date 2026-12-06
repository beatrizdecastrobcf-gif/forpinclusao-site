"use client";

import { useState } from "react";
import {
  ACERVO_PUBLICACOES,
  type AcervoCategoria,
  type Publicacao,
} from "@/data/acervo";

type TabId = "todos" | AcervoCategoria;

const TABS: { id: TabId; label: string; count: number }[] = [
  { id: "todos", label: "Todos", count: ACERVO_PUBLICACOES.length },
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
  if (tab === "todos") return ACERVO_PUBLICACOES;
  return ACERVO_PUBLICACOES.filter((p) => p.categoria === tab);
}

export function AcervoTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("todos");
  const list = filterPublicacoes(activeTab);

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

      {list.length > 0 ? (
        <div className="acervo-list" role="tabpanel">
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
      ) : (
        <div className="acervo-empty" role="tabpanel">
          <h3>Seção em organização</h3>
          <p>
            Os registros desta categoria serão adicionados em breve ao acervo do
            FORPINCLUSAO.
          </p>
        </div>
      )}
    </>
  );
}
