// ==================================================
// SCRIPT UTAMA WEBSITE SEJARAH-MU
// Menggunakan JavaScript murni tanpa library.
// ==================================================

document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  setupSmoothScroll();
  setupRevealAnimation();
  setupImageFallback();
  setupActiveNavigation();
  setupLessonMenu();
});

// ==================================================
// HAMBURGER MENU UNTUK MOBILE
// ==================================================

function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener("click", function () {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Tutup menu mobile setelah link diklik
  const links = navMenu.querySelectorAll("a");

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      menuToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

// ==================================================
// SMOOTH SCROLL SAAT MENU DIKLIK
// ==================================================

function setupSmoothScroll() {
  const internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
}

// ==================================================
// ANIMASI SEDERHANA SAAT SECTION MUNCUL DI LAYAR
// ==================================================

function setupRevealAnimation() {
  const revealElements = document.querySelectorAll(".reveal");

  if (revealElements.length === 0) return;

  // Fallback untuk browser lama
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(function (element) {
      element.classList.add("show");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealElements.forEach(function (element) {
    observer.observe(element);
  });
}

// ==================================================
// FALLBACK GAMBAR
// Jika gambar kosong atau gagal dimuat, tampilkan teks pengganti.
// ==================================================

function setupImageFallback() {
  const images = document.querySelectorAll("img");

  images.forEach(function (img) {
    const imageSource = img.getAttribute("src");

    function showFallback() {
      const wrapper = img.closest(".image-wrapper");
      const fallbackMessage = img.getAttribute("data-fallback") || "Gambar belum ditambahkan";

      if (!wrapper) return;

      wrapper.classList.add("image-error");

      if (!wrapper.querySelector(".fallback-text")) {
        const text = document.createElement("div");
        text.className = "fallback-text";
        text.textContent = fallbackMessage;
        wrapper.appendChild(text);
      }
    }

    // Jika src kosong
    if (!imageSource || imageSource.trim() === "") {
      showFallback();
    }

    // Jika link gambar rusak
    img.addEventListener("error", showFallback);
  });
}

// ==================================================
// NAVBAR AKTIF SESUAI SECTION
// ==================================================

function setupActiveNavigation() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");

  if (sections.length === 0 || navLinks.length === 0) return;

  window.addEventListener("scroll", function () {
    let currentId = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 120;

      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");

      if (link.getAttribute("href") === "#" + currentId) {
        link.classList.add("active");
      }
    });
  });
}

// ==================================================
// MENU AKTIF PADA HALAMAN BELAJAR
// ==================================================

function setupLessonMenu() {
  const lessonLinks = document.querySelectorAll(".lesson-link");

  if (lessonLinks.length === 0) return;

  lessonLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      lessonLinks.forEach(function (item) {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });
}