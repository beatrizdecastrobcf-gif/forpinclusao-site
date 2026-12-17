export interface Noticia {
  id: string;
  categoria: string;
  data: string;
  local: string;
  titulo: string;
  resumo: string;
  descricao: string;
  paragrafos?: string[];
  imagem: string;
  imagemAlt: string;
  imagemWidth: number;
  imagemHeight: number;
}

// Lista em ordem cronológica decrescente (da notícia mais atual para a mais antiga).
export const NOTICIAS: Noticia[] = [
  {
    id: "segunda-etapa-buenos-aires-2026",
    categoria: "Missão de Pesquisa · CNPq nº 16/2024",
    data: "23 de novembro",
    local: "Buenos Aires, Argentina",
    titulo:
      "Equipe inicia segunda etapa das investigações em Buenos Aires",
    resumo:
      "Dra. Geandra Silva e as doutorandas Evanila Abreu e Suiane Machado iniciaram, em 23 de novembro, a segunda etapa das investigações em colaboração com a Dra. Giovana Falcão e a Dra. Adelaide Oliveira Neta.",
    descricao:
      "No dia 23 de novembro, em Buenos Aires, Argentina, a professora pesquisadora Dra. Geandra Silva e as doutorandas Evanila Abreu e Suiane Machado, integrantes da equipe de pesquisa “A formação inicial de professores(as) é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde” (CNPq nº 16/2024), iniciaram a segunda etapa das investigações, em colaboração com as pesquisadoras Dra. Giovana Falcão e Dra. Adelaide Oliveira Neta.",
    paragrafos: [
      "No dia 23 de novembro, em Buenos Aires, Argentina, a professora pesquisadora Dra. Geandra Silva e as doutorandas Evanila Abreu e Suiane Machado, integrantes da equipe de pesquisa “A formação inicial de professores(as) é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde” (CNPq nº 16/2024), iniciaram a segunda etapa das investigações, em colaboração com as pesquisadoras Dra. Giovana Falcão e Dra. Adelaide Oliveira Neta.",
      "Esse novo momento dá continuidade ao percurso investigativo, ampliando as possibilidades de diálogo, escuta e análise sobre os processos formativos de professores e suas relações com a perspectiva da educação inclusiva.",
      "A continuidade da pesquisa reafirma o compromisso da equipe com a produção de conhecimentos e com a reflexão crítica acerca dos desafios, das contradições e das possibilidades de construção de uma formação docente comprometida com a inclusão.",
    ],
    imagem: "/images/noticia-buenos-aires-nov23.jpg",
    imagemAlt:
      "Pesquisadoras da equipe FORPInclusão em Buenos Aires, Argentina, em encontro na Escola de Educação Especial Santa Cecilia, segurando materiais inclusivos e livro do grupo.",
    imagemWidth: 1024,
    imagemHeight: 768,
  },
  {
    id: "missao-pesquisa-argentina-2026",
    categoria: "Missão de Pesquisa · CNPq nº 16/2024",
    data: "Set – Dez 2026",
    local: "Argentina · UNLP",
    titulo:
      "Pesquisadores do FORPInclusão (PPGE/UECE) realizam missão de pesquisa na Argentina",
    resumo:
      "Com apoio do PPGE/UECE e do CNPq, a missão integra o projeto internacional entre Brasil, Argentina, Cuba e Cabo Verde, de setembro a dezembro de 2026.",
    descricao:
      "Pesquisadores do Programa de Pós-Graduação em Educação da Universidade Estadual do Ceará (PPGE/UECE), vinculados ao grupo de pesquisa FORPInclusão, realizam missão de pesquisa na Argentina, no período de setembro a dezembro de 2026. A iniciativa conta com o apoio do PPGE/UECE e do Conselho Nacional de Desenvolvimento Científico e Tecnológico (CNPq). A missão integra as atividades da pesquisa “A formação inicial de professores(as) é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde” (CNPq nº 16/2024), coordenada pela professora Dra. Giovana Maria Belém Falcão. A pesquisadora realiza estágio pós-doutoral na Universidade Nacional de La Plata (UNLP), sob a supervisão da professora Dra. Sofía Irene Thisted, membro permanente do Programa de Pós-Graduação da Faculdade de Humanidades e Ciências da Educação da instituição.",
    imagem: "/images/noticia-missao-argentina-2026.jpg",
    imagemAlt:
      "Pesquisadores do grupo FORPInclusão (PPGE/UECE) reunidos em auditório durante missão acadêmica na Argentina, com a Profa. Dra. Giovana Maria Belém Falcão segurando o livro Educar Hoy.",
    imagemWidth: 768,
    imagemHeight: 1024,
  },
  {
    id: "xxviii-epen-uece-2026",
    categoria: "Evento Científico · ANPEd Nordeste",
    data: "4 a 7 de agosto de 2026",
    local: "Fortaleza, CE · UECE",
    titulo:
      "FORPInclusão integra Comissão de Diversidade e Acessibilidade do XXVIII EPEN",
    resumo:
      "Grupo participou da Comissão de Diversidade, Acessibilidade e Ações Afirmativas da Reunião Científica Regional Nordeste da ANPEd, realizada na UECE.",
    descricao:
      "O grupo de pesquisa “Formação de Professores e Inclusão na Perspectiva da Psicologia Histórico-Cultural (FORPInclusão)” integrou a Comissão de Diversidade, Acessibilidade e Ações Afirmativas do XXVIII Encontro de Pesquisa Educacional do Nordeste (EPEN) – Reunião Científica Regional Nordeste da Associação Nacional de Pesquisa e Pós-Graduação em Educação (ANPEd), realizado nos dias 4, 5, 6 e 7 de agosto de 2026, na Universidade Estadual do Ceará. A participação da equipe reforçou o compromisso coletivo com práticas acadêmicas inclusivas, críticas e alinhadas aos princípios da democracia, da autonomia política e dos Objetivos do Desenvolvimento Sustentável (ODS), temática central desta edição.",
    imagem: "/images/noticia-xxviii-epen-2026.jpg",
    imagemAlt:
      "Integrantes da Comissão de Diversidade, Acessibilidade e Ações Afirmativas e do grupo FORPInclusão reunidos em frente ao painel do XXVIII EPEN na Universidade Estadual do Ceará (UECE).",
    imagemWidth: 1024,
    imagemHeight: 768,
  },
  {
    id: "pos-doutorado-argentina-giovana",
    categoria: "Pós-doutorado · Rede Internacional",
    data: "2026",
    local: "Argentina · Universidade de La Plata",
    titulo:
      "Pós-doutorado da Profa. Dra. Giovana Maria Belém Falcão na Argentina",
    resumo:
      "Coordenadora da pesquisa internacional do FORPInclusão realiza pós-doutorado na Universidade de La Plata, sob supervisão da Profa. Dra. Sofía Irene Thisted.",
    descricao:
      "A coordenadora da pesquisa “A formação inicial de professores(as) é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde”, Profa. Dra. Giovana Maria Belém Falcão, está realizando seu pós-doutorado na Universidade Nacional de La Plata (UNLP), na Argentina, tendo como supervisora a Profa. Dra. Sofía Irene Thisted, que integra o núcleo Argentina da pesquisa.",
    imagem: "/images/noticia-posdoc-argentina.jpg",
    imagemAlt:
      "Profa. Dra. Giovana Maria Belém Falcão durante atividades acadêmicas na Argentina, diante do letreiro da Facultad de Filosofía y Letras da Universidad de Buenos Aires (FILO:UBA).",
    imagemWidth: 460,
    imagemHeight: 1024,
  },
];
