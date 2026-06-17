// ===== Smooth Scrolling for Navigation =====
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", function(e) {
    const href = this.getAttribute("href");
    if (href && href.includes(".html")) {
      // Let browser handle page navigation
      return;
    }
    if (this.hash !== "") {
      e.preventDefault();
      const target = document.querySelector(this.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

// ===== Highlight Active Navigation Link =====
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll("nav ul li a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// ===== Scroll Animations =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

// Observe highlight cards and skill cards
document.querySelectorAll(".highlight-card, .skill-card").forEach((el) => {
  observer.observe(el);
});

// ===== Photo Reveal Animation =====
window.addEventListener("load", () => {
  const photo = document.querySelector(".photo-frame img");
  if (photo) {
    photo.style.opacity = "0";
    photo.style.transform = "scale(0.9)";
    setTimeout(() => {
      photo.style.transition = "all 1s ease";
      photo.style.opacity = "1";
      photo.style.transform = "scale(1)";
    }, 300);
  }
});

// ===== Contact Form Validation =====
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Thank you for reaching out, " + name + "! Your message has been sent.");
    form.reset();
  });
}

// Observe highlight cards, skill cards, and project cards
document.querySelectorAll(".highlight-card, .skill-card, .project-card").forEach((el) => {
  observer.observe(el);
});

// Lightbox functionality
document.querySelectorAll('.lightbox').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const imgSrc = link.getAttribute('href');

    // Create overlay
    const overlay = document.createElement('div');
    overlay.classList.add('lightbox-overlay');

    // Create image
    const img = document.createElement('img');
    img.src = imgSrc;

    overlay.appendChild(img);
    document.body.appendChild(overlay);

    // Activate overlay
    setTimeout(() => overlay.classList.add('active'), 10);

    // Close on click
    overlay.addEventListener('click', () => {
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), 300);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }
});
