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
    id: "pos-doutorado-argentina-giovana",
    categoria: "Pós-doutorado · Rede Internacional",
    data: "2026",
    local: "Argentina · Universidade de La Plata",
    titulo:
      "Pós-doutorado da Profa. Dra. Giovana Maria Belém Falcão na Argentina",
    resumo:
      "Coordenadora da pesquisa internacional do FORPInclusão realiza pós-doutorado na Universidade de La Plata, sob supervisão da Profa. Dra. Sofia Thisted.",
    descricao:
      "A coordenadora da pesquisa “A formação inicial de professores(as) é inclusiva? Estudo e diálogo entre as realidades do Brasil, Argentina, Cuba e Cabo Verde”, Profa. Dra. Giovana Maria Belém Falcão, está realizando seu pós-doutorado na Universidade de La Plata, na Argentina, tendo como supervisora a Profa. Dra. Sofia Thisted, que integra o núcleo Argentina da pesquisa.",
    imagem: "/images/noticia-posdoc-argentina.jpg",
    imagemAlt:
      "Profa. Dra. Giovana Maria Belém Falcão durante atividades acadêmicas na Argentina, diante do letreiro da Facultad de Filosofía y Letras da Universidad de Buenos Aires (FILO:UBA).",
    imagemWidth: 460,
    imagemHeight: 1024,
  },
];
