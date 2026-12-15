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

const intro = document.getElementById("intro");
if (intro && !reducedMotion.matches) {
  const params = new URLSearchParams(window.location.search);
  const forceIntro = params.get("intro") === "1";
  let seen = false;
  try {
    seen = sessionStorage.getItem("ws_intro_seen") === "1";
  } catch (_) {}

  if (forceIntro || !seen) {
    try {
      sessionStorage.setItem("ws_intro_seen", "1");
    } catch (_) {}

    const skipButton = intro.querySelector(".intro-skip");
    const previousFocus = document.activeElement;
    const page = [...document.body.children].filter((element) => element !== intro && !element.inert);

    intro.hidden = false;
    document.documentElement.classList.add("intro-active");
    page.forEach((element) => { element.inert = true; });
    skipButton.focus({ preventScroll: true });

    let dismissed = false;
    let autoTimer;

    const dismissIntro = () => {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(autoTimer);
      document.removeEventListener("keydown", onKeydown);
      document.documentElement.classList.remove("intro-active");
      page.forEach((element) => { element.inert = false; });
      intro.classList.add("is-leaving");
      skipButton.blur();
      if (previousFocus !== document.body) previousFocus?.focus({ preventScroll: true });
      setTimeout(() => {
        intro.hidden = true;
        intro.classList.remove("is-leaving");
      }, 600);
    };

    const onKeydown = (event) => {
      if (event.key === "Escape" || event.key === "Tab") event.preventDefault();
      if (event.key === "Escape") dismissIntro();
    };

    intro.addEventListener("click", dismissIntro);
    document.addEventListener("keydown", onKeydown);

    autoTimer = setTimeout(dismissIntro, 3000);
  }
}
