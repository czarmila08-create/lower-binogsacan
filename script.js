// Replace this with the barangay's verified official email before publishing.
const OFFICIAL_EMAIL = "REPLACE-WITH-OFFICIAL-EMAIL@example.com";

const announcements = [
  {date:"ADD DATE", category:"PUBLIC ADVISORY", title:"Official barangay announcement", description:"Replace this sample with a verified announcement, advisory, schedule, or important notice for residents."},
  {date:"ADD DATE", category:"COMMUNITY UPDATE", title:"Community program update", description:"Share timely information about barangay activities, public services, meetings, and community programs."},
  {date:"ADD DATE", category:"NOTICE", title:"Notice to residents", description:"Use this space for notices approved for public release by the barangay."}
];

const projects = [
  {number:"01", title:"Community and livelihood programs", description:"Feature verified livelihood, agriculture, and community development initiatives.", status:"UPDATE PROJECT STATUS"},
  {number:"02", title:"Health, nutrition, and well-being", description:"Highlight barangay health and nutrition activities, services, and partnerships.", status:"UPDATE PROJECT STATUS"},
  {number:"03", title:"Environment and cleanliness", description:"Present environmental protection, waste management, and greening initiatives.", status:"UPDATE PROJECT STATUS"}
];

document.getElementById("announcementList").innerHTML = announcements.map(item => `
  <article class="info-card">
    <div class="card-meta"><span>${item.date}</span><span class="card-category">${item.category}</span></div>
    <h3>${item.title}</h3><p>${item.description}</p><span class="card-foot">BARANGAY LOWER BINOGSACAN</span>
  </article>`).join("");

document.getElementById("projectList").innerHTML = projects.map(item => `
  <article class="project-card">
    <span class="project-no">${item.number} / COMMUNITY DEVELOPMENT</span>
    <h3>${item.title}</h3><p>${item.description}</p><span class="project-status">${item.status}</span>
  </article>`).join("");

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

document.getElementById("feedbackForm").addEventListener("submit", event => {
  event.preventDefault();
  const note = document.getElementById("formNote");
  if (OFFICIAL_EMAIL.startsWith("REPLACE-")) {
    note.textContent = "The feedback form is not connected yet. Configure OFFICIAL_EMAIL in script.js with the barangay's verified email address before publishing.";
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Barangay Website: " + data.get("type"));
  const body = encodeURIComponent(
    "Name: " + (data.get("name") || "Not provided") + "\\nEmail: " + (data.get("email") || "Not provided") +
    "\\nConcern type: " + data.get("type") + "\\n\\nMessage:\\n" + data.get("message")
  );
  window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${subject}&body=${body}`;
});