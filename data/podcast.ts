export interface PodcastEpisode {
  id: string;
  numero: string;
  titulo: string;
  tema: string;
  lancamento?: string;
  sinopse: string;
  mediacao: string;
  participantes: string[];
  acessibilidade: string[];
  recursosAcessibilidade: string[];
  descricaoImagem: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  youtubeUrl?: string;
}

export const PODCAST_INFO = {
  sigla: "POD-DI",
  nome: "Podcast Diálogos Inclusivos",
  vinculo: "PPGE/UECE · Grupo de Pesquisa FORPInclusão",
  apresentacao:
    "Iniciativa vinculada ao Programa de Pós-Graduação em Educação da Universidade Estadual do Ceará (PPGE/UECE) que reúne episódios no YouTube aproximando inclusão, tecnologia e acessibilidade.",
  youtubeNome: "Podcast Diálogos Inclusivos – Grupo de Pesquisa FORPInclusão",
  instagramHandle: "@forpinclusao",
  instagramUrl: "https://www.instagram.com/forpinclusao/",
};

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: "episodio-01",
    numero: "Episódio 01",
    titulo: "Formação de Professores e Inclusão",
    tema: "Desafios, possibilidades e formação docente para uma educação inclusiva",
    lancamento: "01 de julho de 2026",
    sinopse:
      "Integra as ações da pesquisa “A formação inicial dos professores é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde”, promovendo uma reflexão sobre a construção de uma educação inclusiva.",
    mediacao: "Prof. Dr. Diego Adaylano Monteiro Rodrigues",
    participantes: [
      "Profa. Dra. Giovana Maria Belém Falcão",
      "Profa. Dra. Geandra Cláudia Silva Santos",
    ],
    acessibilidade: ["Libras", "Legendas YouTube"],
    recursosAcessibilidade: [
      "Interpretação em Língua Brasileira de Sinais (Libras) em janela no canto inferior direito",
      "Legendas disponíveis no YouTube",
    ],
    descricaoImagem:
      "Gravação em estúdio com iluminação em tons de azul, estante com livros e plantas decorativas. Participam a Profa. Dra. Giovana, a Profa. Dra. Geandra e o apresentador Prof. Dr. Diego, com janela de intérprete de Libras no canto inferior direito.",
    image: "/images/podcast-ep01.jpg",
    imageWidth: 819,
    imageHeight: 1024,
    youtubeUrl: "https://www.youtube.com/watch?v=7OL9dB06fr4",
  },
  {
    id: "episodio-02",
    numero: "Episódio 02",
    titulo:
      "Políticas, Currículos e Desafios da Formação Inicial para a Educação Inclusiva",
    tema: "Políticas públicas, currículos e formação inicial docente",
    sinopse:
      "Promove um diálogo sobre as políticas, os currículos e os desafios presentes na formação inicial de professores para a construção de uma educação inclusiva.",
    mediacao: "Prof. Dr. Diego Adaylano Monteiro Rodrigues",
    participantes: [
      "Profa. Dra. Tânia Maria de Sousa França",
      "Prof. Me. Thiago Falcão Solon",
    ],
    acessibilidade: ["Legendas YouTube"],
    recursosAcessibilidade: ["Legendas disponibilizadas pela plataforma YouTube"],
    descricaoImagem:
      "Arte de divulgação do segundo episódio do POD-DI – Diálogos Inclusivos com o tema “Políticas, Currículos e Desafios da Formação Inicial para a Educação Inclusiva”, fotografias do apresentador Prof. Dr. Diego Rodrigues e dos convidados Profa. Dra. Tânia França e Prof. Me. Thiago Solon, além das logomarcas institucionais apoiadoras.",
    image: "/images/podcast-ep02.jpg",
    imageWidth: 819,
    imageHeight: 1024,
    youtubeUrl: "https://www.youtube.com/watch?v=2clEtzSrOBI",
  },
];

export interface PodcastReservedTab {
  id: string;
  numero: string;
  titulo: string;
  mensagem: string;
}

export const PODCAST_RESERVED_TABS: PodcastReservedTab[] = [
  {
    id: "episodio-03",
    numero: "Episódio 03",
    titulo: "Episódio 03 em breve",
    mensagem:
      "Espaço reservado para o terceiro episódio do Podcast: POD_Di - Diálogos Inclusivos.",
  },
];
