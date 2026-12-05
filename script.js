
// Navigation, reveal animations, skill bars and rotating hero text.
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';
      if (window.lucide) lucide.createIcons();
    });
  }

  navItems.forEach(link => {
    link.addEventListener("click", () => {
      if (navLinks) navLinks.classList.remove("open");
      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.innerHTML = '<i data-lucide="menu"></i>';
        if (window.lucide) lucide.createIcons();
      }
    });
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(el => {
      revealObserver.observe(el);
    });

    const skillSection = document.querySelector("#skills");

    if (skillSection) {
      let skillsAnimated = false;

      const skillObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !skillsAnimated) {
          skillsAnimated = true;

          document.querySelectorAll(".skill-track span").forEach(bar => {
            bar.style.width = bar.dataset.width || "0%";
          });

          skillObserver.disconnect();
        }
      }, { threshold: 0.25 });

      skillObserver.observe(skillSection);
    }

    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach(section => sectionObserver.observe(section));
  }

  const words = [
    "electronics",
    "programming",
    "AI & robotics",
    "creative ideas"
  ];

  const typedText = document.getElementById("typedText");

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    if (!typedText) return;

    const current = words[wordIndex];
    typedText.textContent = current.substring(0, charIndex);

    if (!deleting && charIndex < current.length) {
      charIndex++;
      setTimeout(typeLoop, 95);
    } else if (deleting && charIndex > 0) {
      charIndex--;
      setTimeout(typeLoop, 48);
    } else {
      deleting = !deleting;

      if (!deleting) {
        wordIndex = (wordIndex + 1) % words.length;
      }

      setTimeout(typeLoop, deleting ? 1200 : 250);
    }
  }

  typeLoop();

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
