import Image from "next/image";
import Link from "next/link";
import { PodcastShowcase } from "@/components/PodcastShowcase";
import { ACERVO_PUBLICACOES } from "@/data/acervo";
import { GRUPO_INFO, INTEGRANTES } from "@/data/integrantes";
import { NOTICIAS } from "@/data/noticias";
import { PESQUISA_INFO } from "@/data/pesquisa";
import { PODCAST_EPISODES, PODCAST_INFO } from "@/data/podcast";

const ARTIGOS = ACERVO_PUBLICACOES.filter((p) => p.categoria === "artigos");
const LIVROS = ACERVO_PUBLICACOES.filter((p) => p.categoria === "livros");
const PREVIEW_ARTIGOS = ARTIGOS.slice(0, 3);
const PREVIEW_MEMBERS = INTEGRANTES.slice(0, 6);
const LATEST_NEWS = NOTICIAS[0];

export default function Home() {
  return (
    <>
      <section className="hero section-pad" id="inicio">
        <div className="container research-layout" id="pesquisa">
          <div className="research-intro-col">
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Pesquisa em destaque ·{" "}
              {PESQUISA_INFO.chamada}
            </p>
            <h1>
              “A formação inicial de professores(as) é <em>inclusiva?”</em>
            </h1>
            <p className="research-desc">{PESQUISA_INFO.descricao}</p>
            <div className="research-actions">
              <Link className="button button-green" href="/pesquisa">
                Ver pesquisa e integrantes <span>↗</span>
              </Link>
            </div>
          </div>

          <aside className="research-network-box hero-podcast-box">
            <span className="pill">{PODCAST_INFO.sigla} · Podcast</span>
            <h3>{PODCAST_INFO.nome}</h3>
            <div className="hero-podcast-list">
              {PODCAST_EPISODES.map((ep) => (
                <a
                  key={ep.id}
                  href={ep.youtubeUrl ?? "/acervo"}
                  target={ep.youtubeUrl ? "_blank" : undefined}
                  rel={ep.youtubeUrl ? "noopener noreferrer" : undefined}
                  className="hero-podcast-item"
                >
                  {ep.image && (
                    <Image
                      src={ep.image}
                      alt={ep.titulo}
                      width={ep.imageWidth ?? 819}
                      height={ep.imageHeight ?? 1024}
                      className="hero-podcast-thumb"
                    />
                  )}
                  <div className="hero-podcast-meta">
                    <span className="hero-podcast-ep">
                      {ep.numero} · {ep.acessibilidade.join(" · ")}
                    </span>
                    <strong>{ep.titulo}</strong>
                  </div>
                  <span className="hero-podcast-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <Link className="arrow-link" href="/acervo">
              Ver podcasts no Acervo <span>↗</span>
            </Link>
          </aside>
        </div>
      </section>

      <section className="research-section section-pad" id="grupo">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> PPGE-UECE
            </p>
            <h2>
              Formação de professores e <em>inclusão</em> na perspectiva da
              Psicologia Histórico-Cultural.
            </h2>
            {GRUPO_INFO.descricaoParagrafos.map((paragrafo) => (
              <p key={paragrafo} className="hero-text">
                {paragrafo}
              </p>
            ))}
            <div className="hero-actions">
              <Link className="button button-light" href="/pesquisa">
                Conheça a pesquisa <span>↗</span>
              </Link>
            </div>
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
