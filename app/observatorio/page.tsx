import type { Metadata } from "next";
import Link from "next/link";
import ObservatorioTabs from "@/components/ObservatorioTabs";

export const metadata: Metadata = {
  title: "Observatório | FORPINCLUSAO",
  description:
    "Observatório de Políticas e Documentos do Grupo de Pesquisa FORPInclusão (PPGE-UECE): legislação brasileira de Educação Especial e marcos nacionais e internacionais de formação docente.",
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
        </div>

        <ObservatorioTabs />
      </div>
    </section>
  );
}
