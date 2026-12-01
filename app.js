const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const navGroups = [...document.querySelectorAll(".nav-group")];

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Ouvrir le menu" : "Fermer le menu");
  navigation.classList.toggle("is-open", !open);
});

navGroups.forEach((group) => {
  group.addEventListener("toggle", () => {
    if (group.open) navGroups.filter((other) => other !== group).forEach((other) => { other.open = false; });
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".main-nav")) navGroups.forEach((group) => { group.open = false; });
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
    navigation.classList.remove("is-open");
  });
});

const slides = [
  {
    title: "L'une des meilleures écoles de technologie et de management d'Afrique de l'Ouest",
    subtitle: "🎓🌟 Formations axées sur la pratique pour répondre aux besoins du marché de l'emploi 🌟🎓",
    image: "https://www.estm.sn/storage/home/slide/I1k1X2UEVWo1oannENPO1XT9limSyzPObQGT6fTO.png",
    position: "center 42%",
  },
  {
    title: "🎓🌟 Formations axées sur la pratique pour répondre aux besoins du marché de l'emploi 🌟🎓",
    subtitle: "L'une des meilleures écoles de technologie et de management d'Afrique de l'Ouest",
    image: "https://www.estm.sn/storage/home/slide/xmB1iBV1BDeajMnO18p4wtYOMOnytL3mQyIrtwA9.png",
    position: "center 42%",
  },
];
let slideIndex = 0;
const heroImage = document.querySelector(".hero-image");
const heroTitle = document.querySelector("#hero-title");
const heroSubtitle = document.querySelector("#hero-subtitle");
const hero = document.querySelector(".hero");

function showSlide(nextIndex) {
  slideIndex = (nextIndex + slides.length) % slides.length;
  const slide = slides[slideIndex];
  hero.classList.remove("is-changing");
  void hero.offsetWidth;
  heroTitle.textContent = slide.title;
  heroSubtitle.textContent = slide.subtitle;
  heroImage.style.backgroundImage = `url("${slide.image}")`;
  heroImage.style.backgroundPosition = slide.position;
  document.querySelector("#hero-current").textContent = String(slideIndex + 1).padStart(2, "0");
  hero.classList.add("is-changing");
  window.setTimeout(() => hero.classList.remove("is-changing"), 750);
}

document.querySelectorAll(".hero-arrow").forEach((button) => {
  button.addEventListener("click", () => showSlide(slideIndex + (button.dataset.slide === "next" ? 1 : -1)));
});

const voices = [
  {
    name: "Ndeye Fatou",
    detail: "Sénégalaise, parcours Finance-comptabilité",
    image: "https://www.estm.sn/storage/temoignages/eMJMLIvuyTsq4rCoHXn9bAh4X3dNWebZk9GPWMK9.jpeg",
    quote: "Pourquoi ESTM ? C'est une école à taille humaine ce qui facilite les échanges avec les enseignants. Les formations sont de qualité et permettent d'aborder le monde du travail sereinement.",
  },
  {
    name: "Exhaussé A. KENDE NZAMBI",
    detail: "Congolais, parcours master 1 SSI",
    image: "https://www.estm.sn/storage/temoignages/xXINYqZwXOJfomuu92RZUgCRnCYevm1QxzbQ0J6m.jpeg",
    quote: "L’organisation du cursus, ses stages et projets permettent la mise en pratique des enseignements, transformant le savoir en expérience professionnelle.",
  },
  {
    name: "Ange BOUANGA",
    detail: "parcours licence GEER",
    image: "https://www.estm.sn/storage/temoignages/OBESdbpoQN7atjvMKa3HoCzZPuSkjvrZIz3yZjfn.jpeg",
    quote: "Pour ma part, j'ai passé à l'ESTM 3 merveilleuses années qui resteront gravées dans mes souvenirs. De ce fait, je recommande vivement cette école.",
  },
];
let voiceIndex = 0;

function showVoice(nextIndex) {
  voiceIndex = (nextIndex + voices.length) % voices.length;
  const voice = voices[voiceIndex];
  document.querySelector("#voice-current").textContent = String(voiceIndex + 1).padStart(2, "0");
  document.querySelector("#voice-image").src = voice.image;
  document.querySelector("#voice-image").alt = voice.name;
  document.querySelector("#voice-name").textContent = voice.name;
  document.querySelector("#voice-detail").textContent = voice.detail;
  document.querySelector("#voice-text").textContent = voice.quote;
}

document.querySelectorAll(".voice-arrow").forEach((button) => {
  button.addEventListener("click", () => showVoice(voiceIndex + (button.dataset.voice === "next" ? 1 : -1)));
});

const partnerWindow = document.querySelector(".partner-window");
document.querySelectorAll(".partner-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.partner === "next" ? 1 : -1;
    partnerWindow.scrollBy({ left: direction * Math.max(220, partnerWindow.clientWidth * 0.65), behavior: "smooth" });
  });
});

const revealTargets = document.querySelectorAll(".number-item, .news-card, .voice-stage, .partner-window");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach((element, index) => {
    element.dataset.reveal = "";
    element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
    revealObserver.observe(element);
  });
}
