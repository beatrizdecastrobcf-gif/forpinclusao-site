import type { Metadata } from "next";
import Link from "next/link";
import { PesquisaTabs } from "@/components/PesquisaTabs";
import { PESQUISA_INFO, PESQUISA_INTEGRANTES } from "@/data/pesquisa";

export const metadata: Metadata = {
  title: "Pesquisa | FORPINCLUSAO",
  description:
    "Pesquisa internacional “A formação inicial de professores(as) é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde”.",
};

export default function PesquisaPage() {
  return (
    <section className="members-page section-pad">
      <div className="container">
        <div className="members-page-header">
          <div>
            <Link className="back-link" href="/#pesquisa">
              ← Voltar para a página inicial
            </Link>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> {PESQUISA_INFO.chamada}
            </p>
            <h1>
              A formação inicial de professores(as) é <em>inclusiva?</em>
            </h1>
          </div>
          <p className="members-page-lede">
            Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e
            Cabo Verde · {PESQUISA_INTEGRANTES.length} integrantes na equipe da
            pesquisa.
          </p>
        </div>

        <div className="pesquisa-overview-grid">
          <article className="pesquisa-desc-card">
            <span className="pill">Descrição da pesquisa</span>
            <p>{PESQUISA_INFO.descricao}</p>
          </article>

          <aside className="research-network-box">
            <span className="pill pill-accent">Países e instituições</span>
            <h3>Rede participante</h3>
            <ul className="network-list">
              {PESQUISA_INFO.paisesInstituicoes.map((item) => (
                <li key={item.pais}>
                  <strong>{item.pais}</strong>
                  <span>{item.instituicoes}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="pesquisa-team-heading">
          <div>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Equipe exclusiva do projeto
            </p>
            <h2>
              Integrantes da <em>pesquisa.</em>
            </h2>
          </div>
          <p className="pesquisa-team-note">
            Nem todos os membros do grupo FORPInclusão integram esta pesquisa.
            Para conhecer o grupo completo, acesse{" "}
            <Link href="/integrantes">Integrantes do grupo ↗</Link>
          </p>
        </div>

        <PesquisaTabs />
      </div>
    </section>
  );
}
