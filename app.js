const STORAGE_KEY = "leo_multimarcas_catalog";
const ADMIN_SESSION_KEY = "leo_admin_session";
const SEED_VERSION_KEY = "leo_multimarcas_seed_v2";
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

const defaultVehicles = [
  {
    id: crypto.randomUUID(),
    brand: "Toyota",
    model: "Corolla XEi",
    year: 2020,
    price: 109900,
    mileage: 52000,
    transmission: "Automatico",
    fuel: "Flex",
    color: "Prata",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80",
    description: "Sedan completo, revisado e pronto para rodar no litoral paulista.",
    whatsapp: "5513991651107",
    status: "Disponivel"
  },
  {
    id: crypto.randomUUID(),
    brand: "Jeep",
    model: "Compass Longitude",
    year: 2021,
    price: 149900,
    mileage: 43000,
    transmission: "Automatico",
    fuel: "Flex",
    color: "Branco",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
    description: "SUV com teto panoramico, bancos em couro e chave presencial.",
    whatsapp: "5513991651107",
    status: "Disponivel"
  },
  {
    id: crypto.randomUUID(),
    brand: "Ford",
    model: "Ranger Storm",
    year: 2022,
    price: 279900,
    mileage: 35000,
    transmission: "Automatico",
    fuel: "Diesel",
    color: "Cinza",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    description: "Pick-up revisada, altura elevada, tracao 4x4 e pacote de tecnologia para aventuras e trabalho.",
    whatsapp: "5513991651107",
    status: "Reservado"
  },
  {
    id: crypto.randomUUID(),
    brand: "Volkswagen",
    model: "Nivus Highline",
    year: 2023,
    price: 134900,
    mileage: 18000,
    transmission: "Automatico",
    fuel: "Flex",
    color: "Azul",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
    description: "Compacto com acabamento premium, piloto automatico e assistencias ativas.",
    whatsapp: "5513991651107",
    status: "Disponivel"
  },
  {
    id: crypto.randomUUID(),
    brand: "Honda",
    model: "Civic Touring",
    year: 2021,
    price: 139900,
    mileage: 27000,
    transmission: "Automatico",
    fuel: "Flex",
    color: "Preto",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    description: "Sedan Touring com farois full LED, interior premium e direcao adaptativa.",
    whatsapp: "5513991651107",
    status: "Vendido"
  },
  {
    id: crypto.randomUUID(),
    brand: "Chevrolet",
    model: "Tracker Premier",
    year: 2022,
    price: 129900,
    mileage: 32000,
    transmission: "Automatico",
    fuel: "Flex",
    color: "Vermelho",
    image: "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
    description: "SUV urbano com multimidia, bancos em couro e visual moderno para uso diario.",
    whatsapp: "5513991651107",
    status: "Disponivel"
  },
  {
    id: crypto.randomUUID(),
    brand: "Hyundai",
    model: "Creta Platinum",
    year: 2023,
    price: 144900,
    mileage: 21000,
    transmission: "Automatico",
    fuel: "Flex",
    color: "Cinza",
    image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
    description: "Creta com pacote completo, painel digital e excelente espaco interno.",
    whatsapp: "5513991651107",
    status: "Disponivel"
  },
  {
    id: crypto.randomUUID(),
    brand: "Fiat",
    model: "Toro Volcano",
    year: 2022,
    price: 154900,
    mileage: 41000,
    transmission: "Automatico",
    fuel: "Diesel",
    color: "Branco",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
    description: "Picape intermediaria com boa cacamba, cabine confortavel e estilo marcante.",
    whatsapp: "5513991651107",
    status: "Disponivel"
  },
  {
    id: crypto.randomUUID(),
    brand: "BMW",
    model: "320i GP",
    year: 2021,
    price: 229900,
    mileage: 29000,
    transmission: "Automatico",
    fuel: "Gasolina",
    color: "Azul",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    description: "Sedan premium com acabamento refinado, performance forte e visual esportivo.",
    whatsapp: "5513991651107",
    status: "Disponivel"
  }
];

const state = {
  vehicles: [],
  selectedVehicleId: null,
  activeBrand: "Todos"
};

const vehicleListEl = document.getElementById("vehicleList");
const brandHighlightsEl = document.getElementById("brandHighlights");
const brandFiltersEl = document.getElementById("brandFilters");
const detailsSectionEl = document.getElementById("detailsSection");
const vehicleDetailsEl = document.getElementById("vehicleDetails");
const adminSectionEl = document.getElementById("adminSection");
const adminMenuLinkEl = document.getElementById("adminMenuLink");
const loginBoxEl = document.getElementById("loginBox");
const panelBoxEl = document.getElementById("panelBox");
const loginFormEl = document.getElementById("loginForm");
const logoutBtnEl = document.getElementById("logoutBtn");
const vehicleFormEl = document.getElementById("vehicleForm");
const clearBtnEl = document.getElementById("clearBtn");
const adminVehicleListEl = document.getElementById("adminVehicleList");
const menuToggleEl = document.getElementById("menuToggle");
const headerNavEl = document.getElementById("headerNav");

function brl(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function normalizeWhatsapp(phone) {
  return String(phone).replace(/\D/g, "");
}

function getBrands(vehicles) {
  return [...new Set(vehicles.map((vehicle) => vehicle.brand))].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function getFilteredVehicles() {
  if (state.activeBrand === "Todos") {
    return state.vehicles;
  }

  return state.vehicles.filter((vehicle) => vehicle.brand === state.activeBrand);
}

function syncActiveBrand() {
  const brands = getBrands(state.vehicles);
  if (state.activeBrand !== "Todos" && !brands.includes(state.activeBrand)) {
    state.activeBrand = "Todos";
  }
}

function vehicleSignature(vehicle) {
  return `${vehicle.brand}-${vehicle.model}-${vehicle.year}`.toLowerCase();
}

function ensureSeedVehicles(vehicles) {
  const existing = new Set(vehicles.map(vehicleSignature));
  const missingDefaults = defaultVehicles.filter((vehicle) => !existing.has(vehicleSignature(vehicle)));
  return [...vehicles, ...missingDefaults];
}

function loadVehicles() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    state.vehicles = defaultVehicles;
    saveVehicles();
    localStorage.setItem(SEED_VERSION_KEY, "1");
    return;
  }

  try {
    state.vehicles = JSON.parse(raw);
    if (localStorage.getItem(SEED_VERSION_KEY) !== "1") {
      state.vehicles = ensureSeedVehicles(state.vehicles);
      saveVehicles();
      localStorage.setItem(SEED_VERSION_KEY, "1");
    }
  } catch {
    state.vehicles = defaultVehicles;
    saveVehicles();
    localStorage.setItem(SEED_VERSION_KEY, "1");
  }
}

function saveVehicles() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.vehicles));
}

function isAdminLogged() {
  return localStorage.getItem(ADMIN_SESSION_KEY) === "1";
}

function setAdminSession(isLogged) {
  localStorage.setItem(ADMIN_SESSION_KEY, isLogged ? "1" : "0");
}

function closeHeaderMenu() {
  headerNavEl.classList.remove("is-open");
  menuToggleEl.setAttribute("aria-expanded", "false");
}

function openAdminArea() {
  adminSectionEl.classList.remove("hidden");
  adminSectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleHeaderMenu() {
  const isOpen = headerNavEl.classList.toggle("is-open");
  menuToggleEl.setAttribute("aria-expanded", String(isOpen));
}

function renderCatalog() {
  const filteredVehicles = getFilteredVehicles();

  if (!filteredVehicles.length) {
    vehicleListEl.innerHTML = "<p>Nenhum veiculo encontrado para esta marca.</p>";
    return;
  }

  vehicleListEl.innerHTML = filteredVehicles
    .map(
      (v) => `
      <article class="card">
        <div class="card-media">
          <img src="${v.image}" alt="${v.brand} ${v.model}" />
          <span class="card-brand">${v.brand}</span>
        </div>
        <div class="card-body">
          <span class="status">${v.status}</span>
          <strong>${v.brand} ${v.model}</strong>
          <span class="meta">${v.year} | ${Number(v.mileage).toLocaleString("pt-BR")} km</span>
          <span class="price">${brl(v.price)}</span>
          <button class="btn btn-outline" data-action="details" data-id="${v.id}">Ver informacoes</button>
        </div>
      </article>
    `
    )
    .join("");
}

function renderBrandHighlights() {
  syncActiveBrand();
  const brands = getBrands(state.vehicles);
  brandHighlightsEl.innerHTML = brands.map((brand) => `<span class="brand-pill">${brand}</span>`).join("");
}

function renderBrandFilters() {
  syncActiveBrand();
  const brands = ["Todos", ...getBrands(state.vehicles)];
  brandFiltersEl.innerHTML = brands
    .map(
      (brand) => `
        <button class="filter-chip ${brand === state.activeBrand ? "is-active" : ""}" type="button" data-brand="${brand}">
          ${brand}
        </button>
      `
    )
    .join("");
}

function renderDetails(id) {
  const vehicle = state.vehicles.find((v) => v.id === id);
  if (!vehicle) return;

  state.selectedVehicleId = id;
  const message = encodeURIComponent(
    `Ola, tenho interesse no ${vehicle.brand} ${vehicle.model} ${vehicle.year} anunciado por ${brl(vehicle.price)}.`
  );

  vehicleDetailsEl.innerHTML = `
    <div class="details-grid">
      <img src="${vehicle.image}" alt="${vehicle.brand} ${vehicle.model}" />
      <div>
        <h3>${vehicle.brand} ${vehicle.model}</h3>
        <p class="price">${brl(vehicle.price)}</p>
        <p>${vehicle.description}</p>
        <ul class="list">
          <li><strong>Ano:</strong> ${vehicle.year}</li>
          <li><strong>Quilometragem:</strong> ${Number(vehicle.mileage).toLocaleString("pt-BR")} km</li>
          <li><strong>Cambio:</strong> ${vehicle.transmission}</li>
          <li><strong>Combustivel:</strong> ${vehicle.fuel}</li>
          <li><strong>Cor:</strong> ${vehicle.color}</li>
          <li><strong>Status:</strong> ${vehicle.status}</li>
        </ul>
        <a class="btn btn-primary" target="_blank" rel="noreferrer" href="https://wa.me/${normalizeWhatsapp(vehicle.whatsapp)}?text=${message}">
          Chamar no WhatsApp
        </a>
      </div>
    </div>
  `;

  detailsSectionEl.classList.remove("hidden");
  detailsSectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderAdminList() {
  if (!state.vehicles.length) {
    adminVehicleListEl.innerHTML = "<p>Nenhum veiculo cadastrado.</p>";
    return;
  }

  adminVehicleListEl.innerHTML = state.vehicles
    .map(
      (v) => `
      <div class="admin-item">
        <div>
          <strong>${v.brand} ${v.model}</strong><br />
          <small>${v.year} - ${brl(v.price)} - ${v.status}</small>
        </div>
        <div class="admin-actions">
          <button class="btn btn-outline" data-action="edit" data-id="${v.id}">Editar</button>
          <button class="btn btn-outline" data-action="delete" data-id="${v.id}">Excluir</button>
        </div>
      </div>
    `
    )
    .join("");
}

function clearForm() {
  vehicleFormEl.reset();
  document.getElementById("vehicleId").value = "";
}

function fillForm(vehicle) {
  document.getElementById("vehicleId").value = vehicle.id;
  document.getElementById("brand").value = vehicle.brand;
  document.getElementById("model").value = vehicle.model;
  document.getElementById("year").value = vehicle.year;
  document.getElementById("price").value = vehicle.price;
  document.getElementById("mileage").value = vehicle.mileage;
  document.getElementById("transmission").value = vehicle.transmission;
  document.getElementById("fuel").value = vehicle.fuel;
  document.getElementById("color").value = vehicle.color;
  document.getElementById("image").value = vehicle.image;
  document.getElementById("description").value = vehicle.description;
  document.getElementById("whatsapp").value = vehicle.whatsapp;
  document.getElementById("status").value = vehicle.status;
}

function handleCatalogClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;
  if (action === "details") renderDetails(id);
}

function handleBrandFilterClick(event) {
  const button = event.target.closest("[data-brand]");
  if (!button) return;

  state.activeBrand = button.dataset.brand;
  renderBrandFilters();
  renderCatalog();
}

function handleAdminClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;
  if (!id) return;

  const vehicle = state.vehicles.find((v) => v.id === id);
  if (!vehicle) return;

  if (action === "edit") {
    fillForm(vehicle);
    window.scrollTo({ top: adminSectionEl.offsetTop - 10, behavior: "smooth" });
  }

  if (action === "delete") {
    const confirmed = window.confirm("Deseja excluir este veiculo?");
    if (!confirmed) return;
    state.vehicles = state.vehicles.filter((v) => v.id !== id);
    saveVehicles();
    renderBrandHighlights();
    renderBrandFilters();
    renderCatalog();
    renderAdminList();
  }
}

function updateAdminUI() {
  const logged = isAdminLogged();
  loginBoxEl.classList.toggle("hidden", logged);
  panelBoxEl.classList.toggle("hidden", !logged);

  if (logged) {
    renderAdminList();
  }
}

loginFormEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const user = document.getElementById("adminUser").value.trim();
  const pass = document.getElementById("adminPass").value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    setAdminSession(true);
    updateAdminUI();
    loginFormEl.reset();
    return;
  }

  window.alert("Credenciais invalidas.");
});

logoutBtnEl.addEventListener("click", () => {
  setAdminSession(false);
  updateAdminUI();
});

vehicleFormEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const vehicle = {
    id: document.getElementById("vehicleId").value || crypto.randomUUID(),
    brand: document.getElementById("brand").value.trim(),
    model: document.getElementById("model").value.trim(),
    year: Number(document.getElementById("year").value),
    price: Number(document.getElementById("price").value),
    mileage: Number(document.getElementById("mileage").value),
    transmission: document.getElementById("transmission").value.trim(),
    fuel: document.getElementById("fuel").value.trim(),
    color: document.getElementById("color").value.trim(),
    image: document.getElementById("image").value.trim(),
    description: document.getElementById("description").value.trim(),
    whatsapp: normalizeWhatsapp(document.getElementById("whatsapp").value),
    status: document.getElementById("status").value
  };

  const index = state.vehicles.findIndex((v) => v.id === vehicle.id);
  if (index >= 0) {
    state.vehicles[index] = vehicle;
  } else {
    state.vehicles.unshift(vehicle);
  }

  saveVehicles();
  renderBrandHighlights();
  renderBrandFilters();
  renderCatalog();
  renderAdminList();
  clearForm();
});

clearBtnEl.addEventListener("click", clearForm);
brandFiltersEl.addEventListener("click", handleBrandFilterClick);
adminMenuLinkEl.addEventListener("click", () => {
  closeHeaderMenu();
  openAdminArea();
});
menuToggleEl.addEventListener("click", toggleHeaderMenu);
document.querySelectorAll("#headerNav a").forEach((link) => {
  link.addEventListener("click", closeHeaderMenu);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-menu")) {
    closeHeaderMenu();
  }
});
vehicleListEl.addEventListener("click", handleCatalogClick);
adminVehicleListEl.addEventListener("click", handleAdminClick);

loadVehicles();
renderBrandHighlights();
renderBrandFilters();
renderCatalog();
updateAdminUI();
