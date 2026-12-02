// ============================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// Change the text between quotes to customize your portfolio.
// Keep the quotation marks and commas in place.
// ============================================================

const MY_NAME = "Harshavardhana H";
const MY_BRANCH = "1st Year Engineering Student";
const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";
const BACKGROUND_COLOR = "#090d16";
const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/your-username";
const LINKEDIN_URL = "https://www.linkedin.com/in/your-username";

const SKILLS = ["HTML5", "CSS3", "JavaScript", "Git & GitHub", "VS Code", "REST APIs"];

const HOBBIES = ["🏏 Cricket", "🎨 drawing and painting", "🤖 Robotics & Tinkering", "🎵 Music"];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// ============================================================
// You do not need to edit anything below this line.
// ============================================================

const root = document.documentElement;

// Apply the colors from the settings above throughout the website.
root.style.setProperty("--accent", THEME_COLOR);
root.style.setProperty("--background", BACKGROUND_COLOR);
root.style.setProperty("--card", CARD_COLOR);
root.style.setProperty("--soft-accent", `${THEME_COLOR}1f`);

document.title = `${MY_NAME} | Portfolio`;
document.getElementById("name-highlight").textContent = MY_NAME;
document.getElementById("branch").textContent = MY_BRANCH;
document.getElementById("bio").textContent = MY_BIO;
document.getElementById("footer-name").textContent = `${MY_NAME} `;
document.getElementById("copyright-name").textContent = MY_NAME;
document.getElementById("year").textContent = new Date().getFullYear();

// Render each skill as a pill.
const skillsList = document.getElementById("skills-list");

SKILLS.forEach((skill) => {
  const pill = document.createElement("span");
  pill.className = "skill-pill";
  pill.textContent = skill;
  skillsList.appendChild(pill);
});

// Split each project at the | character into a title and description.
const projectsGrid = document.getElementById("projects-grid");

PROJECTS.forEach((project, index) => {
  const parts = project.split("|");
  const title = parts[0] ? parts[0].trim() : "Untitled project";
  const description = parts.slice(1).join("|").trim();

  const card = document.createElement("article");
  card.className = "project-card";

  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = `0${index + 1}`;

  const heading = document.createElement("h3");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  card.append(number, heading, paragraph);
  projectsGrid.appendChild(card);
});

// Show hobbies. The first word (usually an emoji) is displayed as the icon.
const hobbiesList = document.getElementById("hobbies-list");

function addHobbyCard(hobby) {
  const trimmedHobby = hobby.trim();
  if (!trimmedHobby) return;

  const firstSpace = trimmedHobby.indexOf(" ");
  const hasIconAndLabel = firstSpace > 0;
  const icon = hasIconAndLabel ? trimmedHobby.slice(0, firstSpace) : "✦";
  const label = hasIconAndLabel ? trimmedHobby.slice(firstSpace + 1) : trimmedHobby;

  const card = document.createElement("div");
  card.className = "hobby-card";

  const iconSpan = document.createElement("span");
  iconSpan.className = "hobby-icon";
  iconSpan.setAttribute("aria-hidden", "true");
  iconSpan.textContent = icon;

  const labelSpan = document.createElement("span");
  labelSpan.textContent = label;

  card.append(iconSpan, labelSpan);
  hobbiesList.appendChild(card);
}

HOBBIES.forEach(addHobbyCard);

// Add a new hobby immediately when the visitor submits the text.
const hobbyInput = document.getElementById("hobby-input");
const addHobbyButton = document.getElementById("add-hobby-button");
const hobbyFeedback = document.getElementById("hobby-feedback");

function addTypedHobby() {
  const newHobby = hobbyInput.value.trim();

  if (!newHobby) {
    hobbyFeedback.textContent = "Please type a hobby first.";
    hobbyInput.focus();
    return;
  }

  addHobbyCard(newHobby);
  hobbyInput.value = "";
  hobbyFeedback.textContent = "Added to your interests!";
  hobbyInput.focus();
}

addHobbyButton.addEventListener("click", addTypedHobby);
hobbyInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTypedHobby();
});

// Set your own profile URLs in the settings at the top of this file.
function setSocialLink(elementId, url) {
  const link = document.getElementById(elementId);
  link.href = url;

  // Keep placeholder links from accidentally navigating to a fake profile.
  if (url.includes("your-username")) {
    link.href = "#";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      hobbyFeedback.textContent = "Add your real profile URL in the settings at the top of script.js.";
    });
  }
}

setSocialLink("github-link", GITHUB_URL);
setSocialLink("linkedin-link", LINKEDIN_URL);

// Mobile navigation opens and closes with the menu button.
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});