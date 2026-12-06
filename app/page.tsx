import Link from "next/link";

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
              <Link className="text-link" href="#acervo">
                Explore o repositório <span>↓</span>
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
                <span>AMÉRICA LATINA</span>
                <span>·</span>
                <span>MUNDO</span>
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
              O FORPINCLUSAO é um grupo de pesquisa dedicado a investigar a
              formação de professores e a inclusão na perspectiva da Psicologia
              Histórico-Cultural. Reunimos pesquisadoras, pesquisadores e
              estudantes em torno de perguntas que ajudam a construir uma
              educação mais acolhedora e acessível.
            </p>
            <Link className="arrow-link" href="#integrantes">
              Conheça o grupo <span>↗</span>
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
              Uma investigação coletiva sobre formação docente, inclusão e as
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
              <Link className="button button-green" href="#paises">
                Acompanhe a pesquisa <span>↗</span>
              </Link>
            </div>
            <div className="research-stat">
              <span className="stat-symbol">✳</span>
              <span className="stat-label">Uma rede em construção</span>
              <div className="stat-line"></div>
              <p>Diálogo entre diferentes realidades educacionais.</p>
              <Link
                href="#participantes"
                className="round-arrow"
                aria-label="Ver participantes"
              >
                ↗
              </Link>
            </div>
          </div>

          <div className="research-links">
            <Link href="#participantes">
              <span>01</span> Participantes <b>↗</b>
            </Link>
            <Link href="#paises">
              <span>02</span> Países e universidades <b>↗</b>
            </Link>
            <Link href="#podcast">
              <span>03</span> Podcast <b>↗</b>
            </Link>
            <Link href="#textos">
              <span>04</span> Textos produzidos <b>↗</b>
            </Link>
          </div>
        </div>
      </section>

      <section className="observatory section-pad" id="observatorio">
        <div className="container obs-grid">
          <div className="obs-copy">
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Observatório
            </p>
            <h2>
              Formação docente
              <br />
              em <em>perspectiva.</em>
            </h2>
            <p>
              Um ponto de encontro para consultar documentos e informações sobre
              a formação de professores nos países participantes da pesquisa.
            </p>
            <Link className="button button-outline" href="#paises">
              Acessar o observatório <span>↗</span>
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
                <i></i> Países participantes
              </span>
              <Link href="#paises">
                Explorar países <b>↗</b>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="countries-section section-pad" id="paises">
        <div className="container">
          <div className="section-heading dark-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot"></span> Pesquisa em rede
              </p>
              <h2>
                Um mapa de saberes
                <br />e <em>experiências.</em>
              </h2>
            </div>
            <p className="section-lede">
              Informações gerais, universidades parceiras e documentos de cada
              país serão reunidos aqui.
            </p>
          </div>
          <div className="country-empty">
            <span className="country-icon">✳</span>
            <div>
              <h3>Países participantes</h3>
              <p>
                Esta seção está pronta para receber os países, as instituições
                envolvidas e os materiais do observatório.
              </p>
            </div>
            <Link
              className="round-arrow"
              href="#contato"
              aria-label="Entre em contato para contribuir"
            >
              ↗
            </Link>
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
                Ideias que viram
                <br />
                <em>conhecimento compartilhado.</em>
              </h2>
            </div>
            <p className="archive-intro">
              Pesquisas, artigos, livros e materiais produzidos por integrantes
              do FORPINCLUSAO.
            </p>
          </div>

          <div className="archive-grid">
            <Link className="archive-card" href="#teses">
              <span className="archive-index">01 / PESQUISA</span>
              <span className="archive-emoji">↗</span>
              <h3>
                Teses &amp;
                <br />
                dissertações
              </h3>
              <p>Trabalhos defendidos e em andamento</p>
              <span className="card-link">
                Ver trabalhos <b>↗</b>
              </span>
            </Link>

            <Link className="archive-card" href="#artigos">
              <span className="archive-index">02 / PUBLICAÇÕES</span>
              <span className="archive-emoji">✳</span>
              <h3>
                Artigos,
                <br />
                livros &amp; capítulos
              </h3>
              <p>Produção acadêmica do grupo</p>
              <span className="card-link">
                Ver publicações <b>↗</b>
              </span>
            </Link>

            <Link className="archive-card" href="#textos">
              <span className="archive-index">03 / MATERIAIS</span>
              <span className="archive-emoji">↗</span>
              <h3>
                Textos
                <br />
                da pesquisa
              </h3>
              <p>Leituras e materiais produzidos</p>
              <span className="card-link">
                Explorar textos <b>↗</b>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="feature-strip">
        <div className="container feature-grid">
          <div className="feature-icon">♫</div>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> FORPINCLUSAO em áudio
            </p>
            <h2>
              Pesquisa também se
              <br />
              faz em <em>conversa.</em>
            </h2>
          </div>
          <p>
            Ouça os episódios do nosso podcast e acompanhe as conversas com quem
            pesquisa e vive a educação inclusiva.
          </p>
          <Link
            className="round-arrow"
            id="podcast"
            href="#contato"
            aria-label="Ver episódios do podcast"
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
                Conhecimento se faz
                <br />
                <em>em coletivo.</em>
              </h2>
            </div>
            <Link className="arrow-link" href="#contato">
              Ver todos os integrantes <span>↗</span>
            </Link>
          </div>
          <div className="people-placeholder">
            <div className="avatar-stack">
              <span>F</span>
              <span>O</span>
              <span>R</span>
              <span>+</span>
            </div>
            <div>
              <h3>Pesquisadoras, pesquisadores e estudantes</h3>
              <p>
                Em breve: perfis, áreas de atuação e links para o Currículo
                Lattes.
              </p>
            </div>
            <Link
              href="#contato"
              className="round-arrow"
              aria-label="Entre em contato"
            >
              ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="news-section section-pad" id="noticias">
        <div className="container news-grid">
          <div>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Acompanhe
            </p>
            <h2>
              Notícias e
              <br />
              <em>encontros.</em>
            </h2>
            <p className="news-copy">
              Novidades, eventos e atividades do grupo em um só lugar.
            </p>
            <Link className="arrow-link" href="#contato">
              Ver todas as notícias <span>↗</span>
            </Link>
          </div>
          <div className="news-empty">
            <span className="news-date">EM BREVE</span>
            <h3>Novidades do grupo</h3>
            <p>
              Esta área será atualizada com notícias, eventos e atividades do
              FORPINCLUSAO.
            </p>
            <span className="news-arrow">↗</span>
          </div>
        </div>
      </section>

      <section className="gallery-section section-pad" id="painel">
        <div className="container gallery-inner">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Painel do grupo
            </p>
            <h2>
              Pesquisa também
              <br />é feita de <em>encontros.</em>
            </h2>
            <p>
              Fotos de atividades, eventos e momentos de troca do FORPINCLUSAO.
            </p>
          </div>
          <div className="gallery-visual">
            <span className="gallery-sun">✳</span>
            <div className="gallery-shape shape-one"></div>
            <div className="gallery-shape shape-two"></div>
            <span className="gallery-label">MEMÓRIAS EM CONSTRUÇÃO</span>
            <span className="gallery-num">01 — ∞</span>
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
              Ideias crescem
              <br />
              quando são <em>partilhadas.</em>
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
