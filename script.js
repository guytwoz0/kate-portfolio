
/* =========================================
   LUMINA PORTFOLIO
   KATE LORAINE OLIVAR
========================================= */


/* =========================================
   SKILLS
   Add more skills by copying an object.
========================================= */

const skills = [
  {
    number: "01",
    icon: "✧",
    category: "PERSONAL STRENGTH",
    title: "Creative Thinking",
    description: "Fresh ideas, creative solutions, and adaptable problem-solving."
  },
  {
    number: "02",
    icon: "♡",
    category: "SOFT SKILL",
    title: "Leadership & Teamwork",
    description: "Class and JRMRSP Treasurer experience, reliability, and team collaboration."
  },
  {
    number: "03",
    icon: "⌘",
    category: "TECHNICAL SKILL",
    title: "Mechatronics & Coding",
    description: "Foundational electronics, mechanics, technical drawings, and basic programming."
  },
  {
    number: "04",
    icon: "✎",
    category: "CREATIVE SKILL",
    title: "Drawing & Animation",
    description: "Sketching, basic 2D animation, and creative visual layouts."
  }
];


/* =========================================
   ACHIEVEMENTS
   Add more milestones by copying an object.
========================================= */

const achievements = [
  {
    date: "ELEMENTARY YEARS",
    title: "Creative Recognition",
    description: "Represented my school in drawing competitions early on.",
    symbol: "✎"
  },
  {
    date: "SENIOR HIGH SCHOOL",
    title: "Special Merit Award",
    description: "Earned a Special Merit Award in animation and programming.",
    symbol: "✧"
  },
  {
    date: "COLLEGE",
    title: "Table Tennis Gold Medalist",
    description: "Won Gold in Table Tennis during university intramurals.",
    symbol: "🏆"
  },
  {
    date: "2025–2026",
    title: "Leadership & Organization",
    description: "Served as Class Treasurer last year and now serves as Treasurer for JRMRSP.",
    symbol: "♡"
  }
];


/* =========================================
   RENDER SKILLS
========================================= */

const skillsGrid = document.getElementById("skills-grid");

if (skillsGrid) {
  skills.forEach((skill) => {
    const card = document.createElement("article");

    card.className = "skill-card reveal";

    card.innerHTML = `
      <span class="skill-number">${skill.number}</span>

      <div class="skill-icon">
        ${skill.icon}
      </div>

      <div class="skill-text">
        <span class="skill-category">${skill.category}</span>
        <h3>${skill.title}</h3>
        <p>${skill.description}</p>
      </div>
    `;

    skillsGrid.appendChild(card);
  });
}


/* =========================================
   RENDER ACHIEVEMENTS
========================================= */

const timeline = document.getElementById("timeline");

if (timeline) {
  achievements.forEach((achievement) => {
    const item = document.createElement("article");

    item.className = "timeline-item reveal";

    item.innerHTML = `
      <div class="timeline-dot"></div>

      <div class="timeline-content">
        <span class="timeline-date">
          ${achievement.date}
        </span>

        <h3>${achievement.symbol} ${achievement.title}</h3>

        <p>${achievement.description}</p>
      </div>
    `;

    timeline.appendChild(item);
  });
}


/* =========================================
   MOBILE MENU
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* =========================================
   SCROLL REVEAL
========================================= */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

function observeRevealElements() {
  document.querySelectorAll(".reveal:not(.visible)").forEach((element) => {
    revealObserver.observe(element);
  });
}

observeRevealElements();


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const pageSections = document.querySelectorAll("main section");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
  let current = "home";

  pageSections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;

    if (window.scrollY >= sectionTop) {
      current = section.id;
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);


/* =========================================
   CURRENT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   PROFILE PICTURE CHECK
========================================= */

const profilePicture = document.getElementById("profile-photo");
const photoPlaceholder = document.getElementById("photo-placeholder");

function showProfilePicture() {
  if (profilePicture && photoPlaceholder) {
    photoPlaceholder.style.display = "none";
    profilePicture.style.display = "block";
  }
}

function showPhotoPlaceholder() {
  if (profilePicture && photoPlaceholder) {
    profilePicture.style.display = "none";
    photoPlaceholder.style.display = "flex";

    console.error(
      "Picture not found. Make sure kate.jpg is in the same folder as index.html."
    );
  }
}

if (profilePicture) {
  profilePicture.addEventListener("load", showProfilePicture);
  profilePicture.addEventListener("error", showPhotoPlaceholder);

  if (profilePicture.complete) {
    if (profilePicture.naturalWidth > 0) {
      showProfilePicture();
    } else {
      showPhotoPlaceholder();
    }
  }
}


/* =========================================
   LITTLE CREATURES
========================================= */

const creatures = document.querySelectorAll(".creature");

creatures.forEach((creature, index) => {
  creature.style.animationDelay = `${index * -5}s`;
});


/* =========================================
   FINISH
========================================= */

console.log("✧ Welcome to Kate's Lumina Portfolio ✧");
