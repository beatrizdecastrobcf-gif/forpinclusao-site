export type ObservatorioEixo =
  | "educacao-especial"
  | "formacao-nacional"
  | "formacao-internacional";

export type ObservatorioPasta = {
  eixo: ObservatorioEixo;
  titulo: string;
  sigla: string;
  descricao: string;
  url: string;
};

export type ObservatorioDocumento = {
  id: string;
  eixo: ObservatorioEixo;
  titulo: string;
  tipo: string;
  ambito: string;
  ano?: string;
  descricao: string;
  arquivoNome: string;
  url: string;
};

export const OBSERVATORIO_PASTAS: ObservatorioPasta[] = [
  {
    eixo: "educacao-especial",
    titulo: "Educação Especial e Inclusiva",
    sigla: "Leis, decretos e normas",
    descricao:
      "Leis, decretos, portarias, resoluções, notas técnicas e manuais de Educação Especial no Brasil.",
    url: "https://drive.google.com/drive/folders/1MEp6Ue5WY5b4YxgNMMNKCgAaIbiVFUkq?usp=drive_link",
  },
  {
    eixo: "formacao-nacional",
    titulo: "Formação Docente (Brasil)",
    sigla: "LDB e Diretrizes Nacionais",
    descricao:
      "Lei nº 9.394 (LDB) e resoluções do CNE/CP com Diretrizes Curriculares Nacionais para a formação de professores.",
    url: "https://drive.google.com/drive/folders/11JhsuC5G8Wh82xYMJorDKnsJYgCZyd47?usp=drive_link",
  },
  {
    eixo: "formacao-internacional",
    titulo: "Formação Docente (Internacional)",
    sigla: "Marcos internacionais",
    descricao:
      "Declarações e convenções internacionais e normativas educacionais da Argentina e de Cabo Verde.",
    url: "https://drive.google.com/drive/folders/1vOsS9cQvmyLpgPIlig1k8TK3Zykt5f7m?usp=drive_link",
  },
];

// Lista em ordem cronológica decrescente (2026 → 1990) em todos os eixos e na aba "Todos".
export const OBSERVATORIO_DOCUMENTOS: ObservatorioDocumento[] = [
  {
    id: "obs-ee-portaria-mec-421-2026",
    eixo: "educacao-especial",
    titulo: "Portaria MEC nº 421, de 15 de maio de 2026",
    tipo: "Portaria",
    ambito: "Brasil · MEC",
    ano: "2026",
    descricao:
      "Regulamenta o Decreto nº 12.686/2025, dispondo sobre a Política Nacional de Educação Especial Inclusiva (PNEEI) e a Rede Nacional de Educação Especial Inclusiva (Reneei).",
    arquivoNome: "PORTARIA.pdf",
    url: "https://drive.google.com/file/d/1vftsDXkQO6a-oEIGEfX4ib8CJ8bzPYYc/view?usp=drive_web",
  },
  {
    id: "obs-ee-pne-lei-15388-2026",
    eixo: "educacao-especial",
    titulo: "Lei nº 15.388, de 14 de abril de 2026 — Plano Nacional de Educação (PNE)",
    tipo: "Lei Federal",
    ambito: "Brasil",
    ano: "2026",
    descricao: "Aprova o Plano Nacional de Educação (PNE).",
    arquivoNome: "PNE NOVO.pdf",
    url: "https://drive.google.com/file/d/1S9eoxSauerkjzEspHnbZYQC7xntjxpVl/view?usp=drive_web",
  },
  {
    id: "obs-ee-decreto-12686-2025",
    eixo: "educacao-especial",
    titulo: "Decreto nº 12.686, de 20 de outubro de 2025",
    tipo: "Decreto Federal",
    ambito: "Brasil",
    ano: "2025",
    descricao:
      "Institui a Política Nacional de Educação Especial Inclusiva e a Rede Nacional de Educação Especial Inclusiva (com alterações do Decreto nº 12.773/2025).",
    arquivoNome: "DECRETO_12686.pdf",
    url: "https://drive.google.com/file/d/1zVB67_BWZ4mzMc2P2qffEO1R6m10aeiZ/view?usp=drive_web",
  },
  {
    id: "obs-fi-cabo-verde-resolucao-98-2024",
    eixo: "formacao-internacional",
    titulo:
      "Resolução nº 98/2024 — Estratégia para Inclusão da Pessoa com Deficiência (EIPcD 2024–2030)",
    tipo: "Resolução · Boletim Oficial",
    ambito: "Cabo Verde",
    ano: "2024",
    descricao:
      "Boletim Oficial de Cabo Verde (I Série, nº 108, 11/11/2024) — Estratégia Nacional para Inclusão da Pessoa com Deficiência.",
    arquivoNome: "BO CABO VERDE_11-11-2024_108 - Estratégia Nacional.pdf",
    url: "https://drive.google.com/file/d/1khakxdN-umeoWpbQdDSMVb98mi-shSwX/view?usp=drive_web",
  },
  {
    id: "obs-fi-argentina-rcfe-476-24",
    eixo: "formacao-internacional",
    titulo:
      "Resolución CFE nº 476/24 — Lineamientos Curriculares Nacionales para la Formación Docente Inicial",
    tipo: "Resolución CFE",
    ambito: "Argentina",
    ano: "2024",
    descricao:
      "Lineamientos Curriculares Nacionales para la Formación Docente Inicial (Argentina, 28/08/2024).",
    arquivoNome: "RCFE_476-24.pdf",
    url: "https://drive.google.com/file/d/1wy8eLQeI2F86tM9WGE26KXUBIYS2eTGk/view?usp=drive_web",
  },
  {
    id: "obs-fn-res-cne-cp-04-2024",
    eixo: "formacao-nacional",
    titulo: "Resolução CNE/CP nº 4, de 29 de maio de 2024",
    tipo: "Resolução CNE/CP",
    ambito: "Brasil · CNE",
    ano: "2024",
    descricao:
      "Diretrizes Curriculares Nacionais para a Formação de Professores (Resolução CNE/CP nº 4/2024).",
    arquivoNome: "Res 2024.pdf",
    url: "https://drive.google.com/file/d/1fmN_iUhJp6-J3sc8gACPc6RyEUBJHkxe/view?usp=drive_web",
  },
  {
    id: "obs-ee-lei-14723-2023",
    eixo: "educacao-especial",
    titulo: "Lei nº 14.723, de 13 de novembro de 2023 (Lei de Cotas)",
    tipo: "Lei Federal",
    ambito: "Brasil",
    ano: "2023",
    descricao:
      "Altera a Lei nº 12.711/2012 para dispor sobre o programa especial de acesso às instituições federais de ensino superior e de ensino técnico de nível médio, incluindo pessoas com deficiência.",
    arquivoNome: "LEI-No-14.723-DE-13-DE-NOVEMBRO-DE-2023.pdf",
    url: "https://drive.google.com/file/d/1pk-4yup8U-mlUdJDln3Youed1RbMa8wh/view?usp=drive_web",
  },
  {
    id: "obs-fi-argentina-b1-c4",
    eixo: "formacao-internacional",
    titulo: "Marco legal: Entre educación y salud (2023)",
    tipo: "Marco Legal",
    ambito: "Argentina · Buenos Aires",
    ano: "2023",
    descricao:
      "Clase 4 (Bloque 1) da Especialização Docente de Nível Superior da DGCyE da Província de Buenos Aires (outubro de 2023).",
    arquivoNome: "ArgentinaB1_C4_Marco legal. Entre educación y salud.pdf",
    url: "https://drive.google.com/file/d/1T_0GagprVKcuo6UyChjqu_e-DBY8dslU/view?usp=drive_web",
  },
  {
    id: "obs-fi-argentina-b1-c3",
    eixo: "formacao-internacional",
    titulo:
      "Marco legal: Normativa y orientación ético-política en la que se inscribe la Educación Especial bonaerense (2023)",
    tipo: "Marco Legal",
    ambito: "Argentina · Buenos Aires",
    ano: "2023",
    descricao:
      "Clase 3 (Bloque 1) da Especialização Docente de Nível Superior da DGCyE da Província de Buenos Aires (2023).",
    arquivoNome:
      "Argentina B1_C3_Marco legal. Normativa y orientación ético-política en la que se inscribe la Educación Especial bonaerense.pdf",
    url: "https://drive.google.com/file/d/1MRENpcFAdxY5c7RqYZ14NvHQrVocvVm5/view?usp=drive_web",
  },
  {
    id: "obs-ee-lei-14191-2021",
    eixo: "educacao-especial",
    titulo: "Lei nº 14.191/2021",
    tipo: "Lei Federal",
    ambito: "Brasil",
    ano: "2021",
    descricao: "Arquivo legislativo Lei nº 14.191-2021 (Educação Especial).",
    arquivoNome: "Lei n° 14.191-2021.pdf",
    url: "https://drive.google.com/file/d/1VXZEUWwjNP5jC4OXMj5XnnrQqa9FoTC-/view?usp=drive_web",
  },
  {
    id: "obs-fn-res-cne-cp-01-2020",
    eixo: "formacao-nacional",
    titulo: "Resolução CNE/CP nº 1, de 27 de outubro de 2020",
    tipo: "Resolução CNE/CP",
    ambito: "Brasil · CNE",
    ano: "2020",
    descricao:
      "Diretrizes Curriculares Nacionais para a Formação de Professores (Resolução CNE/CP nº 1/2020).",
    arquivoNome: "Res 2020.pdf",
    url: "https://drive.google.com/file/d/1l1a10T3mPXGFK67UGJaPFkpRDLgxPZYy/view?usp=drive_web",
  },
  {
    id: "obs-ee-decreto-10502-2020",
    eixo: "educacao-especial",
    titulo: "Decreto nº 10.502, de 30 de setembro de 2020",
    tipo: "Decreto Federal",
    ambito: "Brasil",
    ano: "2020",
    descricao: "Arquivo normativo Decreto-10502-2020-09-30.pdf.",
    arquivoNome: "Decreto-10502-2020-09-30.pdf",
    url: "https://drive.google.com/file/d/1hCDEvLWgReOkfOcP5i-oZ7OADCXCWTmH/view?usp=drive_web",
  },
  {
    id: "obs-ee-lei-13977-2020",
    eixo: "educacao-especial",
    titulo: "Lei nº 13.977, de 8 de janeiro de 2020",
    tipo: "Lei Federal",
    ambito: "Brasil",
    ano: "2020",
    descricao: "Arquivo legislativo Lei nº 13.977, de 8 de janeiro de 2020.",
    arquivoNome: "LEI Nº 13.977_ DE 8 DE JANEIRO DE 2020.pdf",
    url: "https://drive.google.com/file/d/1txkj1chnzDNTGvgba8J9GL7xZi0cWJaY/view?usp=drive_web",
  },
  {
    id: "obs-fn-res-cne-cp-02-2019",
    eixo: "formacao-nacional",
    titulo: "Resolução CNE/CP nº 2, de 20 de dezembro de 2019",
    tipo: "Resolução CNE/CP",
    ambito: "Brasil · CNE",
    ano: "2019",
    descricao:
      "Diretrizes Nacionais para a Formação Inicial de Professores (Resolução CNE/CP nº 2/2019).",
    arquivoNome: "Diretrizes 2019.pdf",
    url: "https://drive.google.com/file/d/1ruGPYmW2_xnKL12dlzfc_f4xoaYhu5jq/view?usp=drive_web",
  },
  {
    id: "obs-ee-lbi",
    eixo: "educacao-especial",
    titulo:
      "Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146, de 6 de julho de 2015)",
    tipo: "Lei Federal",
    ambito: "Brasil",
    ano: "2015",
    descricao:
      "Institui a Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência), publicada em 2015.",
    arquivoNome: "lei_brasileira_inclusao__pessoa__deficiencia.pdf",
    url: "https://drive.google.com/file/d/1phkthVigNz1D72gR8350-A4O-il4cIRF/view?usp=drive_web",
  },
  {
    id: "obs-fn-res-cne-cp-02-2015",
    eixo: "formacao-nacional",
    titulo: "Resolução CNE/CP nº 2, de 1º de julho de 2015",
    tipo: "Resolução CNE/CP",
    ambito: "Brasil · CNE",
    ano: "2015",
    descricao:
      "Diretrizes Curriculares Nacionais para a Formação Inicial e Continuada (Resolução CNE/CP nº 2/2015).",
    arquivoNome: "Diretrizes 2015.pdf",
    url: "https://drive.google.com/file/d/1bDLOtJr5L9f7d01ifcVA3oj69VZFsrVG/view?usp=drive_web",
  },
  {
    id: "obs-fi-declaracao-incheon",
    eixo: "formacao-internacional",
    titulo: "Declaração de Incheon — Educação 2030 (2015)",
    tipo: "Declaração Internacional",
    ambito: "UNESCO · Internacional",
    ano: "2015",
    descricao:
      "Fórum Mundial de Educação 2015 (Incheon, Coreia do Sul, maio de 2015): rumo a uma educação de qualidade inclusiva e equitativa e à educação ao longo da vida para todos.",
    arquivoNome: "Declaração de Incheon.pdf",
    url: "https://drive.google.com/file/d/1FH0D-yzMj49WGITyGdDkCLcm5sbGW1OJ/view?usp=drive_web",
  },
  {
    id: "obs-ee-lei-12764-2012",
    eixo: "educacao-especial",
    titulo: "Lei nº 12.764/2012",
    tipo: "Lei Federal",
    ambito: "Brasil",
    ano: "2012",
    descricao: "Arquivo normativo Lei n° 12.764-2012.pdf.",
    arquivoNome: "Lei n° 12.764-2012.pdf",
    url: "https://drive.google.com/file/d/10pdAO3oYfrdg41kz-i9fwCerxGYLsEVb/view?usp=drive_web",
  },
  {
    id: "obs-ee-decreto-7611-2011",
    eixo: "educacao-especial",
    titulo: "Decreto nº 7.611, de 17 de novembro de 2011 (Norma atualizada)",
    tipo: "Decreto Federal",
    ambito: "Brasil",
    ano: "2011",
    descricao:
      "Arquivo normativo decreto-7611-17-novembro-2011-611788-normaatualizada-pe.doc.",
    arquivoNome:
      "decreto-7611-17-novembro-2011-611788-normaatualizada-pe.doc",
    url: "https://drive.google.com/file/d/1EMmXtUbxfI4O-nYFhDkDCQ9_CQg0qlr-/view?usp=drive_web",
  },
  {
    id: "obs-ee-manual-salas-recursos",
    eixo: "educacao-especial",
    titulo:
      "Manual de Orientação — Programa de Implantação de Salas de Recursos Multifuncionais (2010)",
    tipo: "Manual de Orientação",
    ambito: "Brasil · MEC/SEESP",
    ano: "2010",
    descricao:
      "Manual de Orientação do Programa de Implantação de Sala de Recursos Multifuncionais (MEC/SEESP, 2010).",
    arquivoNome:
      "manual_orientacao_programa_implantacao_salas_recursos_multifuncionais.pdf",
    url: "https://drive.google.com/file/d/14kFcZUa4XXBcSg-mXXIGuDdeuFP1ofdg/view?usp=drive_web",
  },
  {
    id: "obs-ee-nota-tecnica-19-2010",
    eixo: "educacao-especial",
    titulo: "Nota Técnica nº 19/2010 — MEC/SEESP/GAB (Profissionais de Apoio)",
    tipo: "Nota Técnica",
    ambito: "Brasil · MEC/SEESP",
    ano: "2010",
    descricao:
      "Orientação normativa sobre a atuação de profissionais de apoio na educação inclusiva.",
    arquivoNome: "NOTA TECNICA PROF. APOIO.pdf",
    url: "https://drive.google.com/file/d/1_3-Du5EmJE7W9kurxAvTFnkgHQktzQxz/view?usp=drive_web",
  },
  {
    id: "obs-ee-nota-tecnica-11-2010",
    eixo: "educacao-especial",
    titulo: "Nota Técnica nº 11/2010",
    tipo: "Nota Técnica",
    ambito: "Brasil",
    ano: "2010",
    descricao: "Arquivo normativo nota_tecnica_11_2010.pdf.",
    arquivoNome: "nota_tecnica_11_2010.pdf",
    url: "https://drive.google.com/file/d/1mbHksxUbwZgoBBNyXf4ZU-BeMZHCc9ef/view?usp=drive_web",
  },
  {
    id: "obs-ee-resolucao-cne-ceb-04-2009",
    eixo: "educacao-especial",
    titulo: "Resolução CNE/CEB nº 4, de 2 de outubro de 2009",
    tipo: "Resolução CNE/CEB",
    ambito: "Brasil · CNE",
    ano: "2009",
    descricao:
      "Diretrizes Operacionais para o Atendimento Educacional Especializado (AEE) na Educação Básica.",
    arquivoNome: "rceb004_09.pdf",
    url: "https://drive.google.com/file/d/14Gz1vtynVQVc4kjjOooNB9eac3pwJH1A/view?usp=drive_web",
  },
  {
    id: "obs-ee-decreto-6949-2009",
    eixo: "educacao-especial",
    titulo: "Decreto nº 6.949, de 25 de agosto de 2009",
    tipo: "Decreto Federal",
    ambito: "Brasil",
    ano: "2009",
    descricao:
      "Promulga a Convenção Internacional sobre os Direitos das Pessoas com Deficiência e seu Protocolo Facultativo.",
    arquivoNome: "Decreto n° 6.949-2009.pdf",
    url: "https://drive.google.com/file/d/1hWVinoUpp10aPEtmhayU5z0MnSiJQZSR/view?usp=drive_web",
  },
  {
    id: "obs-ee-politica-educacao-especial",
    eixo: "educacao-especial",
    titulo:
      "Política Nacional de Educação Especial na Perspectiva da Educação Inclusiva (2008)",
    tipo: "Política Pública",
    ambito: "Brasil · MEC",
    ano: "2008",
    descricao:
      "Documento elaborado pelo Grupo de Trabalho nomeado pela Portaria nº 555/2007, entregue ao Ministro da Educação em janeiro de 2008 (Brasília, 2008).",
    arquivoNome: "politicaeducespecial.pdf",
    url: "https://drive.google.com/file/d/165z-e-v7XX2VGXKq1QbYnV4uf6LtUqFi/view?usp=drive_web",
  },
  {
    id: "obs-fi-convencao-pessoas-deficiencia",
    eixo: "formacao-internacional",
    titulo: "Convenção sobre os Direitos das Pessoas com Deficiência (2007)",
    tipo: "Convenção Internacional",
    ambito: "ONU · Internacional",
    ano: "2007",
    descricao:
      "Convenção e Protocolo Facultativo assinados em Nova York em 30 de março de 2007; promulgados no Brasil pelo Decreto Legislativo nº 186/2008 e Decreto nº 6.949/2009 (4ª ed., SDH, 2011).",
    arquivoNome: "convencaopessoascomdeficienciapdf (1).pdf",
    url: "https://drive.google.com/file/d/1RXlz1fz-ehWd89Lzo-6eWe8F_hPlwMiK/view?usp=drive_web",
  },
  {
    id: "obs-fi-argentina-ley-26206",
    eixo: "formacao-internacional",
    titulo: "Ley nº 26.206 — Ley de Educación Nacional (2006)",
    tipo: "Ley Nacional",
    ambito: "Argentina",
    ano: "2006",
    descricao: "Ley N° 26.206 — Ley de Educación Nacional da República Argentina (2006).",
    arquivoNome: "ley-de-educ-nac-58ac89392ea4c.pdf",
    url: "https://drive.google.com/file/d/1UnyysZokrAGEyrWc1ye-yZKxSufKIGus/view?usp=drive_web",
  },
  {
    id: "obs-fn-res-cne-cp-01-2006-pedagogia",
    eixo: "formacao-nacional",
    titulo:
      "Resolução CNE/CP nº 1, de 15 de maio de 2006 — Diretrizes do Curso de Pedagogia",
    tipo: "Resolução CNE/CP",
    ambito: "Brasil · CNE",
    ano: "2006",
    descricao:
      "Diretrizes Curriculares Nacionais para o Curso de Graduação em Pedagogia.",
    arquivoNome: "Diretrizes Curso de Pedagogia.pdf",
    url: "https://drive.google.com/file/d/1-fsneh6_D7r5K842JX2JRoukVjLle_ir/view?usp=drive_web",
  },
  {
    id: "obs-ee-grafia-braille",
    eixo: "educacao-especial",
    titulo: "Grafia Braille para a Língua Portuguesa (2ª edição, 2006)",
    tipo: "Referência Técnica",
    ambito: "Brasil · MEC/SEESP",
    ano: "2006",
    descricao:
      "Normas de grafia Braille para a língua portuguesa (MEC/SEESP, Brasília, 2ª ed., 2006, 106 páginas; aprovada pela Portaria nº 2.678/2002).",
    arquivoNome: "grafiaport.pdf",
    url: "https://drive.google.com/file/d/1YrQAmRyLbwtc3YMuYwo39hssrNzrqemQ/view?usp=drive_web",
  },
  {
    id: "obs-ee-lei-10436-2002",
    eixo: "educacao-especial",
    titulo: "Lei nº 10.436, de 24 de abril de 2002",
    tipo: "Lei Federal",
    ambito: "Brasil",
    ano: "2002",
    descricao: "Arquivo normativo Lei n° 10.436-2002.pdf.",
    arquivoNome: "Lei n° 10.436-2002.pdf",
    url: "https://drive.google.com/file/d/17zCl-4wkRkIANBOA1g3lXVWTc9UqAZgb/view?usp=drive_web",
  },
  {
    id: "obs-fn-res-cne-cp-01-2002",
    eixo: "formacao-nacional",
    titulo: "Resolução CNE/CP nº 1, de 18 de fevereiro de 2002",
    tipo: "Resolução CNE/CP",
    ambito: "Brasil · CNE",
    ano: "2002",
    descricao:
      "Diretrizes Curriculares Nacionais para a Formação de Professores (Resolução CNE/CP 1/2002).",
    arquivoNome: "Diretrizes 2002.pdf",
    url: "https://drive.google.com/file/d/1nr6GZKjbbR-ZJOmW0QzJn_kQzXFAvhjT/view?usp=drive_web",
  },
  {
    id: "obs-fi-oea-guatemala-2001",
    eixo: "formacao-internacional",
    titulo:
      "Convenção da Organização dos Estados Americanos da Guatemala (Decreto nº 3.956/2001 e Projeto AG/doc. 3826/99)",
    tipo: "Convenção / Decreto",
    ambito: "OEA · Brasil",
    ano: "2001",
    descricao:
      "Documento reunindo o Decreto nº 3.956/2001 e o Projeto de Resolução OEA AG/doc. 3826/99 sobre a Convenção da Guatemala.",
    arquivoNome: "Convenção da Organização dos Estados Americanos de Guatemala (1).pdf",
    url: "https://drive.google.com/file/d/1C9VOYVAPya38IzeXHsrMF1dpDfDnxzBG/view?usp=drive_web",
  },
  {
    id: "obs-ee-decreto-3956-2001",
    eixo: "educacao-especial",
    titulo: "Decreto nº 3.956, de 8 de outubro de 2001 (Convenção da Guatemala)",
    tipo: "Decreto Federal",
    ambito: "Brasil",
    ano: "2001",
    descricao:
      "Promulga a Convenção Interamericana para a Eliminação de Todas as Formas de Discriminação contra as Pessoas Portadoras de Deficiência.",
    arquivoNome: "2001_outubro_decreto.pdf",
    url: "https://drive.google.com/file/d/1ftORdHNOdYtei5UmXYav6p1xCODWRjwN/view?usp=drive_web",
  },
  {
    id: "obs-ee-diretrizes-mec-seesp-2001",
    eixo: "educacao-especial",
    titulo:
      "Diretrizes Curriculares para a Educação Especial na Educação Básica (MEC/SEESP, 2001)",
    tipo: "Diretrizes · MEC/SEESP",
    ambito: "Brasil · MEC",
    ano: "2001",
    descricao:
      "Arquivo 2001_MEC_SEESP_Diretrizes_curriculares_educacao_especial_basica.pdf.",
    arquivoNome:
      "2001_MEC_SEESP_Diretrizes_curriculares_educacao_especial_basica.pdf",
    url: "https://drive.google.com/file/d/1RZcDBpHnRbi0gYUAS2VOdDxGVXJO1ql_/view?usp=drive_web",
  },
  {
    id: "obs-fi-declaracao-montreal",
    eixo: "formacao-internacional",
    titulo: "Declaração Internacional de Montreal sobre Inclusão (2001)",
    tipo: "Declaração Internacional",
    ambito: "Internacional",
    ano: "2001",
    descricao:
      "Aprovada em 5 de junho de 2001 pelo Congresso Internacional “Sociedade Inclusiva” (Montreal, Canadá), com tradução de Romeu Kazumi Sassaki.",
    arquivoNome: "Declaração Internacional de Montreal sobre Inclusão (1).pdf",
    url: "https://drive.google.com/file/d/1-KdAQ0Z86rVB0oYDx9G2_0w8eV_FvRXR/view?usp=drive_web",
  },
  {
    id: "obs-fi-declaracao-dakar",
    eixo: "formacao-internacional",
    titulo: "Declaração de Dakar — Educação para Todos (2000)",
    tipo: "Declaração Internacional",
    ambito: "Internacional",
    ano: "2000",
    descricao:
      "Texto adotado pela Cúpula Mundial de Educação em Dakar, Senegal, de 26 a 28 de abril de 2000.",
    arquivoNome: "DEC DAKAR.pdf",
    url: "https://drive.google.com/file/d/1vwTCoVn93DrA92C9lYTE-9Tm74bJfrqX/view?usp=drive_web",
  },
  {
    id: "obs-fi-convencao-guatemala-1999",
    eixo: "formacao-internacional",
    titulo: "Convenção da Guatemala (28 de maio de 1999)",
    tipo: "Convenção Internacional",
    ambito: "OEA · Internacional",
    ano: "1999",
    descricao: "Texto da Convenção da Guatemala (28/05/1999).",
    arquivoNome: "CONVENÇÃO DA GUATEMALA 1999.pdf",
    url: "https://drive.google.com/file/d/1nT8ZP7XV5asT77svC6P6R7JbuO_00k-1/view?usp=drive_web",
  },
  {
    id: "obs-fn-ldb-9394",
    eixo: "formacao-nacional",
    titulo: "Lei de Diretrizes e Bases da Educação Nacional (Lei nº 9.394, de 20 de dezembro de 1996)",
    tipo: "Lei Federal",
    ambito: "Brasil",
    ano: "1996",
    descricao:
      "Estabelece as diretrizes e bases da educação nacional (LDB — Lei nº 9.394/1996).",
    arquivoNome: "lei9394_ldbn1.pdf",
    url: "https://drive.google.com/file/d/1jMXv8shzicibyVt_XyyrFAPx8zUvJuNb/view?usp=drive_web",
  },
  {
    id: "obs-fi-declaracao-salamanca",
    eixo: "formacao-internacional",
    titulo: "Declaração de Salamanca (1994)",
    tipo: "Declaração Internacional",
    ambito: "Internacional",
    ano: "1994",
    descricao:
      "Declaração de Salamanca sobre Princípios, Políticas e Práticas na Área das Necessidades Educativas Especiais (Salamanca, Espanha, 7 a 10 de junho de 1994).",
    arquivoNome: "DECLARAÇÃO DE SALAMANCA (1).pdf",
    url: "https://drive.google.com/file/d/1n6av2ft-SxuvcOmX08uZIkfxaA3fDrpu/view?usp=drive_web",
  },
  {
    id: "obs-fi-declaracao-jomtien-1990",
    eixo: "formacao-internacional",
    titulo: "Declaração Mundial sobre Educação para Todos (Jomtien, março de 1990)",
    tipo: "Declaração Internacional",
    ambito: "Internacional",
    ano: "1990",
    descricao:
      "Declaração Mundial sobre Educação para Todos, aprovada na Conferência de Jomtien (março de 1990).",
    arquivoNome:
      "Declaracao_mundial_sobre_educacao_para_todos_de_marco_de_1990 JOMTINEN.pdf",
    url: "https://drive.google.com/file/d/1jAoONhuIfs4bvRQmq1Cch2LMRU3O7uKr/view?usp=drive_web",
  },
];
