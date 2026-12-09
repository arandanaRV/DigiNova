const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("open"));
  });
}

// Frases que cambian automáticamente
const phrases = [
  "¿Te gustaría emprender tu negocio?",
  "Tu idea ahora puede ser realidad.",
  "El camino al mañana impulsado por tu emprendimiento."
];
const rotatingText = document.getElementById("rotatingText");
const dots = document.querySelectorAll("#textDots button");
let phraseIndex = 0;

function showPhrase(index) {
  if (!rotatingText || phrases.length === 0) return;
  phraseIndex = (index + phrases.length) % phrases.length;
  rotatingText.textContent = phrases[phraseIndex];
  dots.forEach((dot, i) => dot.classList.toggle("active", i === phraseIndex));
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showPhrase(index));
});

showPhrase(0);

setInterval(() => {
  showPhrase(phraseIndex + 1);
}, 4000);

// Galería de 5 imágenes con flechas
const photos = [
  { src: "imagen1.jpeg", number: "01", title: "Ideas en acción" },
  { src: "imagen2.jpeg", number: "02", title: "Innovación digital" },
  { src: "imagen3.jpg", number: "03", title: "Estrategia y crecimiento" },
  { src: "imagen4.jpeg", number: "04", title: "Trabajo en equipo" },
  { src: "imagen5.jpg", number: "05", title: "Futuro empresarial" }
];

const photoCount = document.getElementById("photoCount");
const photoSlideImg = document.getElementById("photoSlideImg");
const photoSlideNumber = document.getElementById("photoSlideNumber");
const photoSlideTitle = document.getElementById("photoSlideTitle");
const prevPhotoBtn = document.getElementById("prevPhoto");
const nextPhotoBtn = document.getElementById("nextPhoto");
let photoIndex = 0;

function showPhoto(index) {
  if (photos.length === 0) return;
  photoIndex = (index + photos.length) % photos.length;
  const current = photos[photoIndex];
  const totalFormatted = String(photos.length).padStart(2, "0");

  if (photoCount) photoCount.textContent = `${current.number} / ${totalFormatted}`;
  if (photoSlideImg) {
    photoSlideImg.src = current.src;
    photoSlideImg.alt = current.title;
  }
  if (photoSlideNumber) photoSlideNumber.textContent = current.number;
  if (photoSlideTitle) photoSlideTitle.textContent = current.title;
}

if (prevPhotoBtn) {
  prevPhotoBtn.addEventListener("click", () => showPhoto(photoIndex - 1));
}
if (nextPhotoBtn) {
  nextPhotoBtn.addEventListener("click", () => showPhoto(photoIndex + 1));
}

showPhoto(0);

// --- Navegación hacia el apartado separado de Comunidad (#foro-comunidad) ---
const mainContent = document.getElementById("mainContent");
const communityPage = document.getElementById("foro-comunidad");
const openCommunityLinks = document.querySelectorAll("[data-open-community]");
const navHomeLinks = document.querySelectorAll("[data-nav-home]");
const backToHomeBtn = document.getElementById("backToHomeBtn");

function openCommunityView() {
  if (mainContent) mainContent.hidden = true;
  if (communityPage) communityPage.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeCommunityView() {
  if (communityPage) communityPage.hidden = true;
  if (mainContent) mainContent.hidden = false;
}

openCommunityLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    history.pushState(null, "", "#foro-comunidad");
    openCommunityView();
  });
});

navHomeLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      closeCommunityView();
      if (href === "#contacto") {
        e.preventDefault();
        const target = document.getElementById("contacto") || document.getElementById("noticias");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

if (backToHomeBtn) {
  backToHomeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    history.pushState(null, "", "#inicio");
    closeCommunityView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

window.addEventListener("hashchange", () => {
  if (window.location.hash === "#foro-comunidad") {
    openCommunityView();
  } else {
    closeCommunityView();
  }
});

if (window.location.hash === "#foro-comunidad") {
  openCommunityView();
}

// --- Configuración de Comunidad en la Nube (Giscus) al subir la página ---
const GISCUS_CONFIG = {
  enabled: false,
  repo: "TU_USUARIO/TU_REPOSITORIO",
  repoId: "TU_REPO_ID",
  category: "General",
  categoryId: "TU_CATEGORY_ID"
};

const liveCloudForum = document.getElementById("liveCloudForum");
const localInteractiveForum = document.getElementById("localInteractiveForum");

if (GISCUS_CONFIG.enabled && liveCloudForum) {
  if (localInteractiveForum) localInteractiveForum.style.display = "none";
  const giscusScript = document.createElement("script");
  giscusScript.src = "https://giscus.app/client.js";
  giscusScript.setAttribute("data-repo", GISCUS_CONFIG.repo);
  giscusScript.setAttribute("data-repo-id", GISCUS_CONFIG.repoId);
  giscusScript.setAttribute("data-category", GISCUS_CONFIG.category);
  giscusScript.setAttribute("data-category-id", GISCUS_CONFIG.categoryId);
  giscusScript.setAttribute("data-mapping", "specific");
  giscusScript.setAttribute("data-term", "Comunidad Negocios Digitales");
  giscusScript.setAttribute("data-strict", "0");
  giscusScript.setAttribute("data-reactions-enabled", "1");
  giscusScript.setAttribute("data-emit-metadata", "0");
  giscusScript.setAttribute("data-input-position", "top");
  giscusScript.setAttribute("data-theme", "light");
  giscusScript.setAttribute("data-lang", "es");
  giscusScript.crossOrigin = "anonymous";
  giscusScript.async = true;
  liveCloudForum.appendChild(giscusScript);
}

// --- Foro interactivo limpio (sin mensajes precargados falsos) ---
const FORUM_STORAGE_KEY = "codigo_foro_negocios_digitales_clean_v1";
let forumPosts = JSON.parse(localStorage.getItem(FORUM_STORAGE_KEY)) || [];

const forumForm = document.getElementById("forumForm");
const postAuthorInput = document.getElementById("postAuthor");
const postTitleInput = document.getElementById("postTitle");
const postContentInput = document.getElementById("postContent");
const forumFeed = document.getElementById("forumFeed");

function savePosts() {
  localStorage.setItem(FORUM_STORAGE_KEY, JSON.stringify(forumPosts));
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function renderForum() {
  if (!forumFeed) return;
  forumFeed.innerHTML = "";

  if (forumPosts.length === 0) {
    forumFeed.innerHTML = `<div class="forum-empty">Aún no hay mensajes publicados. ¡Sé el primero en iniciar una conversación sobre negocios digitales!</div>`;
    return;
  }

  forumPosts.forEach((post) => {
    const initial = post.author.trim().charAt(0).toUpperCase() || "U";
    const postEl = document.createElement("article");
    postEl.className = "forum-post";

    const repliesHTML = post.replies
      .map(
        (rep) => `
        <div class="reply-item">
          <div class="reply-meta">
            <strong>${escapeHTML(rep.author)}</strong>
            <span>${escapeHTML(rep.time)}</span>
          </div>
          <p>${escapeHTML(rep.text)}</p>
        </div>`
      )
      .join("");

    postEl.innerHTML = `
      <div class="post-top">
        <div class="post-author-info">
          <div class="post-avatar">${escapeHTML(initial)}</div>
          <div>
            <span class="post-author-name">${escapeHTML(post.author)}</span>
            <span class="post-time">${escapeHTML(post.time)}</span>
          </div>
        </div>
        <span class="post-tag">Negocios Digitales</span>
      </div>
      <h4 class="post-title">${escapeHTML(post.title)}</h4>
      <p class="post-body">${escapeHTML(post.content)}</p>
      <div class="post-actions">
        <button type="button" class="post-btn ${post.liked ? "liked" : ""}" data-like-id="${post.id}">
          👍 Me gusta (${post.likes})
        </button>
        <button type="button" class="post-btn" data-toggle-reply="${post.id}">
          💬 Responder (${post.replies.length})
        </button>
      </div>
      <div class="replies-box ${post.replies.length > 0 ? "open" : ""}" id="replies-${post.id}">
        <div class="reply-list">${repliesHTML}</div>
        <form class="reply-form" data-reply-form="${post.id}">
          <input type="text" name="replyAuthor" placeholder="Tu nombre" required maxlength="35">
          <input type="text" name="replyText" placeholder="Escribe una respuesta para interactuar..." required maxlength="350">
          <button type="submit" class="reply-submit">Enviar</button>
        </form>
      </div>
    `;

    forumFeed.appendChild(postEl);
  });
}

if (forumForm) {
  forumForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = postAuthorInput.value.trim();
    const title = postTitleInput.value.trim();
    const content = postContentInput.value.trim();
    if (!author || !title || !content) return;

    const newPost = {
      id: Date.now(),
      author,
      title,
      content,
      time: "Justo ahora",
      likes: 0,
      liked: false,
      replies: []
    };

    forumPosts.unshift(newPost);
    savePosts();
    renderForum();
    forumForm.reset();
  });
}

if (forumFeed) {
  forumFeed.addEventListener("click", (e) => {
    const likeBtn = e.target.closest("[data-like-id]");
    if (likeBtn) {
      const id = Number(likeBtn.getAttribute("data-like-id"));
      const post = forumPosts.find((p) => p.id === id);
      if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        savePosts();
        renderForum();
      }
      return;
    }

    const toggleBtn = e.target.closest("[data-toggle-reply]");
    if (toggleBtn) {
      const id = toggleBtn.getAttribute("data-toggle-reply");
      const box = document.getElementById(`replies-${id}`);
      if (box) {
        box.classList.toggle("open");
        const input = box.querySelector('input[name="replyAuthor"]');
        if (box.classList.contains("open") && input) input.focus();
      }
    }
  });

  forumFeed.addEventListener("submit", (e) => {
    const replyForm = e.target.closest("[data-reply-form]");
    if (!replyForm) return;
    e.preventDefault();

    const id = Number(replyForm.getAttribute("data-reply-form"));
    const post = forumPosts.find((p) => p.id === id);
    if (!post) return;

    const authorInput = replyForm.querySelector('input[name="replyAuthor"]');
    const textInput = replyForm.querySelector('input[name="replyText"]');
    const replyAuthor = authorInput.value.trim();
    const replyText = textInput.value.trim();

    if (!replyAuthor || !replyText) return;

    post.replies.push({
      author: replyAuthor,
      text: replyText,
      time: "Justo ahora"
    });

    savePosts();
    renderForum();
  });
}

renderForum();