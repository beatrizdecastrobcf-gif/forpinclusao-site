"use client";

import { useState } from "react";
import {
  PESQUISA_INTEGRANTES,
  type PesquisaIntegrante,
  type PesquisaPais,
} from "@/data/pesquisa";

type TabId = "Todos" | PesquisaPais;

const TABS: { id: TabId; label: string; count: number }[] = [
  { id: "Todos", label: "Todos", count: PESQUISA_INTEGRANTES.length },
  {
    id: "Brasil",
    label: "Brasil",
    count: PESQUISA_INTEGRANTES.filter((p) => p.pais === "Brasil").length,
  },
  {
    id: "Cuba",
    label: "Cuba",
    count: PESQUISA_INTEGRANTES.filter((p) => p.pais === "Cuba").length,
  },
  {
    id: "Cabo Verde",
    label: "Cabo Verde",
    count: PESQUISA_INTEGRANTES.filter((p) => p.pais === "Cabo Verde").length,
  },
  {
    id: "Argentina",
    label: "Argentina",
    count: PESQUISA_INTEGRANTES.filter((p) => p.pais === "Argentina").length,
  },
];

function filterByPais(tab: TabId): PesquisaIntegrante[] {
  if (tab === "Todos") return PESQUISA_INTEGRANTES;
  return PESQUISA_INTEGRANTES.filter((p) => p.pais === tab);
}

export function PesquisaTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("Todos");
  const list = filterByPais(activeTab);

  return (
    <>
      <div
        className="filter-tabs"
        role="tablist"
        aria-label="Filtrar integrantes da pesquisa por país"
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

      <div className="members-grid" role="tabpanel">
        {list.map((person) => (
          <article key={person.id} className="member-card">
            <div className="member-top">
              <span className="member-avatar" aria-hidden="true">
                {person.iniciais}
              </span>
              <div>
                {person.papel && (
                  <span className="member-role">
                    {person.papel} · {person.pais}
                  </span>
                )}
                <h3>{person.nome}</h3>
                <span className="member-inst">{person.instituicao}</span>
              </div>
            </div>

            <div className="member-actions">
              <a
                className="member-link member-lattes"
                href={person.perfilUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {person.perfilTipo} <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
