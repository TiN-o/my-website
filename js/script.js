(() => {
  const EMAIL = "ayiteymartin27@gmail.com"; // receives messages when FORM_ENDPOINT is empty (opens the visitor's email app)
  const FORM_ENDPOINT = ""; // paste a Formspree URL (https://formspree.io/f/xxxx) to send messages directly
  const skills = [
    {
      image: "assets/images/industrial-automation.png",
      title: "Relay Logic Simulation",
      alt: "Relay logic simulation diagram",
    },
    {
      image: "assets/images/data-analytics.webp",
      title: "Data Analytics",
      alt: "Data analytics dashboard",
    },
    {
      image: "assets/images/web-development.webp",
      title: "Web Development",
      alt: "Web development project",
    },
    {
      image: "assets/images/plc-hmi.webp",
      title: "PLC Programming and HMI Design",
      alt: "PLC program and HMI screen",
    },
  ];
  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;

  // theme toggle
  const themeBtn = $("#theme-toggle");
  function applyTheme(t) {
    root.dataset.theme = t;
    const dark = t === "dark";
    themeBtn.innerHTML = `<i class="ti ti-${dark ? "sun" : "moon"}" aria-hidden="true"></i>`;
    themeBtn.setAttribute(
      "aria-label",
      dark ? "Switch to light mode" : "Switch to dark mode",
    );
  }
  applyTheme(root.dataset.theme === "light" ? "light" : "dark");
  themeBtn.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(t);
    try {
      localStorage.setItem("theme", t);
    } catch (e) {}
  });

  // mobile menu
  const menuBtn = $("#menu-toggle"),
    links = $("#nav-links");
  const setMenu = (open) => {
    links.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.firstElementChild.className =
      "ti " + (open ? "ti-x" : "ti-menu-deep");
  };
  menuBtn.addEventListener("click", () =>
    setMenu(!links.classList.contains("open")),
  );
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".site-header")) setMenu(false);
  });

  // highlight the nav link of the section in view
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting)
          navLinks.forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + en.target.id,
            ),
          );
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  // skills slider
  let i = 0;
  const img = $("#skill-image"),
    caption = $("#skill-title"),
    count = $("#skill-count");
  function show(n) {
    i = (n + skills.length) % skills.length;
    img.src = skills[i].image;
    img.alt = skills[i].alt;
    caption.textContent = skills[i].title;
    count.textContent = `${i + 1} / ${skills.length}`;
  }
  $("#prev-skill").addEventListener("click", () => show(i - 1));
  $("#next-skill").addEventListener("click", () => show(i + 1));

  // footer year
  $(".date").textContent = new Date().getFullYear();

  // contact form
  const form = $("#contact-form"),
    status = $("#form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = new FormData(form);
    if (FORM_ENDPOINT) {
      try {
        const r = await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: d,
          headers: { Accept: "application/json" },
        });
        if (!r.ok) throw new Error("failed");
        form.reset();
        status.textContent = "Thanks! Your message was sent.";
      } catch (err) {
        status.textContent = "Message not sent. Please email me directly.";
      }
      return;
    }
    const body = `${d.get("message")}\n\n- ${d.get("name")} (${d.get("email")})`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app...";
  });

  // fade-up on scroll
  const targets = document.querySelectorAll(".head, .card, .intro");
  targets.forEach((el) => {
    el.classList.add("reveal");
    const n = [...el.parentElement.children].indexOf(el);
    el.style.setProperty("--d", n * 0.12 + "s");
  });
  const io = new IntersectionObserver(
    (entries, obs) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
          setTimeout(
            () => e.target.classList.remove("reveal", "visible"),
            1200,
          );
        }
      }),
    { threshold: 0.15 },
  );
  targets.forEach((el) => io.observe(el));

  // temporarily disabled links
  document
    .querySelectorAll('a.btn[href*="resume"], .card-links .btn')
    .forEach((a) => {
      a.setAttribute("aria-disabled", "true");
      a.tabIndex = -1;
      a.addEventListener("click", (e) => e.preventDefault());
    });
})();
