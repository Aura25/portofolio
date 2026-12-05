const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
  backToTop.classList.toggle("show", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const words = ["mahasiswa teknologi informasi.", "system analyst enthusiast.", "ui/ux designer."];
const typedText = document.getElementById("typedText");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWriter() {
  const word = words[wordIndex];
  typedText.textContent = deleting ? word.slice(0, charIndex--) : word.slice(0, charIndex++);
  if (!deleting && charIndex > word.length) {
    deleting = true;
    setTimeout(typeWriter, 1400);
  } else if (deleting && charIndex < 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeWriter, 300);
  } else {
    setTimeout(typeWriter, deleting ? 45 : 85);
  }
}
typeWriter();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modalDescription.textContent = button.dataset.description;
    modal.classList.add("open");
  });
});
function closeModal() { modal.classList.remove("open"); }
document.querySelector(".modal-close").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

const emailCopy = document.getElementById("emailCopy");
emailCopy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailCopy.dataset.email);
    document.getElementById("copyLabel").textContent = "Tersalin!";
  } catch {
    document.getElementById("copyLabel").textContent = "Gagal";
  }
  setTimeout(() => document.getElementById("copyLabel").textContent = "Salin", 1800);
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("formStatus");
  if (!form.checkValidity()) {
    status.textContent = "Mohon lengkapi semua kolom dengan benar.";
    form.reportValidity();
    return;
  }
  status.textContent = "Pesan berhasil disiapkan! Terima kasih telah menghubungi.";
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
