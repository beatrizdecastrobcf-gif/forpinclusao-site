import type { Metadata } from "next";
import Link from "next/link";
import { IntegrantesTabs } from "@/components/IntegrantesTabs";
import { GRUPO_INFO, INTEGRANTES } from "@/data/integrantes";

export const metadata: Metadata = {
  title: "Quem somos | FORPINCLUSAO",
  description:
    "Grupo de Pesquisa Formação de Professores e Inclusão na Perspectiva da Psicologia Histórico-Cultural (FORPInclusão), vinculado ao PPGE-UECE.",
};

export default function QuemSomosPage() {
  return (
    <section className="members-page section-pad">
      <div className="container">
        <div className="members-page-header">
          <div>
            <Link className="back-link" href="/">
              ← Voltar para a página inicial
            </Link>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Grupo de Pesquisa ·{" "}
              {GRUPO_INFO.sigla}
            </p>
            <h1>
              Quem <em>somos.</em>
            </h1>
          </div>
          <p className="members-page-lede">
            {GRUPO_INFO.nome} · {INTEGRANTES.length} integrantes em rede entre
            Brasil, Argentina, Cabo Verde e Cuba.
          </p>
        </div>

        <div className="pesquisa-overview-grid">
          <article className="pesquisa-desc-card">
            <span className="pill">Descrição do grupo</span>
            <h2>{GRUPO_INFO.nome}</h2>
            <p>{GRUPO_INFO.descricao}</p>
          </article>

          <aside className="research-network-box">
            <span className="pill pill-accent">Ficha do grupo</span>
            <h3>Identificação institucional</h3>
            <ul className="network-list">
              <li>
                <strong>Líder</strong>
                <span>{GRUPO_INFO.lider}</span>
              </li>
              <li>
                <strong>Formação</strong>
                <span>Ano de {GRUPO_INFO.anoFormacao}</span>
              </li>
              <li>
                <strong>Vinculação</strong>
                <span>{GRUPO_INFO.vinculo}</span>
              </li>
              <li>
                <strong>Contato</strong>
                <span>
                  <a href={`mailto:${GRUPO_INFO.email}`}>{GRUPO_INFO.email}</a>
                </span>
              </li>
            </ul>
          </aside>
        </div>

        <div className="pesquisa-team-heading">
          <div>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Pesquisadores/as do{" "}
              {GRUPO_INFO.sigla}
            </p>
            <h2>
              Integrantes do <em>grupo.</em>
            </h2>
          </div>
          <p className="pesquisa-team-note">
            Conheça também a equipe exclusiva da pesquisa internacional em{" "}
            <Link href="/pesquisa">Pesquisa ↗</Link>
          </p>
        </div>

        <IntegrantesTabs />
      </div>
    </section>
  );
}
