const menu = document.querySelector(".mobile-nav");

menu.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  menu.open = false;
  const destination = document.querySelector(link.hash);
  if (destination) {
    destination.setAttribute("tabindex", "-1");
    destination.focus({ preventScroll: true });
  }
});

menu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let scrolling;

function updateScroll() {
  if (scrolling) {
    scrolling.destroy();
    scrolling = undefined;
  }
  if (!reducedMotion.matches && typeof Lenis === "function") {
    scrolling = new Lenis({ autoRaf: true, anchors: false });
  }
}

updateScroll();
reducedMotion.addEventListener("change", updateScroll);

const contactDialog = document.querySelector("#contact-dialog");
if (contactDialog?.showModal) {
  const bubble = document.querySelector(".floating-contact");
  const triggers = document.querySelectorAll('a[href^="https://wa.me/"]');
  const options = contactDialog.querySelector(".contact-options");
  const areas = [...document.querySelectorAll(".practice-card h3")].map(title => title.textContent.trim());

  const urgent = "Urgência — prisão em flagrante ou delegacia";
  for (const area of [urgent, ...areas, ""]) {
    const url = new URL(triggers[0].href);
    let message = "Olá, Welber! Tenho dúvidas e gostaria de uma orientação jurídica.";
    if (area === urgent) {
      message = "Olá, Welber! Preciso de orientação urgente sobre uma prisão em flagrante ou atendimento em delegacia.";
    } else if (area) {
      message = `Olá, Welber! Gostaria de orientação sobre ${area.toLowerCase()}.`;
    }
    url.searchParams.set("text", message);
    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = area || "Ainda tenho dúvidas";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(arrow);
    options.append(link);
  }

  bubble.hidden = false;
  for (const trigger of [bubble, ...triggers]) {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", contactDialog.id);
    trigger.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus({ preventScroll: true });
      }
      contactDialog.showModal();
      contactDialog.scrollTop = 0;
      scrolling?.stop();
    });
  }
  contactDialog.addEventListener("click", event => {
    if (event.target === contactDialog || event.target.closest("a")) contactDialog.close();
  });
  contactDialog.addEventListener("close", () => scrolling?.start());
}

const viewer = document.querySelector("#gallery-viewer");
if (viewer?.showModal) {
  const links = [...document.querySelectorAll(".gallery-card")];
  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("p");
  const [previous, next] = viewer.querySelectorAll(".gallery-controls button");
  let current = 0;

  function showPhoto(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    caption.textContent = `${current + 1} / ${links.length} · ${link.querySelector(".gallery-title").textContent}`;
  }

  links.forEach((link, index) => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      viewer.showModal();
      scrolling?.stop();
    });
  });
  previous.addEventListener("click", () => showPhoto(current - 1));
  next.addEventListener("click", () => showPhoto(current + 1));
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") previous.click();
    if (event.key === "ArrowRight") next.click();
  });
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => scrolling?.start());
}
