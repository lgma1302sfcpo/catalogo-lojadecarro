const STORAGE_KEY = "leo_multimarcas_catalog";
const ADMIN_SESSION_KEY = "leo_admin_session";
const SEED_VERSION_KEY = "leo_multimarcas_seed_v3";
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

const sampleGallery = (image) => [image, image, image, image, image, image];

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
    gallery: sampleGallery("https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80"),
    style: "Sedan",
    code: "8571001",
    city: "Santos - SP",
    description: "Sedan completo, revisado e pronto para rodar no litoral paulista.",
    options: ["Airbag", "Ar condicionado", "Freio ABS", "Multimidia", "Camera de re", "Banco em couro"],
    observations: "Corolla com procedencia, boa manutencao e visual executivo para quem busca conforto no uso diario.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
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
    gallery: sampleGallery("https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80"),
    style: "SUV",
    code: "8571002",
    city: "Santos - SP",
    description: "SUV com teto panoramico, bancos em couro e chave presencial.",
    options: ["Airbag", "Multimidia", "Sensor de estacionamento", "Piloto automatico", "Banco em couro", "Farol em LED"],
    observations: "Compass com pacote equilibrado entre conforto, altura e presenca visual para cidade e estrada.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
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
    gallery: sampleGallery("https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80"),
    style: "Picape",
    code: "8571003",
    city: "Santos - SP",
    description: "Pick-up revisada, altura elevada, tracao 4x4 e pacote de tecnologia para aventuras e trabalho.",
    options: ["Airbag", "4x4", "Controle de tracao", "Camera de re", "Banco em couro", "Central multimidia"],
    observations: "Ranger pronta para uso profissional ou lazer, com mecanica forte e boa lista de equipamentos.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
    whatsapp: "5513991651107",
    status: "Reservado"
  },
  {
    id: crypto.randomUUID(),
    brand: "Volkswagen",
    model: "T-Cross 200 TSI",
    year: 2025,
    price: 139900,
    mileage: 25263,
    transmission: "Automatico",
    fuel: "A/G",
    color: "Prata",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80"
    ],
    style: "SUV",
    code: "8572833",
    city: "Santos - SP",
    description: "Volkswagen T-Cross 200 TSI 1.0 Flex 12V 5p Aut. com visual moderno, boa altura do solo e conjunto ideal para cidade e estrada.",
    options: [
      "Air-Bag",
      "Alarme",
      "Ar Condicionado",
      "Freio ABS",
      "Trava Eletrica",
      "Vidro Eletrico",
      "Direcao Eletrica",
      "Limp. e Desembacador traseiro",
      "Retrovisor Eletrico",
      "Sensor de Estacionamento",
      "Piloto Automatico",
      "Kit Multimidia",
      "Assistente de partida em rampa",
      "Controle eletronico de estabilidade",
      "Entrada USB",
      "Air-Bag lateral",
      "Farol de Led",
      "Ar quente",
      "Banco com regulagem de altura",
      "Computador de Bordo",
      "Controle de Tracao",
      "Controle de velocidade",
      "Encosto de cabeca traseiro",
      "Volante com regulagem de altura"
    ],
    observations:
      "Volkswagen T-Cross 200 TSI 1.0 Flex 12V 5p Aut. na cor Prata, ano 2024/2025 com 25.263 km. Veiculo periciado e revisado. Gostou deste carro? Temos uma equipe especializada pronta para te atender no WhatsApp e apresentar todos os detalhes com rapidez.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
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
    gallery: sampleGallery("https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80"),
    style: "Sedan",
    code: "8571005",
    city: "Santos - SP",
    description: "Sedan Touring com farois full LED, interior premium e direcao adaptativa.",
    options: ["Airbag", "Multimidia", "Farol full LED", "Banco eletrico", "ACC", "Painel digital"],
    observations: "Civic com pegada mais refinada para quem quer conforto, tecnologia e boa revenda.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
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
    gallery: sampleGallery("https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80"),
    style: "SUV",
    code: "8571006",
    city: "Santos - SP",
    description: "SUV urbano com multimidia, bancos em couro e visual moderno para uso diario.",
    options: ["Airbag", "MyLink", "Sensor de estacionamento", "Banco em couro", "Camera de re", "Carregador USB"],
    observations: "Tracker para quem busca SUV compacto com bom uso urbano e acabamento bem resolvido.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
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
    gallery: sampleGallery("https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80"),
    style: "SUV",
    code: "8571007",
    city: "Santos - SP",
    description: "Creta com pacote completo, painel digital e excelente espaco interno.",
    options: ["Airbag", "Painel digital", "Central multimidia", "Camera 360", "Piloto automatico", "Farol em LED"],
    observations: "Creta com bom equilibrio entre visual, tecnologia embarcada e conforto interno.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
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
    gallery: sampleGallery("https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80"),
    style: "Picape",
    code: "8571008",
    city: "Santos - SP",
    description: "Picape intermediaria com boa cacamba, cabine confortavel e estilo marcante.",
    options: ["Airbag", "4x4", "Multimidia", "Controle de tracao", "Sensor de estacionamento", "Piloto automatico"],
    observations: "Toro para quem quer presenca de picape com conforto de uso urbano.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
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
    gallery: sampleGallery("https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"),
    style: "Sedan",
    code: "8571009",
    city: "Santos - SP",
    description: "Sedan premium com acabamento refinado, performance forte e visual esportivo.",
    options: ["Airbag", "Banco em couro", "Painel digital", "Farol LED", "Multimidia", "Modo de conducao"],
    observations: "320i com proposta premium para quem quer dirigibilidade e imagem forte.",
    sellerName: "Leo Multimarcas1313",
    sellerAddress: "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: "(13) 99165-1107",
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
const productPageEl = document.getElementById("productPage");
const productDetailsEl = document.getElementById("productDetails");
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
const navLinks = [...document.querySelectorAll("#headerNav a")];
const mainSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function brl(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function normalizeWhatsapp(phone) {
  return String(phone).replace(/\D/g, "");
}

function vehicleSignature(vehicle) {
  return `${vehicle.brand}-${vehicle.model}-${vehicle.year}`.toLowerCase();
}

function ensureVehicleShape(vehicle) {
  return {
    ...vehicle,
    gallery: Array.isArray(vehicle.gallery) && vehicle.gallery.length ? vehicle.gallery : sampleGallery(vehicle.image),
    style: vehicle.style || "Seminovo",
    code: vehicle.code || String(vehicle.id).replace(/\D/g, "").slice(0, 7) || "8570000",
    city: vehicle.city || "Santos - SP",
    options: Array.isArray(vehicle.options) && vehicle.options.length ? vehicle.options : ["Airbag", "Freio ABS", "Ar condicionado", "Multimidia"],
    observations: vehicle.observations || vehicle.description,
    sellerName: vehicle.sellerName || "Leo Multimarcas1313",
    sellerAddress: vehicle.sellerAddress || "Av. Siqueira Campos, 185 - Macuco, Santos - SP",
    sellerPhone: vehicle.sellerPhone || "(13) 99165-1107"
  };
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

function ensureSeedVehicles(vehicles) {
  const enriched = vehicles.map(ensureVehicleShape);
  const existing = new Set(enriched.map(vehicleSignature));
  const missingDefaults = defaultVehicles.filter((vehicle) => !existing.has(vehicleSignature(vehicle)));
  return [...enriched, ...missingDefaults.map(ensureVehicleShape)];
}

function loadVehicles() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    state.vehicles = defaultVehicles.map(ensureVehicleShape);
    saveVehicles();
    localStorage.setItem(SEED_VERSION_KEY, "1");
    return;
  }

  try {
    state.vehicles = JSON.parse(raw).map(ensureVehicleShape);
    if (localStorage.getItem(SEED_VERSION_KEY) !== "1") {
      state.vehicles = ensureSeedVehicles(state.vehicles);
      saveVehicles();
      localStorage.setItem(SEED_VERSION_KEY, "1");
    }
  } catch {
    state.vehicles = defaultVehicles.map(ensureVehicleShape);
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

function setActiveNav(targetId) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${targetId}`;
    link.classList.toggle("is-active", isActive);
  });
}

function updateActiveNavFromScroll() {
  if (!productPageEl.classList.contains("hidden")) {
    setActiveNav("catalogo");
    return;
  }

  let currentId = "catalogo";
  for (const section of mainSections) {
    const top = section.getBoundingClientRect().top;
    if (top <= 180) {
      currentId = section.id;
    }
  }
  setActiveNav(currentId);
}

function renderCatalog() {
  const filteredVehicles = getFilteredVehicles();

  if (!filteredVehicles.length) {
    vehicleListEl.innerHTML = "<p>Nenhum veiculo encontrado para esta marca.</p>";
    return;
  }

  vehicleListEl.innerHTML = filteredVehicles
    .map(
      (vehicle) => `
      <article class="card">
        <div class="card-media">
          <img src="${vehicle.image}" alt="${vehicle.brand} ${vehicle.model}" />
          <span class="card-brand">${vehicle.brand}</span>
        </div>
        <div class="card-body">
          <span class="status">${vehicle.status}</span>
          <strong>${vehicle.brand} ${vehicle.model}</strong>
          <span class="meta">${vehicle.year} | ${Number(vehicle.mileage).toLocaleString("pt-BR")} km</span>
          <span class="price">${brl(vehicle.price)}</span>
          <button class="btn btn-outline" data-action="details" data-id="${vehicle.id}">Ver informacoes</button>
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

function hideProductPage() {
  productPageEl.classList.add("hidden");
  productDetailsEl.innerHTML = "";
}

function renderProductPage(id, updateHistory = true) {
  const vehicle = state.vehicles.find((item) => item.id === id);
  if (!vehicle) {
    hideProductPage();
    return;
  }

  state.selectedVehicleId = id;
  const message = encodeURIComponent(
    `Ola, tenho interesse no ${vehicle.brand} ${vehicle.model} ${vehicle.year} anunciado por ${brl(vehicle.price)}.`
  );

  productDetailsEl.innerHTML = `
    <article class="product-shell">
      <div class="product-topbar">
        <button class="btn btn-outline" type="button" data-action="back-to-stock">Voltar ao estoque</button>
        <button class="btn btn-primary" type="button" data-action="share-product">Compartilhar</button>
      </div>
      <div class="product-header">
        <div>
          <p class="product-brandline">${vehicle.brand}</p>
          <h1>${vehicle.brand} ${vehicle.model}</h1>
          <p class="product-subtitle">${vehicle.fuel} | ${vehicle.transmission} | ${vehicle.style}</p>
        </div>
        <div class="product-pricebox">
          <span>Preco</span>
          <strong>${brl(vehicle.price)}</strong>
        </div>
      </div>
      <div class="product-gallery">
        <div class="product-main-image">
          <img src="${vehicle.gallery[0]}" alt="${vehicle.brand} ${vehicle.model}" />
        </div>
        <div class="product-thumbs">
          ${vehicle.gallery
            .map(
              (image, index) => `
            <button class="product-thumb ${index === 0 ? "is-active" : ""}" type="button" data-action="thumb" data-image="${image}">
              <img src="${image}" alt="${vehicle.brand} ${vehicle.model} ${index + 1}" />
            </button>
          `
            )
            .join("")}
        </div>
      </div>
      <div class="product-layout">
        <div class="product-specs">
          <div class="product-spec"><span>Ano</span><strong>${vehicle.year}/${vehicle.year}</strong></div>
          <div class="product-spec"><span>Quilometragem</span><strong>${Number(vehicle.mileage).toLocaleString("pt-BR")} km</strong></div>
          <div class="product-spec"><span>Combustivel</span><strong>${vehicle.fuel}</strong></div>
          <div class="product-spec"><span>Cambio</span><strong>${vehicle.transmission}</strong></div>
          <div class="product-spec"><span>Estilo</span><strong>${vehicle.style}</strong></div>
          <div class="product-spec"><span>Codigo</span><strong>${vehicle.code}</strong></div>
          <div class="product-spec"><span>Cor</span><strong>${vehicle.color}</strong></div>
          <div class="product-spec"><span>Cidade</span><strong>${vehicle.city}</strong></div>
        </div>
        <aside class="product-sidebar">
          <div class="seller-card">
            <span class="brands-label">Sobre o vendedor</span>
            <strong>${vehicle.sellerName}</strong>
            <p>${vehicle.sellerAddress}</p>
            <p>${vehicle.sellerPhone}</p>
            <div class="seller-actions">
              <a class="btn btn-primary" target="_blank" rel="noreferrer" href="https://wa.me/${normalizeWhatsapp(vehicle.whatsapp)}?text=${message}">
                Falar no WhatsApp
              </a>
              <a class="btn btn-outline" href="#catalogo" data-action="back-to-stock-link">Ver estoque</a>
            </div>
          </div>
        </aside>
      </div>
      <section class="product-block">
        <h2>Opcionais</h2>
        <div class="product-options">
          ${vehicle.options.map((option) => `<span>${option}</span>`).join("")}
        </div>
      </section>
      <section class="product-block">
        <h2>Observacoes do vendedor</h2>
        <p>${vehicle.observations}</p>
      </section>
    </article>
  `;

  productPageEl.classList.remove("hidden");
  if (updateHistory) {
    const url = new URL(window.location.href);
    url.searchParams.set("car", id);
    window.history.pushState({}, "", url);
  }
  setActiveNav("catalogo");
  productPageEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeProductPage(updateHistory = true) {
  hideProductPage();
  state.selectedVehicleId = null;
  if (updateHistory) {
    const url = new URL(window.location.href);
    url.searchParams.delete("car");
    window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  updateActiveNavFromScroll();
}

function renderDetails(id) {
  const vehicle = state.vehicles.find((v) => v.id === id);
  if (!vehicle) return;

  vehicleDetailsEl.innerHTML = `
    <div class="details-grid">
      <img src="${vehicle.image}" alt="${vehicle.brand} ${vehicle.model}" />
      <div>
        <h3>${vehicle.brand} ${vehicle.model}</h3>
        <p class="price">${brl(vehicle.price)}</p>
        <p>${vehicle.description}</p>
      </div>
    </div>
  `;

  detailsSectionEl.classList.add("hidden");
}

function renderAdminList() {
  if (!state.vehicles.length) {
    adminVehicleListEl.innerHTML = "<p>Nenhum veiculo cadastrado.</p>";
    return;
  }

  adminVehicleListEl.innerHTML = state.vehicles
    .map(
      (vehicle) => `
      <div class="admin-item">
        <div>
          <strong>${vehicle.brand} ${vehicle.model}</strong><br />
          <small>${vehicle.year} - ${brl(vehicle.price)} - ${vehicle.status}</small>
        </div>
        <div class="admin-actions">
          <button class="btn btn-outline" data-action="edit" data-id="${vehicle.id}">Editar</button>
          <button class="btn btn-outline" data-action="delete" data-id="${vehicle.id}">Excluir</button>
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
  if (action === "details") {
    renderDetails(id);
    renderProductPage(id);
  }
}

function handleProductPageClick(event) {
  const button = event.target.closest("button, a");
  if (!button) return;

  const action = button.dataset.action;
  if (action === "back-to-stock" || action === "back-to-stock-link") {
    event.preventDefault();
    closeProductPage();
  }

  if (action === "share-product") {
    const vehicle = state.vehicles.find((item) => item.id === state.selectedVehicleId);
    if (!vehicle) return;
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({ title: `${vehicle.brand} ${vehicle.model}`, text: vehicle.description, url: shareUrl }).catch(() => {});
      return;
    }
    navigator.clipboard.writeText(shareUrl).then(() => window.alert("Link copiado."), () => window.alert("Nao foi possivel copiar o link."));
  }

  if (action === "thumb") {
    const mainImage = productPageEl.querySelector(".product-main-image img");
    if (!mainImage) return;
    mainImage.src = button.dataset.image;
    mainImage.alt = button.querySelector("img")?.alt || mainImage.alt;
    productPageEl.querySelectorAll(".product-thumb").forEach((thumb) => thumb.classList.remove("is-active"));
    button.classList.add("is-active");
  }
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

function openProductFromUrl() {
  const url = new URL(window.location.href);
  const carId = url.searchParams.get("car");
  if (!carId) {
    hideProductPage();
    return;
  }
  renderProductPage(carId, false);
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

  const vehicle = ensureVehicleShape({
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
  });

  const index = state.vehicles.findIndex((item) => item.id === vehicle.id);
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
productPageEl.addEventListener("click", handleProductPageClick);
adminMenuLinkEl.addEventListener("click", () => {
  closeHeaderMenu();
  openAdminArea();
});
menuToggleEl.addEventListener("click", toggleHeaderMenu);
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeHeaderMenu();
    setActiveNav(link.getAttribute("href").replace("#", ""));
    if (!productPageEl.classList.contains("hidden") && link.getAttribute("href") !== "#catalogo") {
      const url = new URL(window.location.href);
      url.searchParams.delete("car");
      window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
      hideProductPage();
    }
  });
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-menu")) {
    closeHeaderMenu();
  }
});
window.addEventListener("scroll", updateActiveNavFromScroll, { passive: true });
window.addEventListener("popstate", openProductFromUrl);
vehicleListEl.addEventListener("click", handleCatalogClick);
adminVehicleListEl.addEventListener("click", handleAdminClick);

loadVehicles();
renderBrandHighlights();
renderBrandFilters();
renderCatalog();
renderDetails(state.vehicles[0]?.id);
openProductFromUrl();
updateAdminUI();
updateActiveNavFromScroll();
