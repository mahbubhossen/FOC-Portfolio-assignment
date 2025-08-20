// Helper: select
const $ = (q, c = document) => c.querySelector(q);
const $$ = (q, c = document) => Array.from(c.querySelectorAll(q));

/*  Year */
$("#year").textContent = new Date().getFullYear();

/*  Mobile Menu  */
const menuBtn = $("#menuBtn");
const mobileMenu = $("#mobileMenu");

menuBtn.addEventListener("click", () => {
  const expanded = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!expanded));
  mobileMenu.classList.toggle("is-open");
});

// Close mobile menu 
$$(".mobile-link").forEach(link => {
  link.addEventListener("click", e => {
    menuBtn.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("is-open");
    //  smooth-scroll 
    const targetId = link.getAttribute("href");
    flashTarget(targetId);
  });
});



/*Smooth-Scroll Click  */
$$(".nav__link").forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");
    flashTarget(targetId);
  });
});

function flashTarget(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  // delay the flash 
  setTimeout(() => {
    el.classList.add("section--flash");
    setTimeout(() => el.classList.remove("section--flash"), 900);
  }, 260);
}

/*  Scroll Spy  */
const sections = ["#about", "#skills", "#projects", "#contact"].map(id => $(id));
const navLinks = $$(".nav__link");
const options = { root: null, threshold: 0.4 };
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, options);
sections.forEach(sec => spyObserver.observe(sec));

/* Animations  scroll  */
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
$$(".reveal").forEach(el => revealObserver.observe(el));

/*  Load JSON (Skills & Projects)  */
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    renderSkills(data.skills);
    renderProjects(data.projects);
  })
  .catch(err => {
    console.error("Error loading JSON:", err);
    renderSkills(["HTML", "CSS", "JavaScript"]);
    renderProjects([]);
  });

function renderSkills(skills = []) {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = "";

  skills.forEach(skill => {
    // Skill level 
    const level = Math.floor(Math.random() * 40) + 60; 

    const card = document.createElement("div");
    card.className = "skill-card";

    card.innerHTML = `
      <div class="skill-title">
        <span>${skill}</span>
        <span>${level}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width:0"></div>
      </div>
    `;

    grid.appendChild(card);

    // Animate fill 
    setTimeout(() => {
      card.querySelector(".progress-fill").style.width = level + "%";
    }, 150);
  });
}

function renderProjects(projects = []) {
  const grid = $("#projectsGrid");
  grid.innerHTML = "";
  projects.forEach(p => {
    const card = document.createElement("article");
    card.className = "project";
    card.innerHTML = `
      <h3>${escapeHTML(p.title)}</h3>
      <p>${escapeHTML(p.description)}</p>
      ${p.link ? `<a href="${escapeAttr(p.link)}" target="_blank" rel="noreferrer">View</a>` : ``}
    `;
    grid.appendChild(card);
  });
}

/* Safe Escapers */
function escapeHTML(str = "") {
  return str.replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
}
function escapeAttr(str = "") {
  return str.replace(/"/g, "&quot;");
}



// footer 
document.querySelector(".to-top").addEventListener("click", function(e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });