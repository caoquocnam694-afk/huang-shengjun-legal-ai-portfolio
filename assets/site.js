const toggle = document.querySelector("[data-nav-toggle]");
const links = document.querySelector("[data-nav-links]");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const currentPath = window.location.pathname.replace(/\/index\.html$/, "/");
document.querySelectorAll(".nav-links a").forEach((link) => {
  const href = new URL(link.getAttribute("href"), window.location.href).pathname;
  const normalized = href.replace(/\/index\.html$/, "/");
  if (normalized === currentPath) {
    link.setAttribute("aria-current", "page");
  }
});

const basePrefix = document.querySelector('link[href="../assets/site.css"]') ? "../" : "";
const bottomCta = document.createElement("aside");
bottomCta.className = "bottom-cta";
bottomCta.setAttribute("aria-label", "快速联系");
bottomCta.innerHTML = `
  <span class="bottom-cta-mark">H</span>
  <a class="button" href="${basePrefix}contact/index.html">联系我</a>
`;
document.body.appendChild(bottomCta);

const rotatingText = document.querySelector("[data-rotating-text]");
if (rotatingText) {
  const phrases = rotatingText
    .getAttribute("data-rotating-text")
    .split("|")
    .map((phrase) => phrase.trim())
    .filter(Boolean);
  let phraseIndex = 0;

  if (phrases.length > 1) {
    window.setInterval(() => {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      rotatingText.classList.add("is-switching");
      window.setTimeout(() => {
        rotatingText.textContent = phrases[phraseIndex];
        rotatingText.classList.remove("is-switching");
      }, 350);
    }, 3200);
  }
}
