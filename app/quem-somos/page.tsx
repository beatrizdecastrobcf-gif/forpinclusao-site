import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Quem somos | FORPINCLUSAO",
  description:
    "Conheça o Grupo de Pesquisa Formação de Professores e Inclusão na Perspectiva da Psicologia Histórico-Cultural (FORPInclusão).",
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
              <span className="eyebrow-dot"></span> FORPInclusão
            </p>
            <h1>
              Quem <em>somos.</em>
            </h1>
          </div>
        </div>

        <div className="acervo-empty">
          <h3>Seção em organização</h3>
          <p>
            As informações institucionais e a história do grupo serão
            adicionadas em breve nesta página.
          </p>
        </div>
      </div>
    </section>
  );
}
