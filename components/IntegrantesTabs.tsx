"use client";

import { useState } from "react";
import { INTEGRANTES, type Integrante } from "@/data/integrantes";

type TabId = "todos" | "pesquisadores" | "em-formacao" | "internacional";

const TABS: { id: TabId; label: string; count: number }[] = [
  { id: "todos", label: "Todos", count: INTEGRANTES.length },
  {
    id: "pesquisadores",
    label: "Doutores(as) e Mestres",
    count: INTEGRANTES.filter((i) => i.categoria === "pesquisadores").length,
  },
  {
    id: "em-formacao",
    label: "Pós-graduação e Graduação",
    count: INTEGRANTES.filter((i) => i.categoria === "em-formacao").length,
  },
  {
    id: "internacional",
    label: "Rede Internacional",
    count: INTEGRANTES.filter((i) => i.rede === "internacional").length,
  },
];

function filterIntegrantes(tab: TabId): Integrante[] {
  if (tab === "todos") return INTEGRANTES;
  if (tab === "internacional") {
    return INTEGRANTES.filter((i) => i.rede === "internacional");
  }
  return INTEGRANTES.filter((i) => i.categoria === tab);
}

export function IntegrantesTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("todos");
  const list = filterIntegrantes(activeTab);

  return (
    <>
      <div className="filter-tabs" role="tablist" aria-label="Filtrar integrantes">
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
                <span className="member-role">
                  {person.papel ? `${person.papel} · ` : ""}
                  {person.titulacao}
                </span>
                <h3>{person.nome}</h3>
                <span className="member-inst">{person.instituicao}</span>
              </div>
            </div>

            <p className="member-bio">{person.bio}</p>

            <div className="member-actions">
              {person.email && (
                <a className="member-link" href={`mailto:${person.email}`}>
                  <span>✉</span> {person.email}
                </a>
              )}
              {person.lattes && (
                <a
                  className="member-link member-lattes"
                  href={person.lattes}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Currículo Lattes <span>↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
