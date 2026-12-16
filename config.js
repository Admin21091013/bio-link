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
  fotoCapa: "assets/capa-selfie.png",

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
      url: "https://t.me/aylaribeirobot?start=biolink_telegram_rodape&utm_source=telegram&utm_medium=biolink&utm_campaign=aylaribeiro&utm_content=rodape",
    },
    {
      nome: "Instagram",
      icone: "instagram",
      url: "https://instagram.com/aylaaribeiiro",
    },
  ],

  // Botões principais em formato pílula
  links: [
    {
      titulo: "VIP TELEGRAM",
      descricao: "Meu grupo exclusivo",
      url: "https://t.me/aylaribeirobot?start=biolink_telegram_vip&utm_source=telegram&utm_medium=biolink&utm_campaign=aylaribeiro&utm_content=vip_telegram",
      icone: "telegram",
      corFundoIcone: "#29a9eb",
    },
    {
      titulo: "MINHA PLATAFORMA VIP 🍒",
      descricao: "Feed, vídeos, packs e chat privado",
      url: "https://scallehot.vercel.app/aylaribeiro?utm_source=scallehot&utm_medium=biolink&utm_campaign=aylaribeiro&utm_content=plataforma_vip",
      imagem: "assets/modelo-praia.png",
      pulsar: true,
    },
    // Para adicionar mais botões, basta copiar um bloco { ... } acima e colar aqui!
  ],

  // Rodapé discreto (deixe texto vazio "" se não quiser mostrar nada)
  rodape: {
    texto: "",
    url: "",
  },
};
