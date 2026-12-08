import Image from "next/image";
import Link from "next/link";
import { PodcastShowcase } from "@/components/PodcastShowcase";
import { ACERVO_PUBLICACOES } from "@/data/acervo";
import { INTEGRANTES } from "@/data/integrantes";
import { NOTICIAS } from "@/data/noticias";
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
              <span className="eyebrow-dot"></span> PPGE / UECE · Psicologia
              Histórico-Cultural
            </p>
            <h1>
              Formação de professores e <em>inclusão</em> escolar.
            </h1>
            <p className="hero-text">
              Grupo de pesquisa dedicado à formação docente e à educação
              inclusiva, articulando pesquisadoras, pesquisadores e produções
              científicas entre Brasil, Cabo Verde, Cuba e Argentina.
            </p>
            <div className="hero-actions">
              <Link className="button button-light" href="/acervo">
                Explorar acervo <span>↗</span>
              </Link>
              <Link className="button button-outline" href="/integrantes">
                Conhecer {INTEGRANTES.length} integrantes <span>↗</span>
              </Link>
            </div>
          </div>

          <aside className="hero-showcase" aria-label="Resumo do repositório">
            <div className="showcase-header">
              <span>VITRINE DO REPOSITÓRIO</span>
              <span>FORPINCLUSÃO</span>
            </div>

            <div className="showcase-stats">
              <Link href="/integrantes" className="showcase-stat-item">
                <strong>{INTEGRANTES.length}</strong>
                <div>
                  <h3>Integrantes</h3>
                  <p>Doutores, doutorandos e mestrandos em rede</p>
                </div>
                <span aria-hidden="true">↗</span>
              </Link>

              <Link href="/acervo" className="showcase-stat-item">
                <strong>
                  {ARTIGOS.length}+{LIVROS.length}
                </strong>
                <div>
                  <h3>Publicações no acervo</h3>
                  <p>
                    {ARTIGOS.length} artigos em periódicos e {LIVROS.length}{" "}
                    livros publicados
                  </p>
                </div>
                <span aria-hidden="true">↗</span>
              </Link>

              <Link href="#podcast" className="showcase-stat-item">
                <strong>{PODCAST_EPISODES.length}</strong>
                <div>
                  <h3>Episódios do {PODCAST_INFO.sigla}</h3>
                  <p>Podcast Diálogos Inclusivos com Libras e legendas</p>
                </div>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="showcase-footer">
              <span>Brasil · Cabo Verde · Cuba · Argentina</span>
              <a
                href={PODCAST_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PODCAST_INFO.instagramHandle} ↗
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="research-section section-pad" id="pesquisa">
        <div className="container research-layout" id="grupo">
          <div className="research-intro-col">
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Pesquisa em destaque
            </p>
            <h2>
              “A formação inicial dos professores é <em>inclusiva?”</em>
            </h2>
            <p className="research-desc">
              Estudo coletivo entre Brasil, Argentina, Cuba e Cabo Verde sobre
              políticas, currículos e condições concretas que fortalecem a
              educação inclusiva nas escolas e universidades.
            </p>
            <div className="research-actions">
              <Link className="button button-green" href="/integrantes">
                Ver equipe da pesquisa <span>↗</span>
              </Link>
              <Link className="arrow-link" href="/podcast">
                Ouvir episódios relacionados <span>↗</span>
              </Link>
            </div>
          </div>

          <div className="research-network-box" id="observatorio">
            <span className="pill">Observatório e rede</span>
            <h3>Países e instituições participantes</h3>
            <ul className="network-list">
              <li>
                <strong>Brasil</strong>
                <span>
                  UECE, UFC, UVA, CREACE, GEPENCI, EDUCAS e redes municipais
                </span>
              </li>
              <li>
                <strong>Cabo Verde</strong>
                <span>
                  Universidade de Cabo Verde e Escola Universitária Católica
                </span>
              </li>
              <li>
                <strong>Cuba</strong>
                <span>Universidade de Ciego de Ávila (UNICA)</span>
              </li>
              <li>
                <strong>Argentina</strong>
                <span>
                  Universidade Nacional de La Plata (UNLP) · supervisão da
                  Profa. Dra. Sofía Irene Thisted (CNPq nº 16/2024)
                </span>
              </li>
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
                Artigos e livros <em>publicados.</em>
              </h2>
            </div>
            <Link className="arrow-link" href="/acervo">
              Explorar todo o acervo ({ACERVO_PUBLICACOES.length}) <span>↗</span>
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
            <Link className="arrow-link" href="/integrantes">
              Ver todos os {INTEGRANTES.length} integrantes <span>↗</span>
            </Link>
          </div>

          <div className="people-preview-grid">
            {PREVIEW_MEMBERS.map((person) => (
              <Link
                key={person.id}
                href="/integrantes"
                className="people-mini-card"
              >
                <span className="member-avatar" aria-hidden="true">
                  {person.iniciais}
                </span>
                <div>
                  <h3>{person.nome}</h3>
                  <p>
                    {person.titulacao} · {person.instituicao}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="people-summary-bar">
            <span>
              Doutores, pós-doutorandos, doutorandos e mestrandos com biografia,
              e-mail e Currículo Lattes.
            </span>
            <Link className="button button-green" href="/integrantes">
              Filtrar os {INTEGRANTES.length} integrantes por abas <span>↗</span>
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
