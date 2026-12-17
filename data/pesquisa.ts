export type PesquisaPais = "Brasil" | "Argentina" | "Cuba" | "Cabo Verde";

export interface PesquisaIntegrante {
  id: string;
  nome: string;
  iniciais: string;
  papel?: string;
  instituicao: string;
  pais: PesquisaPais;
  perfilUrl: string;
  perfilTipo: "Currículo Lattes" | "ORCID";
}

export const PESQUISA_INFO = {
  chamada: "CNPq nº 16/2024 · Pesquisa Internacional",
  titulo:
    "A formação inicial de professores(as) é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde",
  descricao:
    "A proposta “A formação inicial de professores(as) é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde” articula experiências e estudos de pesquisadores(as) vinculados(as) às instituições de Educação Superior, integrados a grupos e redes de pesquisa, além de comporem cursos de graduação e programas de pós-graduação stricto sensu situados no Brasil, Argentina, Cuba e Cabo Verde. Dentre seus principais objetivos, almeja compreender a perspectiva da inclusão que permeia a formação inicial de professores(as), considerando as dimensões do currículo dos cursos de graduação, das políticas de formação e das práticas pedagógicas na Educação Superior, nas realidades brasileira, argentina, cubana e caboverdiana.",
  descricaoParagrafos: [
    "A proposta “A formação inicial de professores(as) é inclusiva?",
    "Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde” articula experiências e estudos de pesquisadores(as) vinculados(as) às instituições de Educação Superior, integrados a grupos e redes de pesquisa, além de comporem cursos de graduação e programas de pós-graduação stricto sensu situados no Brasil, Argentina, Cuba e Cabo Verde.",
    "Dentre seus principais objetivos, almeja compreender a perspectiva da inclusão que permeia a formação inicial de professores(as), considerando as dimensões do currículo dos cursos de graduação, das políticas de formação e das práticas pedagógicas na Educação Superior, nas realidades brasileira, argentina, cubana e caboverdiana.",
  ],
  paisesInstituicoes: [
    {
      pais: "Brasil",
      instituicoes:
        "Universidade Estadual do Ceará (UECE) e Universidade Federal do Rio Grande do Norte (UFRN)",
    },
    {
      pais: "Argentina",
      instituicoes:
        "Faculdade de Ciências Humanas e da Educação da Universidade Nacional de La Plata (FaHCE/UNLP)",
    },
    {
      pais: "Cuba",
      instituicoes:
        "Universidad de Ciego de Ávila Máximo Gómez Báez (UNICA)",
    },
    {
      pais: "Cabo Verde",
      instituicoes:
        "Universidade de Cabo Verde e Escola Universitária Católica de Cabo Verde (EUCatólica)",
    },
  ],
};

export const PESQUISA_INTEGRANTES: PesquisaIntegrante[] = [
  {
    id: "giovana-falcao",
    nome: "Giovana Maria Belém Falcão",
    iniciais: "GF",
    papel: "Coordenadora",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/4445200634509031",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "isabel-sabino",
    nome: "Isabel Maria Sabino de Farias",
    iniciais: "IF",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/4537311001790225",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "geandra-santos",
    nome: "Geandra Cláudia Silva Santos",
    iniciais: "GS",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/9916149503779411",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "diego-rodrigues",
    nome: "Diego Adaylano Monteiro Rodrigues",
    iniciais: "DR",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/4211835607569276",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "tania-franca",
    nome: "Tânia Maria de Souza França",
    iniciais: "TF",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "https://lattes.cnpq.br/8735366197079249",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "oruam-marichal",
    nome: "Oruam Cadex Marichal Guevara",
    iniciais: "OM",
    instituicao: "Universidad de Ciego de Ávila Máximo Gómez Báez (UNICA)",
    pais: "Cuba",
    perfilUrl: "http://lattes.cnpq.br/5579201714751282",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "yaersy-echevarria",
    nome: "Yaersy Díaz Echevarría",
    iniciais: "YE",
    instituicao: "Universidad de Ciego de Ávila Máximo Gómez Báez (UNICA)",
    pais: "Cuba",
    perfilUrl: "https://orcid.org/0000-0002-2722-3672",
    perfilTipo: "ORCID",
  },
  {
    id: "dianelly-hurtado",
    nome: "Dianelly Rodríguez Hurtado",
    iniciais: "DH",
    instituicao: "Universidad de Ciego de Ávila Máximo Gómez Báez (UNICA)",
    pais: "Cuba",
    perfilUrl: "http://lattes.cnpq.br/5238508228132238",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "florenco-varela",
    nome: "Florenço Mendes Varela",
    iniciais: "FV",
    instituicao: "Escola Universitária Católica de Cabo Verde (EUCatólica)",
    pais: "Cabo Verde",
    perfilUrl: "http://lattes.cnpq.br/6011101682611114",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "maria-estrela",
    nome: "Maria Miguel Estrela",
    iniciais: "ME",
    instituicao: "Universidade de Cabo Verde",
    pais: "Cabo Verde",
    perfilUrl: "https://lattes.cnpq.br/2152053854312313",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "maria-elena-martinez",
    nome: "María Elena Martínez",
    iniciais: "MM",
    instituicao:
      "Faculdade de Ciências Humanas e da Educação da Universidade Nacional de La Plata (FaHCE/UNLP)",
    pais: "Argentina",
    perfilUrl: "https://lattes.cnpq.br/0883849121649195",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "juliana-santana",
    nome: "Juliana Silva Santana",
    iniciais: "JS",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/7218143551127362",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "wanderson-silva",
    nome: "Wanderson Diogo Andrade da Silva",
    iniciais: "WS",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/9517476282566295",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "iure-gurgel",
    nome: "Iure Coutre Gurgel",
    iniciais: "IG",
    instituicao: "Universidade Federal do Rio Grande do Norte (UFRN)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/7432960914006618",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "rita-magalhaes",
    nome: "Rita de Cássia Barbosa Paiva Magalhães",
    iniciais: "RM",
    instituicao: "Universidade Federal do Rio Grande do Norte (UFRN)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/0351736925269307",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "adelaide-neta",
    nome: "Adelaide de Sousa Oliveira Neta",
    iniciais: "AN",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/2306541032452849",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "genira-oliveira",
    nome: "Genira Fonseca de Oliveira",
    iniciais: "GO",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/8264642802858827",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "denilson-aguiar",
    nome: "Denilson Fernandes de Aguiar",
    iniciais: "DA",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/1710999575886126",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "thiago-solon",
    nome: "Thiago Falcão Solon",
    iniciais: "TS",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "https://lattes.cnpq.br/0988309741411601",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "elielder-lima",
    nome: "Eliélder de Oliveira Lima",
    iniciais: "EL",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/3649427512741582",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "evanila-oliveira",
    nome: "Evanila Abreu de Oliveira",
    iniciais: "EO",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "https://busca-cv-lattes.cnpq.br/curriculo/8607613214813101",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "romaria-nascimento",
    nome: "Romária de Menezes do Nascimento",
    iniciais: "RN",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "https://busca-cv-lattes.cnpq.br/curriculo/2512522649962067",
    perfilTipo: "Currículo Lattes",
  },
  {
    id: "maria-maiara-patricio",
    nome: "Maria Maiara Sousa Patricio",
    iniciais: "MP",
    instituicao: "Universidade Estadual do Ceará (UECE)",
    pais: "Brasil",
    perfilUrl: "http://lattes.cnpq.br/5258395883831187",
    perfilTipo: "Currículo Lattes",
  },
];
