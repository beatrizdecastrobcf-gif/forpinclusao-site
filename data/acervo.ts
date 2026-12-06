export type AcervoCategoria = "artigos" | "livros" | "teses" | "textos";

export interface Publicacao {
  id: string;
  categoria: AcervoCategoria;
  tipoLabel: string;
  titulo: string;
  autores: string;
  referencia: string;
  url: string;
  linkLabel: string;
}

export const ACERVO_PUBLICACOES: Publicacao[] = [
  {
    id: "artigo-desafios-aee",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Revista Cocar",
    titulo:
      "Desafios da atuação docente no Atendimento Educacional Especializado: entre o proposto e o implementado",
    autores:
      "Thiago Falcão Solon · Giovana Maria Belém Falcão (Universidade Estadual do Ceará)",
    referencia: "Revista Cocar (UEPA)",
    url: "https://periodicos.uepa.br/index.php/cocar/article/view/9584",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-trajetorias-aee",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Educação em Foco",
    titulo:
      "Trajetórias docentes no Atendimento Educacional Especializado: um olhar para o ser e o tornar-se professor",
    autores:
      "Thiago Falcão Solon · Giovana Maria Belém Falcão (Universidade Estadual do Ceará)",
    referencia: "Educação em Foco (UFJF)",
    url: "https://periodicos.ufjf.br/index.php/edufoco/article/view/e30013",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-formacao-chile",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Educação (PUCRS)",
    titulo: "A formação de professores para Educação Especial no Chile",
    autores:
      "Adelaide de Sousa Oliveira Neta · Giovana Maria Belém Falcão · Isabel Maria Sabino de Farias (UECE)",
    referencia: "Revista Educação (PUCRS)",
    url: "https://revistaseletronicas.pucrs.br/faced/article/view/46356",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-naai-uece",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Dialnet",
    titulo:
      "O NAAI como espaço de permanência estudantil para os estudantes com deficiência na UECE",
    autores:
      "Jordana Dias de Oliveira · Arthur Dias de Moura Nascimento · Giovana Maria Belém Falcão (UECE)",
    referencia: "Indexado na Dialnet",
    url: "https://dialnet.unirioja.es/servlet/articulo?codigo=10533111",
    linkLabel: "Acessar registro",
  },
  {
    id: "artigo-pandemia-covid",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Revista Interacções",
    titulo:
      "A Educação dos Estudantes com Deficiência em Tempos de Pandemia de Covid-19: A Invisibilidade dos Invisíveis",
    autores:
      "Adelaide de Sousa Oliveira Neta · Romária de Menezes do Nascimento · João Batista do Nascimento · Maria Iete de Menezes do Nascimento · Giovana Maria Belém Falcão",
    referencia: "Revista Interacções (RCAAP)",
    url: "https://revistas.rcaap.pt/interaccoes/article/view/21070",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "livro-educacao-inclusiva-dialogos",
    categoria: "livros",
    tipoLabel: "Livro organizado · EdUECE",
    titulo:
      "Educação inclusiva em diálogos: tessituras sobre a formação e experiências docentes",
    autores: "FALCÃO, Giovana Maria Belém; SANTOS, A. L. C.; FERNANDES, A. M.",
    referencia: "1. ed. Fortaleza: EdUECE, 2022. 325 p.",
    url: "https://www.uece.br/eduece/wp-content/uploads/sites/88/2022/10/Educa%C3%A7%C3%A3o-inclusiva-em-di%C3%A1logos-tessituras-sobre-a-forma%C3%A7%C3%A3o-e-experi%C3%AAncias-docentes.pdf",
    linkLabel: "Abrir livro (PDF)",
  },
  {
    id: "livro-psicologia-aprendizagem",
    categoria: "livros",
    tipoLabel: "Livro publicado · EdUECE",
    titulo: "Psicologia da Aprendizagem",
    autores: "LIMA, A. I. B.; SILVEIRA, R. N.; FALCÃO, Giovana Maria Belém",
    referencia: "1. ed. Fortaleza: EdUECE, 2022.",
    url: "https://www.uece.br/eduece/wp-content/uploads/sites/88/2024/11/Psicologia-da-Aprendizagem.pdf",
    linkLabel: "Abrir livro (PDF)",
  },
  {
    id: "livro-educacao-especial-appris",
    categoria: "livros",
    tipoLabel: "Livro publicado · Appris",
    titulo:
      "Educação especial e inclusiva e formação de professores: contribuições teóricas e práticas",
    autores: "FALCÃO, G. M. B.; SANTOS, G. C. L.",
    referencia: "1. ed. Fortaleza: Appris, 2020. 140 p.",
    url: "https://books.google.com.br/books/about/Educa%C3%A7%C3%A3o_Especial_Inclusiva_e_Forma%C3%A7.html?id=tToKEAAAQBAJ&redir_esc=y",
    linkLabel: "Ver no Google Livros",
  },
];
