// Ícones SVG inline para não depender de bibliotecas externas
const ICONS = {
  telegramOutline: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21 3-7.5 18-4-7.5L2 9.5 21 3Z"/><path d="m9.5 13.5 6-6"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="12" rx="2"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/><circle cx="12" cy="14" r="1"/><path d="M12 15v2"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 4.6c.3-1.2-.8-2.2-1.9-1.7L2.6 9.8c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 1.7 5.3c.3 1 1.6 1.3 2.3.5l2.5-2.6 4.7 3.5c1 .7 2.4.2 2.7-1l.9-14.9zM8.5 13.1l9.2-5.8c.2-.1.4.2.2.4l-7.6 6.9-.3 3.3-1.5-4.8z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2m5.79 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.31-1.65-.61-2.91-1.25-4.8-4.18-4.95-4.37-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.26 1.63 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.15.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37Z"/></svg>`,
  twitter: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.47a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.47 7.64.47 7.64.47s5.93 0 7.64-.47a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.11V8.89L15.4 12 10 15.11z"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2c.2 2.4-.8 4.2-2.2 5.7-.9 1-1.8 2-1.8 3.5 0 1.2.7 2.2 1.7 2.7-.4-.8-.3-1.8.3-2.5.7-.8 1.8-1.4 2.1-2.5 1.4 1.1 2.4 2.8 2.4 4.8 0 3.3-2.7 6-6 6s-6-2.7-6-6c0-2.6 1.5-4.9 3.6-6.2C9.5 6.3 11.8 4.6 13.5 2z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`,
  fatalfans: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 10.5C9.8 6.5 4.5 4 3 7.5c-1.2 2.8 1.8 5.2 4.5 5.8-2.2.8-3.8 2.8-2.5 5 1.5 2.4 5.2.6 7-3.3 1.8 3.9 5.5 5.7 7 3.3 1.3-2.2-.3-4.2-2.5-5 2.7-.6 5.7-3 4.5-5.8-1.5-3.5-6.8-1-9 3z"/></svg>`,
  link: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.59 13.41c.41.39.41 1.03 0 1.42-.39.39-1.03.39-1.42 0a5.003 5.003 0 0 1 0-7.07l3.54-3.54a5.003 5.003 0 0 1 7.07 0 5.003 5.003 0 0 1 0 7.07l-1.49 1.49c.01-.82-.12-1.64-.4-2.42l.47-.48a2.982 2.982 0 0 0 0-4.24 2.982 2.982 0 0 0-4.24 0l-3.53 3.53a2.982 2.982 0 0 0 0 4.24zm2.82-4.24c.39-.39 1.03-.39 1.42 0a5.003 5.003 0 0 1 0 7.07l-3.54 3.54a5.003 5.003 0 0 1-7.07 0 5.003 5.003 0 0 1 0-7.07l1.49-1.49c-.01.82.12 1.64.4 2.42l-.47.48a2.982 2.982 0 0 0 0 4.24 2.982 2.982 0 0 0 4.24 0l3.53-3.53a2.982 2.982 0 0 0 0-4.24c-.41-.39-.41-1.03 0-1.42z"/></svg>`,
};

// Imagens SVG placeholder caso o usuário ainda não tenha colocado fotos próprias
const PLACEHOLDER_COVER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8b6960"/>
          <stop offset="100%" stop-color="#3c2a26"/>
        </linearGradient>
      </defs>
      <rect width="800" height="400" fill="url(#g)"/>
      <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="rgba(255,255,255,0.45)" font-family="sans-serif" font-size="22" font-weight="600">SUA FOTO DE CAPA AQUI</text>
    </svg>`
  );

const PLACEHOLDER_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#6b5049"/>
      <circle cx="100" cy="78" r="34" fill="rgba(255,255,255,0.7)"/>
      <path d="M40 175c6-35 30-52 60-52s54 17 60 52" fill="rgba(255,255,255,0.7)"/>
    </svg>`
  );

function applyTheme(tema) {
  if (!tema) return;
  const root = document.documentElement;
  if (tema.fundo) root.style.setProperty("--bg-color", tema.fundo);
  if (tema.corBotao) root.style.setProperty("--btn-color", tema.corBotao);
  if (tema.corBotaoHover) root.style.setProperty("--btn-hover", tema.corBotaoHover);
  if (tema.corTexto) root.style.setProperty("--text-color", tema.corTexto);
}

function renderPage() {
  if (typeof BIO_CONFIG === "undefined") return;

  applyTheme(BIO_CONFIG.tema);

  // Título da aba e perfil
  document.title = BIO_CONFIG.nome || "Bio Link";
  const nameEl = document.getElementById("profile-name");
  if (BIO_CONFIG.nome) {
    nameEl.textContent = BIO_CONFIG.nome;
    nameEl.style.display = "";
  } else {
    nameEl.textContent = "";
    nameEl.style.display = "none";
  }
  document.getElementById("profile-bio").textContent = BIO_CONFIG.bio || "";

  // Foto de capa
  const coverImg = document.getElementById("cover-image");
  coverImg.src = BIO_CONFIG.fotoCapa || PLACEHOLDER_COVER;
  coverImg.onerror = () => {
    coverImg.src = PLACEHOLDER_COVER;
  };

  const avatarImg = document.getElementById("avatar-image");
  if (avatarImg) {
    avatarImg.src = BIO_CONFIG.fotoPerfil || PLACEHOLDER_AVATAR;
    avatarImg.onerror = () => {
      avatarImg.src = PLACEHOLDER_AVATAR;
    };
  }

  // Redes sociais
  const socialRow = document.getElementById("social-row");
  socialRow.innerHTML = "";
  const redes = BIO_CONFIG.redesSociais || [];
  if (redes.length === 0) {
    socialRow.style.display = "none";
  } else {
    socialRow.style.display = "";
    redes.forEach((rede) => {
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = rede.url || "#";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = rede.nome || "";
      a.setAttribute("aria-label", rede.nome || "Rede social");
      a.innerHTML = ICONS[rede.icone] || ICONS.link;
      socialRow.appendChild(a);
    });
  }

  // Botões de link
  const linksContainer = document.getElementById("links-container");
  linksContainer.innerHTML = "";
  (BIO_CONFIG.links || []).forEach((item) => {
    const a = document.createElement("a");
    a.className = item.pulsar ? "link-pill pulse" : "link-pill";
    a.href = item.url || "#";
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const thumb = document.createElement("span");
    thumb.className = "link-thumb";
    if (item.corFundoIcone) {
      thumb.style.backgroundColor = item.corFundoIcone;
    }

    if (item.imagem) {
      const img = document.createElement("img");
      img.src = item.imagem;
      img.alt = item.titulo || "Link";
      thumb.appendChild(img);
    } else {
      thumb.innerHTML = ICONS[item.icone] || ICONS.link;
    }

    const title = document.createElement("span");
    title.className = "link-title";
    title.textContent = item.titulo || "";

    const text = document.createElement("span");
    text.className = "link-text";
    text.appendChild(title);
    if (item.descricao) {
      const description = document.createElement("span");
      description.className = "link-description";
      description.textContent = item.descricao;
      text.appendChild(description);
    }

    const arrow = document.createElement("span");
    arrow.className = "link-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>`;

    a.appendChild(thumb);
    a.appendChild(text);
    a.appendChild(arrow);
    linksContainer.appendChild(a);
  });

  // Rodapé opcional (mantém o #social-row dentro do rodapé)
  const footer = document.getElementById("bio-footer");
  const existingFooterLink = footer.querySelector(".footer-pill");
  if (existingFooterLink) existingFooterLink.remove();
  if (BIO_CONFIG.rodape && BIO_CONFIG.rodape.texto) {
    const link = document.createElement("a");
    link.className = "footer-pill";
    link.href = BIO_CONFIG.rodape.url || "#";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = BIO_CONFIG.rodape.texto;
    footer.appendChild(link);
  }
}

document.addEventListener("DOMContentLoaded", renderPage);
