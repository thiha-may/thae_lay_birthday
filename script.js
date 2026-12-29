
document.addEventListener("DOMContentLoaded", () => {
  const welcome = document.getElementById("welcome");
  const page = document.getElementById("birthdayPage");
  const openButton = document.getElementById("openSurprise");
  const heartButton = document.getElementById("heartButton");
  const burst = document.getElementById("heartBurst");

  // Create floating hearts animation
  function showHeartAnimation(amount = 10000) {
    const symbols = ["♥💘", "♡💕", "✦❤️", "❤", "❥"];

    for (let i = 0; i < amount; i++) {
      const heart = document.createElement("span");

      heart.className = "burst-heart";
      heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      heart.style.left = `${Math.random() * 100}%`;

      heart.style.setProperty(
        "--drift",
        `${Math.round(Math.random() * 220 - 110)}px`
      );

      heart.style.animationDelay = `${Math.random() * 0.5}s`;
      heart.style.fontSize = `${15 + Math.random() * 25}px`;

      burst.appendChild(heart);

      window.setTimeout(() => heart.remove(), 3400);
    }
  }

  // 1. Opening button animation
  openButton.addEventListener("click", () => {
    welcome.style.transition =
      "opacity .65s ease, transform .65s ease";

    welcome.style.opacity = "0";
    welcome.style.transform = "scale(.98) translateY(-12px)";

    window.setTimeout(() => {
      welcome.hidden = true;
      page.hidden = false;

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      observeReveals();

      // Big heart shower when opening the main page
      window.setTimeout(() => {
        showHeartAnimation(42);
      }, 250);

    }, 620);
  });

  // 2. Heart animation when scrolling
  let lastScrollHeart = 0;

  window.addEventListener("scroll", () => {

    // Only animate when the main birthday page is visible
    if (page.hidden) return;

    const now = Date.now();

    // Prevent too many hearts from appearing
    if (now - lastScrollHeart < 700) return;

    lastScrollHeart = now;

    // Small romantic heart shower while scrolling
    showHeartAnimation(3);

  }, { passive: true });

  // 3. Mobile navigation
  document.querySelectorAll(".navbar .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("mainNav");

      if (
        nav.classList.contains("show") &&
        window.bootstrap
      ) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  // 4. Scroll reveal animations
  function observeReveals() {
    const items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      items.forEach(item => item.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    items.forEach(item => observer.observe(item));
  }

  // 5. Final button heart shower
  heartButton.addEventListener("click", () => {
    showHeartAnimation(35);
  });

});
