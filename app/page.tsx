import Link from "next/link";
import { INTEGRANTES } from "@/data/integrantes";

const PREVIEW_MEMBERS = INTEGRANTES.slice(0, 6);
const REMAINING_COUNT = Math.max(0, INTEGRANTES.length - PREVIEW_MEMBERS.length);

export default function Home() {
  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Conhecimento que cria raízes
            </p>
            <h1>
              Formação docente
              <br />
              para <em>incluir</em> e transformar.
            </h1>
            <p className="hero-text">
              Um espaço de pesquisa, diálogo e partilha sobre a formação de
              professores e a inclusão, com base na Psicologia Histórico-Cultural.
            </p>
            <div className="hero-actions">
              <Link className="button button-light" href="#pesquisa">
                Conheça a pesquisa <span>↗</span>
              </Link>
              <Link className="text-link" href="/integrantes">
                Ver integrantes <span>↗</span>
              </Link>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-ring"></div>
            <div className="art-card">
              <div className="art-topline">
                <span>FORPINCLUSAO</span>
                <span>01 / pesquisa</span>
              </div>
              <div className="tree-mark">
                <span className="leaf leaf-a"></span>
                <span className="leaf leaf-b"></span>
                <span className="leaf leaf-c"></span>
                <span className="leaf leaf-d"></span>
                <span className="leaf leaf-e"></span>
                <span className="leaf leaf-f"></span>
                <span className="leaf leaf-g"></span>
                <span className="leaf leaf-h"></span>
                <span className="leaf leaf-i"></span>
                <span className="trunk"></span>
              </div>
              <p>
                Aprender
                <br />
                em comunidade.
              </p>
              <div className="art-bottom">
                <span>BRASIL</span>
                <span>·</span>
                <span>CABO VERDE</span>
                <span>·</span>
                <span>CUBA</span>
              </div>
            </div>
            <span className="art-spark spark-one">✳</span>
            <span className="art-spark spark-two">✳</span>
          </div>
        </div>

        <div className="hero-footer">
          <div className="container hero-footer-inner">
            <span>Pesquisa com compromisso público</span>
            <span className="scroll-hint">
              DESLIZE PARA DESCOBRIR <i>↓</i>
            </span>
            <span>Educação · Diversidade · Direitos</span>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad" id="grupo">
        <div className="container intro-grid">
          <div>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Quem somos
            </p>
            <h2>
              Pesquisa que cresce
              <br />
              no encontro de <em>muitas vozes.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              O FORPINCLUSAO investiga a formação de professores e a inclusão na
              perspectiva da Psicologia Histórico-Cultural, reunindo
              pesquisadoras, pesquisadores e estudantes em rede internacional.
            </p>
            <Link className="arrow-link" href="/integrantes">
              Conheça os integrantes <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="research-section section-pad" id="pesquisa">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot"></span> Pesquisa em destaque
              </p>
              <h2>
                “A formação de professores
                <br />é inclusiva”?
              </h2>
            </div>
            <p className="section-lede">
              Investigação coletiva sobre formação docente, inclusão e as
              condições concretas que fazem a diferença nas escolas.
            </p>
          </div>

          <div className="research-card">
            <div className="research-card-main">
              <span className="pill">Pesquisa internacional</span>
              <h3>
                Olhar para a formação.
                <br />
                Escutar os contextos.
              </h3>
              <p>
                Conheça participantes, países, universidades e materiais
                produzidos no percurso desta pesquisa.
              </p>
              <Link className="button button-green" href="/integrantes">
                Conhecer participantes <span>↗</span>
              </Link>
            </div>
            <div className="research-stat">
              <span className="stat-symbol">✳</span>
              <span className="stat-label">Rede ativa</span>
              <div className="stat-line"></div>
              <p>
                {INTEGRANTES.length} integrantes entre Brasil, Cabo Verde e Cuba.
              </p>
              <Link
                href="/integrantes"
                className="round-arrow"
                aria-label="Ver participantes"
              >
                ↗
              </Link>
            </div>
          </div>

          <div className="research-links">
            <Link href="/integrantes">
              <span>01</span> Participantes <b>↗</b>
            </Link>
            <Link href="#observatorio">
              <span>02</span> Países e universidades <b>↗</b>
            </Link>
            <Link href="#podcast">
              <span>03</span> Podcast <b>↗</b>
            </Link>
            <Link href="#acervo">
              <span>04</span> Textos produzidos <b>↗</b>
            </Link>
          </div>
        </div>
      </section>

      <section className="observatory section-pad" id="observatorio">
        <div className="container obs-grid">
          <div className="obs-copy" id="paises">
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Observatório e rede
            </p>
            <h2>
              Formação docente
              <br />
              em <em>perspectiva.</em>
            </h2>
            <p>
              Documentos, contextos educacionais e diálogos entre instituições
              parceiras da pesquisa — com presença no Brasil, Cabo Verde e Cuba.
            </p>
            <div className="obs-pills">
              <span>Brasil · UECE, UFC, UVA</span>
              <span>Cabo Verde</span>
              <span>Cuba · Ciego de Ávila</span>
            </div>
            <Link className="button button-outline" href="/integrantes">
              Ver rede de pesquisadores <span>↗</span>
            </Link>
          </div>

          <div className="obs-map">
            <div className="map-caption">
              <span>01 — DOCUMENTOS</span>
              <span>02 — CONTEXTOS</span>
              <span>03 — DIÁLOGOS</span>
            </div>
            <div className="map-lines">
              <svg
                viewBox="0 0 580 280"
                role="img"
                aria-label="Ilustração abstrata conectando países"
              >
                <path d="M39 187 C101 58 192 232 265 127 S404 45 541 107" />
                <path d="M27 94 C145 224 212 43 331 168 S466 254 550 193" />
                <path d="M118 257 C180 156 183 94 307 45 S430 158 487 46" />
              </svg>
              <i className="map-node node-a"></i>
              <i className="map-node node-b"></i>
              <i className="map-node node-c"></i>
              <i className="map-node node-d"></i>
              <span className="map-word word-a">FORMAÇÃO</span>
              <span className="map-word word-b">DIÁLOGO</span>
              <span className="map-word word-c">INCLUSÃO</span>
              <div className="map-center">
                Conhecer
                <br />
                para transformar<span>✳</span>
              </div>
            </div>
            <div className="map-legend">
              <span>
                <i></i> Brasil · Cabo Verde · Cuba
              </span>
              <Link href="/integrantes">
                Explorar rede <b>↗</b>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="archive-section section-pad" id="acervo">
        <div className="container">
          <div className="archive-heading">
            <div>
              <p className="eyebrow eyebrow-green">
                <span className="eyebrow-dot"></span> Produção do grupo
              </p>
              <h2>
                Conhecimento <em>compartilhado.</em>
              </h2>
            </div>
            <p className="archive-intro">
              Pesquisas, artigos, livros e materiais produzidos por integrantes
              do FORPINCLUSAO.
            </p>
          </div>

          <div className="archive-grid">
            <Link className="archive-card" href="#contato">
              <span className="archive-index">01 / PESQUISA</span>
              <span className="archive-emoji">↗</span>
              <h3>
                Teses &amp;
                <br />
                dissertações
              </h3>
              <p>Trabalhos defendidos e em andamento</p>
              <span className="card-link">
                Em organização <b>↗</b>
              </span>
            </Link>

            <Link className="archive-card" href="#contato">
              <span className="archive-index">02 / PUBLICAÇÕES</span>
              <span className="archive-emoji">✳</span>
              <h3>
                Artigos,
                <br />
                livros &amp; capítulos
              </h3>
              <p>Produção acadêmica do grupo</p>
              <span className="card-link">
                Em organização <b>↗</b>
              </span>
            </Link>

            <Link className="archive-card" href="#contato">
              <span className="archive-index">03 / MATERIAIS</span>
              <span className="archive-emoji">↗</span>
              <h3>
                Textos
                <br />
                da pesquisa
              </h3>
              <p>Leituras e materiais produzidos</p>
              <span className="card-link">
                Em organização <b>↗</b>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="feature-strip" id="podcast">
        <div className="container feature-grid">
          <div className="feature-icon">♫</div>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> FORPINCLUSAO em áudio
            </p>
            <h2>
              Pesquisa também se faz em <em>conversa.</em>
            </h2>
          </div>
          <p>
            Em breve: episódios do nosso podcast com quem pesquisa e vive a
            educação inclusiva.
          </p>
          <Link
            className="round-arrow"
            href="#contato"
            aria-label="Entre em contato sobre o podcast"
          >
            ↗
          </Link>
        </div>
      </section>

      <section className="people-section section-pad" id="integrantes">
        <div className="container">
          <div className="people-heading">
            <div>
              <p className="eyebrow eyebrow-green">
                <span className="eyebrow-dot"></span> Pessoas do FORPINCLUSAO
              </p>
              <h2>
                Conhecimento se faz <em>em coletivo.</em>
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
              + {REMAINING_COUNT} integrantes com biografia, e-mail e Currículo
              Lattes
            </span>
            <Link className="button button-green" href="/integrantes">
              Explorar por abas (Doutores, Pós-graduação e Rede) <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="updates-section section-pad" id="noticias">
        <div className="container updates-grid">
          <div className="news-empty">
            <span className="news-date">NOTÍCIAS E ENCONTROS</span>
            <h3>Novidades do grupo</h3>
            <p>
              Espaço reservado para divulgação de eventos, seminários e
              atividades do FORPINCLUSAO.
            </p>
            <Link className="arrow-link" href="#contato">
              Enviar informação <span>↗</span>
            </Link>
          </div>

          <div className="gallery-visual" id="painel">
            <span className="gallery-sun">✳</span>
            <div className="gallery-shape shape-one"></div>
            <div className="gallery-shape shape-two"></div>
            <span className="gallery-label">PAINEL · MEMÓRIAS EM CONSTRUÇÃO</span>
            <p className="gallery-caption">
              Encontros, fotos e registros do grupo serão reunidos aqui.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contato">
        <div className="container contact-inner">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Vamos conversar?
            </p>
            <h2>
              Ideias crescem quando são <em>partilhadas.</em>
            </h2>
          </div>
          <a
            className="button button-light"
            href="mailto:contato@forpinclusao.org.br"
          >
            Entre em contato <span>↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
