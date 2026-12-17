import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/quem-somos", label: "Quem somos" },
  { href: "/pesquisa", label: "Pesquisa" },
  { href: "/acervo", label: "Acervo" },
  { href: "/noticias", label: "Notícias" },
  { href: "/observatorio", label: "Observatório" },
  { href: "/#contato", label: "Contato" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Link href="/#inicio" className="footer-brand">
          <Image
            src="/images/logo-forpinclusao.png"
            alt="FORPInclusão"
            width={946}
            height={341}
          />
        </Link>
        <p>
          Formação de professores e inclusão
          <br />
          na perspectiva da Psicologia Histórico-Cultural.
        </p>
        <div className="footer-links">
          {FOOTER_LINKS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {currentYear} FORPInclusão · Grupo de Pesquisa</span>
        <span>
          Feito de pesquisa, cuidado e colaboração <b>✳</b>
        </span>
        <Link href="/#inicio">Voltar ao topo ↑</Link>
      </div>
    </footer>
  );
}
