export type IntegranteCategoria = "pesquisadores" | "pos-graduacao";
export type IntegranteRede = "brasil" | "internacional";

export interface Integrante {
  id: string;
  nome: string;
  iniciais: string;
  titulacao: string;
  instituicao: string;
  categoria: IntegranteCategoria;
  rede: IntegranteRede;
  bio: string;
  email?: string;
  lattes?: string;
}

export const INTEGRANTES: Integrante[] = [
  {
    id: "giovana-falcao",
    nome: "Giovana Maria Belém Falcão",
    iniciais: "GF",
    titulacao: "Doutora em Educação",
    instituicao: "UECE · Grupo EDUCAS",
    categoria: "pesquisadores",
    rede: "brasil",
    bio: "Doutora em Educação pela Universidade Estadual do Ceará (UECE). Integrante do Grupo de Pesquisa Educação, Cultura Escolar e Sociedade (EDUCAS). Interesses de pesquisa: Formação de Professores, Identidade Docente e Educação Inclusiva.",
    email: "giovana.falcao@uece.br",
    lattes: "http://lattes.cnpq.br/4445200634509031",
  },
  {
    id: "diego-rodrigues",
    nome: "Diego Adaylano Monteiro Rodrigues",
    iniciais: "DR",
    titulacao: "Doutor e Pós-doutor",
    instituicao: "UFC · UFPR · GEPENCI",
    categoria: "pesquisadores",
    rede: "brasil",
    bio: "Doutorado em Educação Brasileira pela Universidade Federal do Ceará (UFC) e Pós-doutorado em Educação em Ciências e Matemática (UFPR). Grupo de Estudos e Pesquisa em Ensino de Ciências (GEPENCI). Pesquisa formação docente, currículo e narrativas de professores de Ciências/Biologia, políticas curriculares, alfabetização científica, Educação CTS, educação ambiental e negacionismo científico.",
    email: "diego.adaylano@uece.br",
    lattes: "http://lattes.cnpq.br/4211835607569276",
  },
  {
    id: "geandra-santos",
    nome: "Geandra Cláudia Silva Santos",
    iniciais: "GS",
    titulacao: "Doutora e Pós-doutora",
    instituicao: "UnB · UFMS · Grupo EDUCAS",
    categoria: "pesquisadores",
    rede: "brasil",
    bio: "Doutorado em Educação pela Universidade de Brasília (UnB) e Pós-doutorado em Educação pela Universidade Federal de Mato Grosso do Sul (UFMS). Grupo de Pesquisa: Educação, Cultura Escolar e Sociedade (EDUCAS). Interesses de pesquisa: Educação especial, educação inclusiva, ensino-aprendizagem, formação e atuação de professores.",
    email: "geandra.santos@uece.br",
    lattes: "http://lattes.cnpq.br/9916149503779411",
  },
  {
    id: "juliana-santana",
    nome: "Juliana Silva Santana",
    iniciais: "JS",
    titulacao: "Doutora e Mestra em Educação",
    instituicao: "UECE · UFC · Coletivo Mapinduzi",
    categoria: "pesquisadores",
    rede: "brasil",
    bio: "Doutora e Mestra em Educação Brasileira pela Universidade Federal do Ceará (UFC). Professora adjunta do curso de Pedagogia da Universidade Estadual do Ceará (UECE). Especialista em Educação Inclusiva, Psicopedagogia e Psicomotricidade (UECE). Coordenadora do Coletivo Mapinduzi (CED/UECE). Interesses: educação inclusiva, relações étnico-raciais, gênero e diversidade.",
    email: "juliana.santana@uece.br",
    lattes: "http://lattes.cnpq.br/7218143551127362",
  },
  {
    id: "adelaide-neta",
    nome: "Adelaide de Sousa Oliveira Neta",
    iniciais: "AN",
    titulacao: "Doutora em Educação",
    instituicao: "UECE · UFC · CREACE",
    categoria: "pesquisadores",
    rede: "brasil",
    bio: "Doutora em Educação pela Universidade Estadual do Ceará (UECE) e Mestra em Educação pela Universidade Federal do Ceará (UFC). Especialista em Educação Inclusiva e Atendimento Educacional Especializado. Formadora de professores no CREACE e integrante do grupo de pesquisa FORPInclusão.",
    email: "adelaideoliveira1975@gmail.com",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/2306541032452849",
  },
  {
    id: "florenco-varela",
    nome: "Florenço Mendes Varela",
    iniciais: "FV",
    titulacao: "Doutor em Educação",
    instituicao: "Cabo Verde · Liderança Educacional",
    categoria: "pesquisadores",
    rede: "internacional",
    bio: "Doutor em Educação, com especialização em Liderança Educacional (Portugal), e Mestre em Ciências da Educação pela França. Professor aposentado da Universidade de Cabo Verde e Vice-diretor da Escola Universitária Católica de Cabo Verde. Atua nas áreas de formação docente, engenharia da formação e educação de adultos.",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/6011101682611114",
  },
  {
    id: "tarcileide-bezerra",
    nome: "Tarcileide Maria Costa Bezerra",
    iniciais: "TB",
    titulacao: "Doutora em Educação",
    instituicao: "UECE · UFRN · UFC",
    categoria: "pesquisadores",
    rede: "brasil",
    bio: "Doutora e Mestra em Educação pela UFRN e UFC, respectivamente, e graduada em Pedagogia pela UFC. Professora efetiva da Universidade Estadual do Ceará (UECE) e docente da Especialização em Educação Inclusiva (CED/UECE). Integrante do grupo FORPInclusão, atua em Educação Especial, Educação Infantil e Inclusão.",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/4912669764640422",
  },
  {
    id: "oruam-marichal",
    nome: "Oruam Cadex Marichal Guevara",
    iniciais: "OM",
    titulacao: "Doutor em Ciências da Educação",
    instituicao: "Univ. de Ciego de Ávila (Cuba)",
    categoria: "pesquisadores",
    rede: "internacional",
    bio: "Doutor em Ciências da Educação pela Universidade de Ciego de Ávila (Cuba) e Diretor de Relações Internacionais da Universidade de Ciego de Ávila. Atua nas áreas de formação docente e liderança educacional.",
    lattes:
      "https://busca-cv-lattes.cnpq.br/curriculo/5579201714751282#formacao",
  },
  {
    id: "evanila-oliveira",
    nome: "Evanila Abreu de Oliveira",
    iniciais: "EO",
    titulacao: "Doutoranda e Mestra em Educação",
    instituicao: "UECE · Rede Municipal de Eusébio-CE",
    categoria: "pos-graduacao",
    rede: "brasil",
    bio: "Doutoranda e Mestra em Educação pela Universidade Estadual do Ceará (UECE). Especialista em Formação de Professores e Língua Portuguesa e graduada em Pedagogia pela UECE. Professora efetiva da rede municipal de Eusébio-CE. Integrante dos grupos EDUCAS e FORPInclusão, atua na formação de professores e educação inclusiva.",
    email: "evanila.oliveira@aluno.uece.br",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/8607613214813101",
  },
  {
    id: "romaria-nascimento",
    nome: "Romaria de Menezes do Nascimento",
    iniciais: "RN",
    titulacao: "Doutoranda e Mestra em Educação",
    instituicao: "UECE · UVA · Rede Municipal de Sobral",
    categoria: "pos-graduacao",
    rede: "brasil",
    bio: "Doutoranda e Mestra em Educação pela Universidade Estadual do Ceará (UECE). Graduada em Pedagogia pela UVA e especialista em Psicopedagogia e Educação Especial. Professora da rede municipal de Sobral e do curso de Pedagogia da UVA. Integrante do grupo FORPInclusão, atua em Educação Especial, acessibilidade e formação de professores.",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/2512522649962067",
  },
  {
    id: "thiago-solon",
    nome: "Thiago Falcão Solon",
    iniciais: "TS",
    titulacao: "Doutorando e Mestre em Educação",
    instituicao: "UECE · Caucaia-CE",
    categoria: "pos-graduacao",
    rede: "brasil",
    bio: "Doutorando e Mestre em Educação pela Universidade Estadual do Ceará (UECE). Especialista em Gestão Escolar e Coordenação Pedagógica e graduado em Pedagogia pela UECE. Professor efetivo da rede municipal de Caucaia (CE) e técnico pedagógico do Núcleo de Educação Especial de Caucaia. Integrante dos grupos FORPInclusão e EDUCAS, atua em Educação Especial, inclusão e formação de professores.",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/0988309741411601",
  },
  {
    id: "hanna-othon",
    nome: "Hanna Helena Gadelha de Souza Othon",
    iniciais: "HO",
    titulacao: "Mestranda em Educação",
    instituicao: "UECE · TJCE",
    categoria: "pos-graduacao",
    rede: "brasil",
    bio: "Mestranda em Educação pela Universidade Estadual do Ceará (UECE) e graduada pela UECE. Estagiária de pós-graduação no Tribunal de Justiça do Estado do Ceará (TJCE). Atuou em projetos de extensão e iniciação científica nas áreas de saúde mental, natureza e ecopsicologia.",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/4011330088025478",
  },
];
