import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NOTICIAS } from "@/data/noticias";

export const metadata: Metadata = {
  title: "Notícias e Encontros | FORPINCLUSAO",
  description:
    "Notícias, intercâmbios internacionais, eventos e registros do Grupo de Pesquisa FORPInclusão.",
};

export default function NoticiasPage() {
  return (
    <section className="members-page section-pad">
      <div className="container">
        <div className="members-page-header">
          <div>
            <Link className="back-link" href="/#noticias">
              ← Voltar para a página inicial
            </Link>
            <p className="eyebrow eyebrow-green">
              <span className="eyebrow-dot"></span> Notícias e registros
            </p>
            <h1>
              Notícias do <em>FORPInclusão.</em>
            </h1>
          </div>
          <p className="members-page-lede">
            Acompanhe atividades acadêmicas, intercâmbios internacionais,
            encontros e novidades do grupo de pesquisa.
          </p>
        </div>

        <div className="news-list">
          {NOTICIAS.map((noticia, index) => {
            const isTallPortrait =
              noticia.imagemHeight / noticia.imagemWidth > 1.6;
            const paragraphs = noticia.paragrafos ?? [noticia.descricao];

            return (
              <article key={noticia.id} id={noticia.id} className="news-card">
                <div
                  className={`news-media${
                    isTallPortrait ? " news-media-tall" : ""
                  }`}
                >
                  <Image
                    src={noticia.imagem}
                    alt={noticia.imagemAlt}
                    width={noticia.imagemWidth}
                    height={noticia.imagemHeight}
                    className="news-photo"
                    priority={index === 0}
                  />
                </div>

                <div className="news-content">
                  <div className="podcast-badges">
                    <span className="pill">{noticia.categoria}</span>
                    <span className="pill pill-accent">{noticia.local}</span>
                    <span className="pill">{noticia.data}</span>
                  </div>

                  <h2>{noticia.titulo}</h2>
                  <div className="news-paragraphs">
                    {paragraphs.map((text, pIdx) => (
                      <p key={pIdx} className="news-body-text">
                        {text}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
