import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PODCAST_EPISODES, PODCAST_INFO } from "@/data/podcast";

export const metadata: Metadata = {
  title: "POD-DI Podcast | FORPINCLUSAO",
  description:
    "POD-DI – Podcast Diálogos Inclusivos do grupo de pesquisa FORPInclusão (PPGE/UECE), com recursos de acessibilidade em Libras e legendas.",
};

export default function PodcastPage() {
  return (
    <section className="members-page section-pad">
      <div className="container">
        <div className="members-page-header">
          <div>
            <Link className="back-link" href="/#podcast">
              ← Voltar para a página inicial
            </Link>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> {PODCAST_INFO.sigla} ·{" "}
              {PODCAST_INFO.vinculo}
            </p>
            <h1>
              Podcast: POD_Di - <em>Diálogos Inclusivos</em>
            </h1>
          </div>
          <p className="members-page-lede">
            {PODCAST_INFO.apresentacao} Canal no YouTube:{" "}
            <strong>{PODCAST_INFO.youtubeNome}</strong>.
          </p>
        </div>

        <div className="podcast-channel-bar">
          <span>
            Redes do projeto: <strong>YouTube</strong> ({PODCAST_INFO.youtubeNome})
            ·{" "}
            <a
              href={PODCAST_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram {PODCAST_INFO.instagramHandle} ↗
            </a>
          </span>
        </div>

        <div className="podcast-list">
          {PODCAST_EPISODES.map((ep) => (
            <article key={ep.id} className="podcast-detail-card">
              <div className="podcast-detail-media">
                {ep.image ? (
                  <Image
                    src={ep.image}
                    alt={ep.descricaoImagem}
                    width={ep.imageWidth ?? 819}
                    height={ep.imageHeight ?? 1024}
                    className="podcast-cover-img"
                  />
                ) : (
                  <div className="podcast-cover-card">
                    <div className="podcast-cover-top">
                      <span>{PODCAST_INFO.sigla}</span>
                      <span>{ep.numero}</span>
                    </div>
                    <div className="podcast-cover-badge" aria-hidden="true">
                      ♫
                    </div>
                    <div>
                      <p className="podcast-cover-kicker">{PODCAST_INFO.nome}</p>
                      <h4>{ep.titulo}</h4>
                    </div>
                    <div className="podcast-cover-meta">
                      <span>{ep.acessibilidade.join(" · ")}</span>
                      <span>{PODCAST_INFO.instagramHandle}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="podcast-detail-content">
                <div className="podcast-badges">
                  <span className="pill">{ep.numero}</span>
                  {ep.lancamento && (
                    <span className="pill">Lançamento: {ep.lancamento}</span>
                  )}
                  {ep.acessibilidade.map((item) => (
                    <span key={item} className="pill pill-accent">
                      {item}
                    </span>
                  ))}
                </div>

                <h2>{ep.titulo}</h2>
                <p className="podcast-synopsis">{ep.sinopse}</p>

                <dl className="podcast-people">
                  <div>
                    <dt>Mediação</dt>
                    <dd>{ep.mediacao}</dd>
                  </div>
                  <div>
                    <dt>Participação</dt>
                    <dd>{ep.participantes.join(" · ")}</dd>
                  </div>
                  <div>
                    <dt>Acessibilidade</dt>
                    <dd>{ep.recursosAcessibilidade.join(" · ")}</dd>
                  </div>
                </dl>

                <details className="podcast-alt-box">
                  <summary>Descrição da imagem (audiodescrição)</summary>
                  <p>{ep.descricaoImagem}</p>
                </details>

                <div className="podcast-actions">
                  {ep.youtubeUrl ? (
                    <a
                      className="button button-green"
                      href={ep.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Assistir episódio no YouTube <span>↗</span>
                    </a>
                  ) : (
                    <span className="podcast-link-note">
                      Link direto do episódio no YouTube será adicionado assim que
                      enviado.
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
