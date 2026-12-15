import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Observatório | FORPINCLUSAO",
  description:
    "Observatório do Grupo de Pesquisa FORPInclusão (PPGE-UECE).",
};

export default function ObservatorioPage() {
  return (
    <section className="members-page section-pad">
      <div className="container">
        <div className="members-page-header">
          <div>
            <Link className="back-link" href="/">
              ← Voltar para a página inicial
            </Link>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> FORPInclusão · PPGE-UECE
            </p>
            <h1>
              Observatório<em>.</em>
            </h1>
          </div>
          <p className="members-page-lede">
            Espaço destinado ao Observatório do grupo FORPInclusão, em
            organização para futuras publicações e registros.
          </p>
        </div>

        <div className="acervo-empty">
          <h3>Conteúdo em preparação</h3>
          <p>
            Esta aba ficará disponível com os conteúdos do Observatório em
            breve.
          </p>
        </div>
      </div>
    </section>
  );
}
