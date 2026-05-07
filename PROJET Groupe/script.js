// Gestion des onglets Connexion / Inscription
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-button");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;

      tabButtons.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(target).classList.add("active");
    });
  });
});

// Simulation d'inscription (juste un message pour l’instant)
function fakeRegister() {
  alert("Compte créé (simulation). Vous pouvez maintenant vous connecter.");
}
// ANIMATION AU SCROLL
const animatedElements = document.querySelectorAll(".fade-in, .slide-up, .zoom-in");

function revealOnScroll() {
  animatedElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.style.opacity = 1;
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// MENU BURGER ANIMÉ
const burger = document.getElementById("burgerMenu");
const nav = document.getElementById("mainNav");

if (burger) {
  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.classList.toggle("active");
  });
}

// FEEDBACK AU CLIC SUR LES BOUTONS
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.add("clicked");
    setTimeout(() => btn.classList.remove("clicked"), 150);
  });
});
// Effet de clic + redirection
document.querySelectorAll("a, .btn").forEach(el => {
  el.classList.add("click-anim");

  el.addEventListener("click", (e) => {
    const href = el.getAttribute("href");

    // Si pas de lien, ne rien faire
    if (!href || href === "#") return;

    e.preventDefault(); // Empêche la redirection immédiate

    el.classList.add("clicked");

    setTimeout(() => {
      window.location.href = href;
    }, 180); // délai pour laisser l'animation se jouer
  });
});
// Effet ripple + transition de sortie + redirection
document.querySelectorAll("a, .btn").forEach(el => {
  el.classList.add("click-anim");

  el.addEventListener("click", (e) => {
    const href = el.getAttribute("href");

    if (!href) return;

    // 🔥 CAS 1 : Liens internes (#services, #contact, #apropos)
    if (href.startsWith("#")) {
      e.preventDefault();

      el.classList.add("clicked");
      document.body.classList.add("page-exit");

      setTimeout(() => {
        document.body.classList.remove("page-exit");
        document.querySelector(href).scrollIntoView({ behavior: "smooth" });
      }, 200);

      return;
    }

    // 🔥 CAS 2 : Liens vers d'autres pages (auth.html, dashboard.html, etc.)
    e.preventDefault();

    el.classList.add("clicked");
    document.body.classList.add("page-exit");

    setTimeout(() => {
      window.location.href = href;
    }, 200);
  });
});
// Navigation entre les pages du dashboard
document.querySelectorAll(".sidebar-nav a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    document.querySelectorAll(".sidebar-nav a").forEach(a => a.classList.remove("active"));
    link.classList.add("active");

    const pageId = "page-" + link.textContent.trim().toLowerCase().replace(" ", "-");

    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
  });
});

// Menu profil
const userMenuToggle = document.getElementById("userMenuToggle");
const userMenu = document.getElementById("userMenu");

userMenuToggle.addEventListener("click", () => {
  userMenu.style.display = userMenu.style.display === "flex" ? "none" : "flex";
});

// Déconnexion
document.querySelectorAll(".logout-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    window.location.href = "auth.html";
  });
});

