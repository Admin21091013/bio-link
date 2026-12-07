// ============================================================================
// CONFIGURAÇÃO DO SEU BIO LINK
// Edite apenas os textos, links, imagens e cores abaixo!
// ============================================================================

const BIO_CONFIG = {
  // Nome exibido em destaque abaixo da foto (deixe "" para ocultar)
  nome: "Ayla Ribeiro",

  // Frase curta da bio (fica em letras maiúsculas, igual ao modelo)
  bio: "Daqui pra frente você vai se surpreender\ncom as coisas que eu faço 🔥",

  // Caminho ou URL da sua foto de perfil (quadrada ou retrato)
  // Dica: coloque suas imagens na pasta "assets/" e use "assets/perfil.jpg"
  fotoPerfil: "assets/perfil.jpg",

  // Caminho ou URL da foto de capa (horizontal/paisagem fica melhor no topo)
  fotoCapa: "assets/capa.avif",

  // Cores do tema (fiel ao print enviado, mas você pode trocar se quiser)
  tema: {
    fundo: "#5a433d",       // Marrom/taupe de fundo
    corBotao: "#d96b08",    // Laranja queimado dos botões
    corBotaoHover: "#ea7812",
    corTexto: "#ffffff",
  },

  // Ícones das redes sociais no rodapé (deixe [] para ocultar)
  // Opções de ícone prontas: "telegram", "instagram", "fatalfans", "tiktok", "whatsapp", "twitter", "youtube", "flame", "link"
  redesSociais: [
    {
      nome: "Telegram",
      icone: "telegram",
      url: "https://t.me/aylaribeirobot",
    },
    {
      nome: "Instagram",
      icone: "instagram",
      url: "https://instagram.com/aylaaribeiiro",
    },
    {
      nome: "FatalFans",
      icone: "fatalfans",
      url: "https://fatalfans.com/aylaribeiro",
    },
  ],

  // Botões principais em formato pílula
  links: [
    {
      titulo: "CONTEÚDO EXCLUSIVO 🌶️",
      url: "https://t.me/aylaribeirobot",
      // Você pode usar uma URL/caminho de imagem ("assets/thumb1.jpg")
      // OU usar um ícone pronto: "telegram", "instagram", "fatalfans", "whatsapp", "tiktok", "flame", "star"
      icone: "telegram",
      corFundoIcone: "#29a9eb",
      pulsar: true,
    },
    {
      titulo: "FatalFans 🔥",
      url: "https://fatalfans.com/aylaribeiro",
      imagem: "assets/perfil.jpg",
    },
    // Para adicionar mais botões, basta copiar um bloco { ... } acima e colar aqui!
  ],

  // Rodapé discreto (deixe texto vazio "" se não quiser mostrar nada)
  rodape: {
    texto: "",
    url: "",
  },
};
