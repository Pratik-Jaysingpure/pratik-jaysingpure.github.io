// ===== Typing effect =====
const roles = [
  "AWS DevOps Engineer",
  "Cloud Infrastructure Engineer",
  "CI/CD Automation Specialist",
  "Kubernetes & Terraform Enthusiast",
];
const typedEl = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const current = roles[roleIndex];
  typedEl.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(type, 80);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 40);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, deleting ? 1600 : 300);
  }
}
type();

// ===== Navbar: scroll style, mobile menu, active link =====
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a");
const sections = document.querySelectorAll("main section[id]");
const toTop = document.getElementById("toTop");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});
links.forEach((link) =>
  link.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 20);
  toTop.classList.toggle("show", y > 500);

  let currentId = "";
  sections.forEach((sec) => {
    if (y >= sec.offsetTop - 120) currentId = sec.id;
  });
  links.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + currentId)
  );
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Reveal on scroll =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Animated stat counters =====
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      let n = 0;
      const step = Math.max(1, Math.ceil(target / 30));
      const timer = setInterval(() => {
        n = Math.min(n + step, target);
        el.textContent = n;
        if (n >= target) clearInterval(timer);
      }, 40);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll(".stat-num").forEach((el) => counterObserver.observe(el));

// ===== Skill filter =====
const chips = document.querySelectorAll("#skillFilter .chip");
const skillCards = document.querySelectorAll("#skillsGrid .skill-card");
chips.forEach((chip) =>
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const filter = chip.dataset.filter;
    skillCards.forEach((card) => {
      const show = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("hide", !show);
      if (show) card.classList.add("visible");
    });
  })
);

// ===== Copy email =====
const toast = document.getElementById("toast");
document.getElementById("copyEmail").addEventListener("click", async () => {
  const email = "pratikjaysingpure9@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    toast.textContent = "Email copied!";
  } catch {
    toast.textContent = email;
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
