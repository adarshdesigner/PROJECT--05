const properties = [
  {name:"The Solace House",type:"Hillside residence · Private villa",price:"₹3.4 Cr · Illustrative",category:"VILLA",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",description:"A fictional private residence concept with generous living spaces, a garden outlook and a calm architectural palette. Designed as an illustration of indoor-outdoor living.",specs:["4 BEDROOMS","3,200 SQ.FT.","PRIVATE GARDEN"]},
  {name:"The Meridian",type:"Urban collection · City apartment",price:"₹1.85 Cr · Illustrative",category:"APARTMENT",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",description:"A fictional city apartment concept that pairs open-plan living with warm materials and generous natural light. A considered setting for a connected urban lifestyle.",specs:["3 BEDROOMS","1,850 SQ.FT.","CITY VIEWS"]},
  {name:"Olive Court",type:"Garden district · Residential",price:"₹92 L · Illustrative",category:"RESIDENTIAL",image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",description:"A fictional residential concept centred on a green courtyard, practical spaces and a quieter neighbourhood rhythm. All details are illustrative.",specs:["2 BEDROOMS","1,240 SQ.FT.","GREEN COURTYARD"]}
];

const categoryButtons = [...document.querySelectorAll(".filter-chip")];
const cards = [...document.querySelectorAll(".property-card")];
const budgetFilter = document.getElementById("budgetFilter");
const noResults = document.getElementById("noResults");
let activeCategory = "all";

function applyFilters() {
  const budget = budgetFilter.value;
  let visible = 0;
  cards.forEach(card => {
    const categoryMatch = activeCategory === "all" || card.dataset.category === activeCategory;
    const budgetMatch = budget === "all" || (budget === "1" && card.dataset.budget === "1") || (budget === "2" && card.dataset.budget === "2") || (budget === "3" && card.dataset.budget === "3");
    const show = categoryMatch && budgetMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  noResults.hidden = visible !== 0;
}
categoryButtons.forEach(button => button.addEventListener("click", () => {
  categoryButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeCategory = button.dataset.category;
  applyFilters();
}));
budgetFilter.addEventListener("change", applyFilters);

const modal = document.getElementById("propertyModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalType = document.getElementById("modalType");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const modalSpecs = document.getElementById("modalSpecs");
let lastFocused = null;

function openProperty(index) {
  const property = properties[index];
  if (!property) return;
  lastFocused = document.activeElement;
  modalImage.src = property.image;
  modalImage.alt = property.name;
  modalTitle.textContent = property.name;
  modalType.textContent = property.type;
  modalPrice.textContent = property.price;
  modalDescription.textContent = property.description;
  modalSpecs.replaceChildren(...property.specs.map(spec => {
    const span = document.createElement("span");
    span.textContent = spec;
    return span;
  }));
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}
document.querySelectorAll("[data-property]").forEach(button => button.addEventListener("click", () => openProperty(Number(button.dataset.property))));
document.getElementById("modalClose").addEventListener("click", closeModal);
document.querySelectorAll("[data-close-modal]").forEach(item => item.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const enquiryForm = document.getElementById("enquiryForm");
const formError = document.getElementById("formError");
enquiryForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const interest = document.getElementById("interest").value;
  const budget = document.getElementById("budget").value;
  const message = document.getElementById("message").value.trim();

  if (name.length < 2) { formError.textContent = "Please enter your name (at least 2 characters)."; document.getElementById("name").focus(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { formError.textContent = "Please enter a valid email address."; document.getElementById("email").focus(); return; }
  if (!/^[0-9+() -]{8,18}$/.test(phone)) { formError.textContent = "Please enter a valid phone number."; document.getElementById("phone").focus(); return; }
  if (!interest) { formError.textContent = "Please select the property type you are interested in."; document.getElementById("interest").focus(); return; }

  formError.textContent = "";
  const text = `Hello, I am enquiring through the Northline Estates website concept.%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APhone: ${encodeURIComponent(phone)}%0AProperty interest: ${encodeURIComponent(interest)}%0ABudget: ${encodeURIComponent(budget)}%0AMessage: ${encodeURIComponent(message || "Not provided")}`;
  window.open(`https://wa.me/918640070690?text=${text}`, "_blank", "noopener,noreferrer");
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", event => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
    }
  });
});
