import type { Metadata } from "next";
import Link from "next/link";
import { IntegrantesTabs } from "@/components/IntegrantesTabs";
import { INTEGRANTES } from "@/data/integrantes";

export const metadata: Metadata = {
  title: "Integrantes | FORPINCLUSAO",
  description:
    "Conheça pesquisadoras, pesquisadores, doutorandos, mestrandos e graduanda do grupo FORPINCLUSAO no Brasil, Argentina, Cabo Verde e Cuba.",
};

export default function IntegrantesPage() {
  return (
    <section className="members-page section-pad">
      <div className="container">
        <div className="members-page-header">
          <div>
            <Link className="back-link" href="/#integrantes">
              ← Voltar para a página inicial
            </Link>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Pesquisadores/as do
              FORPInclusão
            </p>
            <h1>
              Quem constrói o <em>FORPINCLUSAO.</em>
            </h1>
          </div>
          <p className="members-page-lede">
            {INTEGRANTES.length} integrantes em diálogo entre instituições do
            Brasil, Argentina, Cabo Verde e Cuba na pesquisa sobre formação
            docente e inclusão.
          </p>
        </div>

        <IntegrantesTabs />
      </div>
    </section>
  );
}
