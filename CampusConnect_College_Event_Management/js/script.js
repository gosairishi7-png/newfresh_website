const filters = document.querySelectorAll(".filter");
const cards = [...document.querySelectorAll(".event-card")];
const searchInput = document.getElementById("eventSearch");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function filterEvents() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
    const textMatch = (card.dataset.title + " " + card.textContent).toLowerCase().includes(query);
    const show = categoryMatch && textMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
}

filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  filterEvents();
}));
searchInput.addEventListener("input", filterEvents);

const modal = document.getElementById("registerModal");
const eventSelect = document.getElementById("eventSelect");
function openRegistration(eventName = "") {
  if (eventName) eventSelect.value = eventName;
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
}
document.querySelectorAll("[data-event]").forEach(button => button.addEventListener("click", () => openRegistration(button.dataset.event)));
document.getElementById("navRegister").addEventListener("click", () => openRegistration());
document.getElementById("ctaRegister").addEventListener("click", () => {
  document.getElementById("events").scrollIntoView({behavior:"smooth"});
});
document.getElementById("closeModal").addEventListener("click", () => modal.close());

document.getElementById("registrationForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  const registrations = JSON.parse(localStorage.getItem("campusConnectRegistrations") || "[]");
  registrations.push({...data, registeredAt: new Date().toISOString()});
  localStorage.setItem("campusConnectRegistrations", JSON.stringify(registrations));
  document.getElementById("formNote").textContent = `Thanks, ${data.name}! Your demo registration for ${data.event} has been saved in this browser.`;
  form.reset();
  setTimeout(() => modal.close(), 2200);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("open")));
