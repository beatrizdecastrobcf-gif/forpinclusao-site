export interface Noticia {
  id: string;
  categoria: string;
  data: string;
  local: string;
  titulo: string;
  resumo: string;
  descricao: string;
  imagem: string;
  imagemAlt: string;
  imagemWidth: number;
  imagemHeight: number;
}

export const NOTICIAS: Noticia[] = [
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
