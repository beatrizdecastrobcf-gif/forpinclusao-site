import type { Metadata } from "next";
import Link from "next/link";
import ObservatorioTabs from "@/components/ObservatorioTabs";
import { OBSERVATORIO_DOCUMENTOS } from "@/data/observatorio";

export const metadata: Metadata = {
  title: "Observatório | FORPINCLUSAO",
  description:
    "Observatório de Políticas e Documentos do Grupo de Pesquisa FORPInclusão (PPGE-UECE): legislação brasileira de Educação Especial e marcos nacionais e internacionais de formação docente.",
};

export default function ObservatorioPage() {
  const totalDocumentos = OBSERVATORIO_DOCUMENTOS.length;
  const totalEducacaoEspecial = OBSERVATORIO_DOCUMENTOS.filter(
    (doc) => doc.eixo === "educacao-especial"
  ).length;
  const totalNacional = OBSERVATORIO_DOCUMENTOS.filter(
    (doc) => doc.eixo === "formacao-nacional"
  ).length;
  const totalInternacional = OBSERVATORIO_DOCUMENTOS.filter(
    (doc) => doc.eixo === "formacao-internacional"
  ).length;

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
            Repositório documental com {totalDocumentos} marcos legais e
            normativos organizados em Educação Especial ({totalEducacaoEspecial}
            ), Formação Docente no Brasil ({totalNacional}) e Documentos
            Internacionais ({totalInternacional}).
          </p>
        </div>

        <ObservatorioTabs />
      </div>
    </section>
  );
}
