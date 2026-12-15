import Image from "next/image";
import Link from "next/link";
import { PodcastShowcase } from "@/components/PodcastShowcase";
import { ACERVO_PUBLICACOES } from "@/data/acervo";
import { GRUPO_INFO, INTEGRANTES } from "@/data/integrantes";
import { NOTICIAS } from "@/data/noticias";
import { PESQUISA_INFO, PESQUISA_INTEGRANTES } from "@/data/pesquisa";
import { PODCAST_EPISODES, PODCAST_INFO } from "@/data/podcast";

const ARTIGOS = ACERVO_PUBLICACOES.filter((p) => p.categoria === "artigos");
const LIVROS = ACERVO_PUBLICACOES.filter((p) => p.categoria === "livros");
const PREVIEW_ARTIGOS = ARTIGOS.slice(0, 3);
const PREVIEW_MEMBERS = INTEGRANTES.slice(0, 6);
const LATEST_NEWS = NOTICIAS[0];

export default function Home() {
  return (
    <>
      <section className="hero" id="inicio">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> PPGE-UECE · Psicologia
              Histórico-Cultural · Desde {GRUPO_INFO.anoFormacao}
            </p>
            <h1>
              Formação de professores e <em>inclusão</em> na perspectiva da
              Psicologia Histórico-Cultural.
            </h1>
            <p className="hero-text">{GRUPO_INFO.descricao}</p>
            <div className="hero-actions">
              <Link className="button button-light" href="/quem-somos">
                Quem somos ({INTEGRANTES.length} integrantes) <span>↗</span>
              </Link>
              <Link className="button button-outline" href="/acervo">
                Explorar acervo (
                {ACERVO_PUBLICACOES.length + PODCAST_EPISODES.length}){" "}
                <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="research-section section-pad" id="pesquisa">
        <div className="container research-layout" id="grupo">
          <div className="research-intro-col">
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Pesquisa em destaque ·{" "}
              {PESQUISA_INFO.chamada}
            </p>
            <h2>
              “A formação inicial de professores(as) é <em>inclusiva?”</em>
            </h2>
            <p className="research-desc">{PESQUISA_INFO.descricao}</p>
            <div className="research-actions">
              <Link className="button button-green" href="/pesquisa">
                Ver pesquisa e {PESQUISA_INTEGRANTES.length} integrantes{" "}
                <span>↗</span>
              </Link>
              <Link className="arrow-link" href="/acervo">
                Ver podcasts no Acervo <span>↗</span>
              </Link>
            </div>
          </div>

          <div className="research-network-box" id="observatorio">
            <span className="pill">Observatório e rede</span>
            <h3>Países e instituições participantes</h3>
            <ul className="network-list">
              {PESQUISA_INFO.paisesInstituicoes.map((item) => (
                <li key={item.pais}>
                  <strong>{item.pais}</strong>
                  <span>{item.instituicoes}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PodcastShowcase />

      <section className="archive-section section-pad" id="acervo">
        <div className="container">
          <div className="archive-heading">
            <div>
              <p className="eyebrow eyebrow-green">
                <span className="eyebrow-dot"></span> Acervo acadêmico
              </p>
              <h2>
                Artigos, livros e <em>podcasts.</em>
              </h2>
            </div>
            <Link className="arrow-link" href="/acervo">
              Explorar todo o acervo (
              {ACERVO_PUBLICACOES.length + PODCAST_EPISODES.length}){" "}
              <span>↗</span>
            </Link>
          </div>

          <div className="acervo-showcase-grid">
            <div className="acervo-showcase-col">
              <div className="acervo-col-head">
                <span className="pill">Artigos em periódicos</span>
                <span>{ARTIGOS.length} disponíveis</span>
              </div>
              <div className="acervo-mini-list">
                {PREVIEW_ARTIGOS.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="acervo-mini-item"
                  >
                    <span className="acervo-mini-venue">{item.referencia}</span>
                    <h3>{item.titulo}</h3>
                    <p>{item.autores}</p>
                  </a>
                ))}
              </div>
              <Link className="arrow-link" href="/acervo">
                Ver todos os {ARTIGOS.length} artigos <span>↗</span>
              </Link>
            </div>

            <div className="acervo-showcase-col">
              <div className="acervo-col-head">
                <span className="pill">Livros publicados</span>
                <span>{LIVROS.length} disponíveis</span>
              </div>
              <div className="acervo-mini-list">
                {LIVROS.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="acervo-mini-item"
                  >
                    <span className="acervo-mini-venue">{item.referencia}</span>
                    <h3>{item.titulo}</h3>
                    <p>{item.autores}</p>
                  </a>
                ))}
              </div>
              <Link className="arrow-link" href="/acervo">
                Abrir livros e categorias no acervo <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="people-section section-pad" id="integrantes">
        <div className="container">
          <div className="people-heading">
            <div>
              <p className="eyebrow eyebrow-green">
                <span className="eyebrow-dot"></span> Pesquisadores/as do
                FORPInclusão
              </p>
              <h2>
                Quem constrói o <em>grupo.</em>
              </h2>
            </div>
            <Link className="arrow-link" href="/quem-somos">
              Ver todos os {INTEGRANTES.length} integrantes <span>↗</span>
            </Link>
          </div>

          <div className="people-preview-grid">
            {PREVIEW_MEMBERS.map((person) => (
              <Link
                key={person.id}
                href="/quem-somos"
                className="people-mini-card"
              >
                <span className="member-avatar" aria-hidden="true">
                  {person.iniciais}
                </span>
                <div>
                  <h3>{person.nome}</h3>
                  <p>
                    {person.papel ? `${person.papel} · ` : ""}
                    {person.instituicao}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="people-summary-bar">
            <span>
              Líder do grupo, pesquisadores(as) e integrantes em formação com
              biografia e Currículo Lattes.
            </span>
            <Link className="button button-green" href="/quem-somos">
              Ver grupo e {INTEGRANTES.length} integrantes por abas{" "}
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {LATEST_NEWS && (
        <section className="home-news-section section-pad" id="noticias">
          <div className="container">
            <div className="archive-heading">
              <div>
                <p className="eyebrow eyebrow-green">
                  <span className="eyebrow-dot"></span> Notícias recentes
                </p>
                <h2>
                  Destaques e <em>atividades.</em>
                </h2>
              </div>
              <Link className="arrow-link" href="/noticias">
                Ver todas as notícias ({NOTICIAS.length}) <span>↗</span>
              </Link>
            </div>

            <article className="news-card">
              <div
                className={`news-media${
                  LATEST_NEWS.imagemHeight / LATEST_NEWS.imagemWidth > 1.6
                    ? " news-media-tall"
                    : ""
                }`}
              >
                <Image
                  src={LATEST_NEWS.imagem}
                  alt={LATEST_NEWS.imagemAlt}
                  width={LATEST_NEWS.imagemWidth}
                  height={LATEST_NEWS.imagemHeight}
                  className="news-photo"
                />
              </div>

              <div className="news-content">
                <div className="podcast-badges">
                  <span className="pill">{LATEST_NEWS.categoria}</span>
                  <span className="pill pill-accent">{LATEST_NEWS.local}</span>
                  <span className="pill">{LATEST_NEWS.data}</span>
                </div>
                <h3>{LATEST_NEWS.titulo}</h3>
                <p className="news-body-text">{LATEST_NEWS.descricao}</p>
                <Link className="button button-green" href="/noticias">
                  Ver todas as {NOTICIAS.length} notícias <span>↗</span>
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="contact-section" id="contato">
        <div className="container contact-inner">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Contato e redes
            </p>
            <h2>
              Fale com o grupo <em>FORPInclusão.</em>
            </h2>
          </div>
          <div className="contact-actions">
            <a
              className="button button-light"
              href={PODCAST_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram {PODCAST_INFO.instagramHandle} <span>↗</span>
            </a>
            <a
              className="button button-dark-outline"
              href="mailto:contato@forpinclusao.org.br"
            >
              contato@forpinclusao.org.br <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
