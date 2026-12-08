"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/#pesquisa", label: "Pesquisa" },
  { href: "/#podcast", label: "Podcast" },
  { href: "/acervo", label: "Acervo" },
  { href: "/integrantes", label: "Integrantes" },
  { href: "/noticias", label: "Notícias" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="utility">
        <div className="container utility-inner">
          <span>
            Grupo de Pesquisa Formação de Professores e Inclusão na Perspectiva
            da Psicologia Histórico-Cultural
          </span>
          <Link href="/#contato">
            Fale com o grupo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="container header-main">
        <Link
          className="brand"
          href="/#inicio"
          aria-label="FORPINCLUSAO, página inicial"
          onClick={closeMenu}
        >
          <Image
            src="/images/logo-forpinclusao.png"
            alt="FORPINCLUSAO — Formação de Professores e Inclusão na perspectiva da Psicologia Histórico-Cultural"
            width={946}
            height={341}
            priority
          />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
          <b className="sr-only">Abrir menu</b>
        </button>

        <nav
          id="main-nav"
          className={`main-nav${isMenuOpen ? " open" : ""}`}
          aria-label="Navegação principal"
        >
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/#contato" onClick={closeMenu}>
            Entre em contato <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
