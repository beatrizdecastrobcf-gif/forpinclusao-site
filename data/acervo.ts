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
    id: "artigo-repercussoes-identidade-aee",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Revista Temas em Educação",
    titulo:
      "Repercussões da formação continuada na constituição da identidade de professores do Atendimento Educacional Especializado",
    autores: "Adelaide de Sousa Oliveira Neta · Giovana Maria Belém Falcão",
    referencia: "Revista Temas em Educação (UFPB) · v. 35, n. 1",
    url: "https://periodicos.ufpb.br/index.php/rteo/pt_BR/article/view/78106/45830",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-estado-arte-aee-ufpi",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Linguagens, Educação e Sociedade",
    titulo:
      "Formação continuada e desenvolvimento profissional no Atendimento Educacional Especializado: tessituras de um estado da arte",
    autores: "Thiago Falcão Solon · Giovana Maria Belém Falcão",
    referencia: "Linguagens, Educação e Sociedade (UFPI) · v. 29, n. 60",
    url: "https://www.periodicos.ufpi.br/index.php/lingedusoc/article/view/5528",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-identidade-multiplas-faces-rbep",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · RBEP",
    titulo:
      "Identidade de professores do atendimento educacional especializado: constituindo as múltiplas faces do eu",
    autores: "Thiago Falcão Solon · Giovana Maria Belém Falcão",
    referencia: "Revista Brasileira de Estudos Pedagógicos (RBEP) · v. 106",
    url: "https://educa.fcc.org.br/scielo.php?script=sci_abstract&pid=S2176-66812025000100225&lng=pt",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-servicios-educativos-cuba",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Educación y Sociedad",
    titulo:
      "Servicios Educativos Especializados: las comprensiones de los docentes sobre la legislación brasileña inclusiva",
    autores: "Thiago Falcão Solon · Giovana Maria Belém Falcão",
    referencia: "Educación y Sociedad (UNICA, Cuba) · v. 23, n. 3, 2025 · Zenodo",
    url: "https://zenodo.org/records/18027919",
    linkLabel: "Acessar artigo",
  },
  {
    id: "artigo-estudantes-deficiencia-ensino-superior",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Revista Educação & Ensino",
    titulo:
      "Estudantes com deficiência no ensino superior: narrativas de suas experiências na Pedagogia",
    autores:
      "Giovana Maria Belém Falcão · Izabely da Costa Silva · Vívian Almada Dutra Salmito",
    referencia: "Revista Educação & Ensino (UniAteneu) · v. 8, n. 1",
    url: "https://periodicos.uniateneu.edu.br/index.php/revista-educacao-e-ensino/article/view/744",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-perspectivas-teoricas-dialogo-educacional",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Revista Diálogo Educacional",
    titulo:
      "Perspectivas teóricas da formação continuada no Atendimento Educacional Especializado: um estudo em teses e dissertações",
    autores:
      "Thiago Falcão Solon · Adelaide de Sousa Oliveira Neta · Giovana Maria Belém Falcão",
    referencia: "Revista Diálogo Educacional (PUCPR) · v. 24, n. 82",
    url: "https://periodicos.pucpr.br/dialogoeducacional/article/view/30810",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-professores-ingressantes-cartas-narrativas",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Revista Contexto & Educação",
    titulo:
      "Professores ingressantes no Atendimento Educacional Especializado: Vozes registradas em cartas narrativas",
    autores:
      "Adelaide de Sousa Oliveira Neta · Thiago Falcão Solon · Giovana Maria Belém Falcão",
    referencia: "Revista Contexto & Educação (Unijuí) · n. 121, 2024",
    url: "https://revistas.unijui.edu.br/contextoeducacao/pt_BR/article/view/15542",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-constituicao-identidade-rifp",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · RIFP",
    titulo:
      "Constituição da identidade docente no Atendimento Educacional Especializado: uma análise autobiográfica",
    autores: "Thiago Falcão Solon · Giovana Maria Belém Falcão",
    referencia:
      "Revista Internacional de Formação de Professores (IFSP) · v. 8, 2023",
    url: "https://periodicoscientificos.itp.ifsp.edu.br/index.php/rifp/pt_BR/article/view/1102",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-identidade-docente-idiossincrasias",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Série-Estudos",
    titulo:
      "Identidade docente no contexto do Atendimento Educacional Especializado: constituição e idiossincrasias",
    autores: "Thiago Falcão Solon · Giovana Maria Belém Falcão",
    referencia: "Série-Estudos (UCDB) · v. 28, n. 64",
    url: "https://www.serie-estudos.ucdb.br/serie-estudos/article/view/1834",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-educacao-sobral-ensino-remoto",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Horizontes",
    titulo:
      "A educação dos alunos com deficiência no município de Sobral, CE: experiências e desafios em tempos de ensino remoto emergencial",
    autores:
      "Romária de Menezes do Nascimento · Giovana Maria Belém Falcão · Kátia Maria de Moura Evêncio",
    referencia: "Revista Horizontes (USF) · v. 40, n. 1",
    url: "https://revistahorizontes.usf.edu.br/horizontes/article/view/1447",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-aee-defectologia-horizontes",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Horizontes",
    titulo:
      "Atendimento Educacional Especializado e defectologia: reflexões docentes",
    autores: "Thiago Falcão Solon · Giovana Maria Belém Falcão",
    referencia:
      "Revista Horizontes (USF) · v. 44, n. 1 · DOI: 10.24933/horizontes.v44i1.2121",
    url: "https://revistahorizontes.usf.edu.br/horizontes/article/view/2121",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-flexibilizacao-curricular-acopiara",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Research, Society and Development",
    titulo:
      "Flexibilização curricular e a inclusão de alunos com deficiência: percepções de professores do ensino fundamental na cidade de Acopiara-CE",
    autores:
      "Maria da Glória Alves de Oliveira · Aurea Lucia Cruz dos Santos · Giovana Maria Belém Falcão",
    referencia: "Research, Society and Development · v. 11, n. 7",
    url: "https://rsdjournal.org/rsd/article/view/30223",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-inclusao-academicos-ensino-superior",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · RIAEE",
    titulo:
      "Inclusão de acadêmicos com deficiência na educação superior: Uma revisão bibliográfica na perspectiva da teoria histórico-cultural",
    autores: "Kátia Maria de Moura Evêncio · Giovana Maria Belém Falcão",
    referencia:
      "Revista Ibero-Americana de Estudos em Educação (UNESP) · v. 17, n. 3",
    url: "https://periodicos.fclar.unesp.br/iberoamericana/article/view/16053",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-lugar-educacao-inclusiva-pemo",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Rev. Pemo",
    titulo:
      "O lugar da educação inclusiva na formação continuada: ações no contexto brasileiro",
    autores:
      "Vívian Almada Dutra Salmito · Rafaela de Oliveira Falcão Freitas · Giovana Maria Belém Falcão",
    referencia:
      "Práticas Educativas, Memórias e Oralidades - Rev. Pemo (UECE) · v. 4",
    url: "https://revistas.uece.br/index.php/revpemo/article/view/9282",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-educacao-especial-inclusiva-fortaleza",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Cadernos do GPOSSHE",
    titulo:
      "Educação Especial Inclusiva: um estudo com professores da Educação Básica de Fortaleza",
    autores:
      "Samily Oliveira Maia · Lyanna Lourdes Lima Leal · Evanila Abreu de Oliveira",
    referencia: "Cadernos do GPOSSHE On-line (UECE) · v. 10, n. 3",
    url: "https://revistas.uece.br/index.php/CadernosdoGPOSSHE/article/view/19065",
    linkLabel: "Ler artigo completo",
  },
  {
    id: "artigo-formacao-inicial-grupo-estudos-rpge",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · RPGE",
    titulo:
      "Formação inicial de professores e grupo de estudos: Concepções de acadêmicos para uma educação inclusiva",
    autores:
      "Ana Cristina Silva Soares · Romária de Menezes do Nascimento · Giovana Maria Belém Falcão",
    referencia:
      "Revista on line de Política e Gestão Educacional (UNESP) · v. 27, n. esp. 1, 2023",
    url: "https://periodicos.fclar.unesp.br/rpge/pt_BR/article/download/17931/15946?inline=1",
    linkLabel: "Abrir artigo (PDF)",
  },
  {
    id: "artigo-bnc-formacao-teias",
    categoria: "artigos",
    tipoLabel: "Artigo em periódico · Revista Teias",
    titulo:
      "BNC-Formação e Educação Especial: apagamentos e retrocessos na perspectiva inclusiva",
    autores:
      "Adelaide de Sousa Oliveira Neta · Geandra Cláudia Silva Santos · Giovana Maria Belém Falcão",
    referencia:
      "Revista Teias (UERJ) · v. 24, n. 73, abr./jun. 2023 · DOI: 10.12957/teias.2023.74247",
    url: "https://e-publicacoes.uerj.br/index.php/revistateias/article/view/74247",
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
  {
    id: "dissertacao-romaria-nascimento-2021",
    categoria: "teses",
    tipoLabel: "Dissertação de Mestrado · UECE (2021)",
    titulo:
      "Significações sobre educação inclusiva: formação, práticas e trajetórias de professoras da rede pública municipal de Sobral/CE",
    autores: "Romária de Menezes do Nascimento",
    referencia: "Universidade Estadual do Ceará · Fortaleza, 2021 · 228 f.",
    url: "http://siduece.uece.br/siduece/trabalhoAcademicoPublico.jsf?id=101459",
    linkLabel: "Acessar dissertação",
  },
  {
    id: "dissertacao-thiago-solon-2023",
    categoria: "teses",
    tipoLabel: "Dissertação de Mestrado · UECE (2023)",
    titulo:
      "Formação Continuada de Professores do Atendimento Educacional Especializado: reverberações para o desenvolvimento profissional docente",
    autores: "Thiago Falcão Solon",
    referencia: "Universidade Estadual do Ceará · Fortaleza, 2023 · 233 f.",
    url: "http://siduece.uece.br/siduece/trabalhoAcademicoPublico.jsf?id=109652",
    linkLabel: "Acessar dissertação",
  },
  {
    id: "dissertacao-elivana-souza-2024",
    categoria: "teses",
    tipoLabel: "Dissertação de Mestrado · UECE (2024)",
    titulo:
      "Sentidos sobre a formação inicial da UECE/FECLI: o que dizem licenciandos com deficiência?",
    autores: "Elivana Vieira de Souza",
    referencia: "Universidade Estadual do Ceará · Fortaleza, 2024 · 160 f.",
    url: "http://siduece.uece.br/siduece/trabalhoAcademicoPublico.jsf?id=113878",
    linkLabel: "Acessar dissertação",
  },
  {
    id: "dissertacao-amanda-mendonca-2026",
    categoria: "teses",
    tipoLabel: "Dissertação de Mestrado · UECE (2026)",
    titulo:
      "Constituindo-se professor: narrativas de iniciantes em contexto da Educação Inclusiva no município de Sobral-CE",
    autores: "Amanda Costa Mendonça",
    referencia: "Universidade Estadual do Ceará · Fortaleza, 2026 · 147 f.",
    url: "http://siduece.uece.br/siduece/trabalhoAcademicoPublico.jsf?id=126265",
    linkLabel: "Acessar dissertação",
  },
  {
    id: "tese-genira-oliveira-2026",
    categoria: "teses",
    tipoLabel: "Tese de Doutorado · UECE (2026)",
    titulo:
      "“Você não sabe o quanto eu caminhei pra chegar até aqui”: Um estudo sobre a inclusão de estudantes com deficiência na pós-graduação stricto sensu da Universidade Estadual do Ceará",
    autores: "Genira Fonseca de Oliveira",
    referencia: "Universidade Estadual do Ceará · Fortaleza, 2026 · 212 f.",
    url: "http://siduece.uece.br/siduece/trabalhoAcademicoPublico.jsf?id=123651",
    linkLabel: "Acessar tese",
  },
  {
    id: "tese-vivian-salmito-2026",
    categoria: "teses",
    tipoLabel: "Tese de Doutorado · UECE (2026)",
    titulo:
      "Formação continuada na perspectiva inclusiva: sentidos produzidos por professores da rede municipal de Fortaleza-CE/Brasil",
    autores: "Vívian Almada Dutra Salmito",
    referencia: "Universidade Estadual do Ceará · Fortaleza, 2026 · 231 f.",
    url: "http://siduece.uece.br/siduece/trabalhoAcademicoPublico.jsf?id=126052",
    linkLabel: "Acessar tese",
  },
  {
    id: "tese-adelaide-oliveira-neta-2025",
    categoria: "teses",
    tipoLabel: "Tese de Doutorado · UECE (2025)",
    titulo:
      "Metamorfose, entre o eu e o outro: a constituição da identidade dos professores do atendimento educacional especializado",
    autores: "Adelaide de Sousa Oliveira Neta",
    referencia: "Universidade Estadual do Ceará · Fortaleza, 2025 · 252 f.",
    url: "http://siduece.uece.br/siduece/trabalhoAcademicoPublico.jsf?id=121447",
    linkLabel: "Acessar tese",
  },
];
