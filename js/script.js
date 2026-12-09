// =========================================================
// AISWARYA'S PORTFOLIO — vanilla JavaScript interactions
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const typedText = document.getElementById("typedText");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const modal = document.getElementById("certificateModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");

  // Mobile navigation: open/close and close after choosing a section.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme. The default theme is the requested deep navy palette.
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const lightModeOn = document.body.classList.contains("light-theme");
    themeToggle.textContent = lightModeOn ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", lightModeOn ? "Switch to dark theme" : "Switch to light theme");
  });

  // Typing effect for the short role description in the hero.
  const roles = ["BCA student", "curious problem-solver", "future tech builder"];
  let roleIndex = 0;
  let letterIndex = roles[0].length;
  let deleting = true;

  function typeRole() {
    const currentRole = roles[roleIndex];
    if (deleting) {
      letterIndex--;
      typedText.textContent = currentRole.substring(0, letterIndex);
      if (letterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    } else {
      const nextRole = roles[roleIndex];
      letterIndex++;
      typedText.textContent = nextRole.substring(0, letterIndex);
      if (letterIndex >= nextRole.length) {
        deleting = true;
        window.setTimeout(typeRole, 1400);
        return;
      }
    }
    window.setTimeout(typeRole, deleting ? 55 : 90);
  }
  window.setTimeout(typeRole, 1500);

  // Reveal elements when they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Highlight the navigation link for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  // Back-to-top button appears after scrolling down.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 450);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Project cards have a small interactive lift effect, including keyboard focus.
  document.querySelectorAll(".project-card").forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        card.classList.toggle("project-selected");
      }
    });
  });

  // Certificate preview modal. Add a real image path to data-image to show it.
  document.querySelectorAll(".certificate-button").forEach((button) => {
    button.addEventListener("click", () => {
      const imagePath = button.dataset.image;
      modalTitle.textContent = button.dataset.title || "Certificate preview";
      modalContent.innerHTML = "";

      if (imagePath) {
        const image = document.createElement("img");
        image.src = imagePath;
        image.alt = `${modalTitle.textContent} certificate`;
        image.onerror = () => {
          modalContent.textContent = "The image could not be found. Check the image path.";
        };
        modalContent.appendChild(image);
      } else {
        modalContent.textContent = "Add your certificate image path in this button's data-image attribute to preview the real certificate.";
      }

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close-modal]").forEach((item) => item.addEventListener("click", closeModal));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // Front-end validation only. This form does NOT send data to a server.
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showFormMessage("Please complete all four fields before continuing.", "error");
      return;
    }
    if (!emailPattern.test(email)) {
      showFormMessage("Please enter a valid email address.", "error");
      return;
    }
    showFormMessage("Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.", "success");
  });

  function showFormMessage(message, type) {
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${type}`;
  }

  // Keep the footer year current.
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Links that still contain "#" are deliberate placeholders; prevent a jump to page top.
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Replace this placeholder link with your real project, proof or event URL.");
    });
  });
});
