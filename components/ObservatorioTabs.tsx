"use client";

import { useState } from "react";
import {
  OBSERVATORIO_DOCUMENTOS,
  OBSERVATORIO_PASTAS,
  type ObservatorioEixo,
} from "@/data/observatorio";

type AbaObservatorio = "todos" | ObservatorioEixo;

const EIXO_LABELS: Record<ObservatorioEixo, string> = {
  "educacao-especial": "Educação Especial",
  "formacao-nacional": "Formação Docente (Brasil)",
  "formacao-internacional": "Formação Docente (Internacional)",
};

export default function ObservatorioTabs() {
  const [abaAtiva, setAbaAtiva] = useState<AbaObservatorio>("todos");

  const educacaoEspecialDocs = OBSERVATORIO_DOCUMENTOS.filter(
    (doc) => doc.eixo === "educacao-especial"
  );
  const formacaoNacionalDocs = OBSERVATORIO_DOCUMENTOS.filter(
    (doc) => doc.eixo === "formacao-nacional"
  );
  const formacaoInternacionalDocs = OBSERVATORIO_DOCUMENTOS.filter(
    (doc) => doc.eixo === "formacao-internacional"
  );

  const abas: { id: AbaObservatorio; label: string; count: number }[] = [
    { id: "todos", label: "Todos", count: OBSERVATORIO_DOCUMENTOS.length },
    {
      id: "educacao-especial",
      label: "Educação Especial",
      count: educacaoEspecialDocs.length,
    },
    {
      id: "formacao-nacional",
      label: "Formação Docente (Brasil)",
      count: formacaoNacionalDocs.length,
    },
    {
      id: "formacao-internacional",
      label: "Formação Docente (Internacional)",
      count: formacaoInternacionalDocs.length,
    },
  ];

  const documentosFiltrados =
    abaAtiva === "todos"
      ? OBSERVATORIO_DOCUMENTOS
      : OBSERVATORIO_DOCUMENTOS.filter((doc) => doc.eixo === abaAtiva);

  const pastasVisiveis =
    abaAtiva === "todos"
      ? OBSERVATORIO_PASTAS
      : OBSERVATORIO_PASTAS.filter((pasta) => pasta.eixo === abaAtiva);

  return (
    <>
      <div className="podcast-channel-bar">
        <strong>Acervo no Google Drive: </strong>
        {pastasVisiveis.map((pasta, idx) => (
          <span key={pasta.eixo}>
            {idx > 0 ? " · " : ""}
            <a href={pasta.url} target="_blank" rel="noopener noreferrer">
              {pasta.titulo} ({pasta.sigla}) ↗
            </a>
          </span>
        ))}
      </div>

      <div
        className="filter-tabs"
        role="tablist"
        aria-label="Filtrar documentos do Observatório"
      >
        {abas.map((aba) => (
          <button
            key={aba.id}
            type="button"
            role="tab"
            aria-selected={abaAtiva === aba.id}
            className={`filter-tab${abaAtiva === aba.id ? " active" : ""}`}
            onClick={() => setAbaAtiva(aba.id)}
          >
            <span>{aba.label}</span>
            <b>{aba.count}</b>
          </button>
        ))}
      </div>

      <div className="acervo-list">
        {documentosFiltrados.map((doc) => (
          <article key={doc.id} className="acervo-item">
            <div className="acervo-item-main">
              <div className="acervo-item-meta">
                <span className="acervo-type">{doc.tipo}</span>
                <span>{EIXO_LABELS[doc.eixo]}</span>
                <span>{doc.ambito}</span>
                {doc.ano ? <span>{doc.ano}</span> : null}
              </div>
              <h3>{doc.titulo}</h3>
              <p className="acervo-authors">{doc.descricao}</p>
              <p className="acervo-ref">Arquivo original: {doc.arquivoNome}</p>
            </div>
            <div className="acervo-item-action">
              <a
                className="button button-green"
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Acessar <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
