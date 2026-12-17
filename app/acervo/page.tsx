import type { Metadata } from "next";
import Link from "next/link";
import { AcervoTabs } from "@/components/AcervoTabs";
import { ACERVO_PUBLICACOES } from "@/data/acervo";
import { PODCAST_EPISODES } from "@/data/podcast";

export const metadata: Metadata = {
  title: "Acervo e Publicações | FORPInclusão",
  description:
    "Produções acadêmicas do grupo FORPInclusão: artigos completos publicados em periódicos, livros organizados, podcasts, teses, dissertações e textos da pesquisa.",
};

export default function AcervoPage() {
  const artigosCount = ACERVO_PUBLICACOES.filter(
    (p) => p.categoria === "artigos"
  ).length;
  const livrosCount = ACERVO_PUBLICACOES.filter(
    (p) => p.categoria === "livros"
  ).length;
  const podcastsCount = PODCAST_EPISODES.length;

  return (
    <section className="members-page section-pad">
      <div className="container">
        <div className="members-page-header">
          <div>
            <Link className="back-link" href="/#acervo">
              ← Voltar para a página inicial
            </Link>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Produção do grupo
            </p>
            <h1>
              Acervo e <em>publicações.</em>
            </h1>
          </div>
          <p className="members-page-lede">
            {artigosCount} artigos completos em periódicos, {livrosCount} livros
            publicados e {podcastsCount} episódios do podcast POD-DI, organizados
            por categoria.
          </p>
        </div>

        <AcervoTabs />
      </div>
    </section>
  );
}
