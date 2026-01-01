// WRITE YOUR JS CODE HERE
//-- Today in Space--//
var apiKey = "WRVLlXi2eMDBqwcvO4anZmoMTh1VqeebfE8QcoVb";
var apodImage = document.getElementById("apod-image");
var apodTitle = document.getElementById("apod-title");
var apodDateDetail = document.getElementById("apod-date-detail");
var apodDateInfo = document.getElementById("apod-date-info");
var apodExplanation = document.getElementById("apod-explanation");
var apodCopyright = document.getElementById("apod-copyright");
var apodDateInput = document.getElementById("apod-date-input");
var loadDateBtn = document.getElementById("load-date-btn");
var todayBtn = document.getElementById("today-apod-btn");
async function fetchAPOD(date) {
  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`
    );
    const data = await response.json();
    apodImage.src = data.url;
    apodImage.alt = data.title;
    apodTitle.textContent = data.title;
    apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
    apodDateInfo.textContent = data.date;
    apodExplanation.textContent = data.explanation;
    apodCopyright.textContent = data.copyright
      ? `© ${data.copyright}`
      : "© NASA";
  } catch (error) {
    console.error("Error fetching APOD:", error);
  }
}
loadDateBtn.addEventListener("click", () => {
  const date = apodDateInput.value;
  if (date) {
    fetchAPOD(date);
  }
});
todayBtn.addEventListener("click", () => {
  const today = new Date().toISOString().split("T")[0];
  apodDateInput.value = today;
  fetchAPOD(today);
});
fetchAPOD(new Date().toISOString().split("T")[0]);
//--Launches--//
document.addEventListener("DOMContentLoaded", () => {
  //Navigation (Sidebar)
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll(".app-section");

  if (!navLinks.length || !sections.length) return;

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.dataset.target;
      sections.forEach((section) => {
        section.classList.add("hidden");
      });
      const activeSection = document.getElementById(target);
      if (activeSection) {
        activeSection.classList.remove("hidden");
      }
      navLinks.forEach((item) => {
        item.classList.remove("bg-blue-500/10", "text-blue-400");
        item.classList.add("text-slate-300");
      });
      link.classList.add("bg-blue-500/10", "text-blue-400");
      link.classList.remove("text-slate-300");
    });
  });
  //Launches API
  var API_URL =
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";

  var featuredContainer = document.getElementById("featured-launch");
  var launchesGrid = document.getElementById("launches-grid");

  if (!featuredContainer || !launchesGrid) return;
  var DEFAULT_IMAGE = "https://via.placeholder.com/400x250?text=Rocket";
  function formatDate(date) {
    if (!date) return "TBD";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }
  function formatTime(date) {
    if (!date) return "TBD";
    return new Date(date).toUTCString().split(" ")[4];
  }
  function getImageUrl(launch) {
    if (launch.image && launch.image.image_url) {
      return launch.image.image_url;
    } else if (launch.pad && launch.pad.image && launch.pad.image.image_url) {
      return launch.pad.image.image_url;
    } else if (
      launch.rocket &&
      launch.rocket.configuration &&
      launch.rocket.configuration.image_url
    ) {
      return launch.rocket.configuration.image_url;
    } else {
      return DEFAULT_IMAGE;
    }
  }
  function renderFeaturedLaunch(launch) {
    const imageUrl = getImageUrl(launch);
    featuredContainer.innerHTML = `
      <div class="bg-slate-800/30 border border-slate-700 rounded-3xl p-6 grid lg:grid-cols-2 gap-6">
        <div>
          <div class="flex gap-3 mb-4">
            <span class="px-4 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
              Featured Launch
            </span>
            <span class="px-4 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
              ${launch.status?.abbrev || "TBD"}
            </span>
          </div>

          <h3 class="text-2xl font-bold mb-2">${launch.name}</h3>
          <p class="text-slate-400 mb-4">
            ${launch.launch_service_provider?.name || "Unknown"} —
            ${launch.rocket?.configuration?.name || "Unknown"}
          </p>
          <p class="text-slate-300">
            ${launch.mission?.description || "No mission description available"}
          </p>
        </div>
        <img
          src="${imageUrl}"
          alt="${launch.name}"
          onerror="this.src='${DEFAULT_IMAGE}'"
          class="rounded-2xl w-full h-72 object-cover"
        />

      </div>
    `;
  }
  function renderLaunchCard(launch) {
    const imageUrl = getImageUrl(launch);
    return `
      <div class="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-blue-500/40 transition">
        <img
          src="${imageUrl}"
          alt="${launch.name}"
          onerror="this.src='${DEFAULT_IMAGE}'"
          class="rounded-lg mb-3 w-full h-40 object-cover"
        />
        <h4 class="font-bold mb-2 line-clamp-2">
          <i class="fas fa-rocket text-slate-400 mr-1"></i>
          ${launch.name}
        </h4>
        <p class="text-sm text-slate-400 mb-3">
          <i class="fas fa-building mr-1"></i>
          ${launch.launch_service_provider?.name || "Unknown"}
        </p>

        <div class="text-sm text-slate-300 space-y-2">
          <div class="flex items-center gap-2">
            <i class="fas fa-calendar-alt text-slate-400"></i>
            <span>${formatDate(launch.net)}</span>
          </div>

          <div class="flex items-center gap-2">
            <i class="fas fa-clock text-slate-400"></i>
            <span>${formatTime(launch.net)}</span>
          </div>

          <div class="flex items-center gap-2">
            <i class="fas fa-map-marker-alt text-slate-400"></i>
            <span>${launch.pad?.name || "TBD"}</span>
          </div>
        </div>

      </div>
    `;
  }
  async function loadLaunches() {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      const launches = data.results;
      if (!launches.length) return;
      renderFeaturedLaunch(launches[0]);
      launchesGrid.innerHTML = launches.slice(1).map(renderLaunchCard).join("");
    } catch (error) {
      console.error("Failed to load launches:", error);
    }
  }
  loadLaunches();
});
// Planets
const API_BASE = "https://solar-system-opendata-proxy.vercel.app/api";
let planetsData = [];
const planetFacts = {
  mercury: [
    "Smallest planet in our solar system",
    "Has no atmosphere to retain heat",
    "One day lasts 59 Earth days",
    "Named after Roman messenger god",
  ],
  venus: [
    "Hottest planet in solar system",
    "Rotates backward compared to other planets",
    "Day is longer than its year",
    "Covered in thick toxic clouds",
  ],
  earth: [
    "Only known planet with liquid water",
    "Atmosphere contains 78% nitrogen",
    "Magnetic field protects from solar wind",
    "Formed 4.54 billion years ago",
  ],
  mars: [
    "Known as the Red Planet",
    "Has the largest volcano in solar system",
    "Home to the deepest canyon",
    "Possible past water presence",
  ],
  jupiter: [
    "Largest planet in solar system",
    "Great Red Spot is a giant storm",
    "Has 79 known moons",
    "Made mostly of hydrogen and helium",
  ],
  saturn: [
    "Famous for spectacular ring system",
    "Least dense planet - would float in water",
    "Has 82 confirmed moons",
    "Winds can reach 1,800 km/h",
  ],
  uranus: [
    "Rotates on its side",
    "Coldest planetary atmosphere",
    "Has 13 known rings",
    "Discovered by William Herschel in 1781",
  ],
  neptune: [
    "Farthest planet from the Sun",
    "Has the strongest winds in solar system",
    "Takes 165 years to orbit the Sun",
    "Beautiful deep blue color from methane",
  ],
};
const planetColors = {
  mercury: "#eab308",
  venus: "#f97316",
  earth: "#3b82f6",
  mars: "#ef4444",
  jupiter: "#fb923c",
  saturn: "#facc15",
  uranus: "#06b6d4",
  neptune: "#2563eb",
};
const planetDescriptions = {
  mercury:
    "Mercury is the smallest planet in our solar system and closest to the Sun. It has no atmosphere and experiences extreme temperature variations.",
  venus:
    "Venus is the second planet from the Sun and the hottest planet in our solar system. Its thick atmosphere traps heat in a runaway greenhouse effect.",
  earth:
    "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 71% is covered with water.",
  mars: "Mars is the fourth planet from the Sun, known as the Red Planet due to iron oxide on its surface. It has the largest volcano and canyon in the solar system.",
  jupiter:
    "Jupiter is the largest planet in our solar system, a gas giant with a famous Great Red Spot storm that has raged for hundreds of years.",
  saturn:
    "Saturn is the sixth planet from the Sun, famous for its spectacular ring system. It is the least dense planet and would float in water.",
  uranus:
    "Uranus is the seventh planet from the Sun and rotates on its side. It has a pale blue color due to methane in its atmosphere.",
  neptune:
    "Neptune is the eighth and farthest planet from the Sun. It has the strongest winds in the solar system and a beautiful deep blue color.",
};
async function fetchPlanets() {
  try {
    const response = await fetch(`${API_BASE}/planets`);
    const data = await response.json();
    planetsData = data.bodies.filter((body) => body.isPlanet);

    renderPlanetsGrid();
    selectPlanet("earth");
  } catch (error) {
    console.log("API Error Details:", error.message);
    const grid = document.getElementById("planets-grid");
    if (grid) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-8">
          <p class="text-red-400">Failed to load planets</p>
        </div>
      `;
    }
  }
}
function renderPlanetsGrid() {
  const grid = document.getElementById("planets-grid");
  if (!grid) return;
  grid.innerHTML = planetsData
    .map((planet) => {
      let name;
      if (planet.englishName) {
        name = planet.englishName.toLowerCase();
      } else {
        name = "unknown";
      }
      let color;
      if (planetColors[name]) {
        color = planetColors[name];
      } else {
        color = "#94a3b8";
      }
      let au;
      if (planet.semimajorAxis) {
        au = (planet.semimajorAxis / 149597870.7).toFixed(2);
      } else {
        au = "N/A";
      }
      return `
        <div class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
             data-planet-id="${name}"
             style="--planet-color: ${color}"
             onmouseover="this.style.borderColor='${color}80'"
             onmouseout="this.style.borderColor='#334155'"
             onclick="selectPlanet('${name}')">
          <div class="relative mb-3 h-24 flex items-center justify-center">
            <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                 src="./assets/images/${name}.png"
                 alt="${planet.englishName}"
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Ccircle cx=%2250%22 cy=%2250%22 r=%2240%22 fill=%22${color}%22/%3E%3C/svg%3E'"/>
          </div>
          <h4 class="font-semibold text-center text-sm">${planet.englishName}</h4>
          <p class="text-xs text-slate-400 text-center">${au} AU</p>
        </div>
      `;
    })
    .join("");
}
function selectPlanet(planetId) {
  const planet = planetsData.find(
    (p) => p.englishName.toLowerCase() === planetId
  );
  if (!planet) return;
  const color = planetColors[planetId] || "#94a3b8";
  const img = document.getElementById("planet-detail-image");
  if (img) {
    img.src = `./assets/images/${planetId}.png`;
    img.alt = planet.englishName;
    img.onerror = function () {
      this.src = "images/placeholder.png";
    };
  }
  document.getElementById("planet-detail-name").textContent =
    planet.englishName;
  document.getElementById("planet-detail-description").textContent =
    planetDescriptions[planetId] || "";
  document.getElementById("planet-distance").textContent = formatDistance(
    planet.semimajorAxis
  );
  document.getElementById("planet-radius").textContent =
    formatNum(planet.meanRadius) + " km";
  document.getElementById("planet-mass").textContent = formatMass(planet.mass);
  if (planet.density) {
    document.getElementById("planet-density").textContent =
      planet.density.toFixed(2) + " g/cm³";
  } else {
    document.getElementById("planet-density").textContent = "N/A";
  }
  document.getElementById("planet-orbital-period").textContent = formatDays(
    planet.sideralOrbit
  );
  document.getElementById("planet-rotation").textContent = formatHours(
    planet.sideralRotation
  );
  let moonsCount = 0;
  if (planet.moons) {
    moonsCount = planet.moons.length;
  }
  document.getElementById("planet-moons").textContent = moonsCount;
  if (planet.gravity) {
    document.getElementById("planet-gravity").textContent =
      planet.gravity.toFixed(1) + " m/s²";
  } else {
    document.getElementById("planet-gravity").textContent = "N/A";
  }
  document.getElementById("planet-discoverer").textContent =
    planet.discoveredBy || "Known since antiquity";
  document.getElementById("planet-discovery-date").textContent =
    planet.discoveryDate || "Ancient";
  document.getElementById("planet-body-type").textContent =
    planet.bodyType || "Planet";
  if (planet.vol) {
    document.getElementById("planet-volume").textContent =
      formatNum(planet.vol.volValue) + " km³";
  } else {
    document.getElementById("planet-volume").textContent = "N/A";
  }
  const factsEl = document.getElementById("planet-facts");
  if (factsEl && planetFacts[planetId]) {
    factsEl.innerHTML = planetFacts[planetId]
      .map(
        (fact) => `
        <li class="flex items-start">
          <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
          <span class="text-slate-300">${fact}</span>
        </li>
      `
      )
      .join("");
  }
  if (planet.perihelion) {
    document.getElementById("planet-perihelion").textContent = formatDistance(
      planet.perihelion
    );
  } else {
    document.getElementById("planet-perihelion").textContent = "N/A";
  }
  if (planet.aphelion) {
    document.getElementById("planet-aphelion").textContent = formatDistance(
      planet.aphelion
    );
  } else {
    document.getElementById("planet-aphelion").textContent = "N/A";
  }
  if (planet.eccentricity) {
    document.getElementById("planet-eccentricity").textContent =
      planet.eccentricity.toFixed(4);
  } else {
    document.getElementById("planet-eccentricity").textContent = "N/A";
  }
  if (planet.inclination) {
    document.getElementById("planet-inclination").textContent =
      planet.inclination.toFixed(2) + "°";
  } else {
    document.getElementById("planet-inclination").textContent = "N/A";
  }
  if (planet.axialTilt) {
    document.getElementById("planet-axial-tilt").textContent =
      planet.axialTilt.toFixed(2) + "°";
  } else {
    document.getElementById("planet-axial-tilt").textContent = "N/A";
  }
  if (planet.avgTemp) {
    document.getElementById("planet-temp").textContent =
      (planet.avgTemp - 273.15).toFixed(0) + "°C";
  } else {
    document.getElementById("planet-temp").textContent = "N/A";
  }
  if (planet.escape) {
    document.getElementById("planet-escape").textContent =
      (planet.escape / 1000).toFixed(1) + " km/s";
  } else {
    document.getElementById("planet-escape").textContent = "N/A";
  }
  if (planet.mass) {
    document.getElementById("planet-mass").textContent = formatMass(
      planet.mass
    );
  } else {
    document.getElementById("planet-mass").textContent = "N/A";
  }
  document.querySelectorAll(".planet-card").forEach((card) => {
    card.classList.remove("ring-2", "ring-blue-500");
  });
  const selected = document.querySelector(`[data-planet-id="${planetId}"]`);
  if (selected) {
    selected.classList.add("ring-2", "ring-blue-500");
  }
}
function updateText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
const THOUSAND = 10 ** 3;
const MILLION = 10 ** 6;
const BILLION = 10 ** 9;
function formatNum(num) {
  if (num == null) return "N/A";
  if (num >= BILLION) {
    return (num / BILLION).toFixed(2) + "B";
  }
  if (num >= MILLION) {
    return (num / MILLION).toFixed(2) + "M";
  }
  if (num >= THOUSAND) {
    return (num / THOUSAND).toFixed(2) + "K";
  }
  return num.toFixed(2);
}
function formatDistance(km) {
  if (km == null) return "N/A";
  if (km >= MILLION) {
    return (km / MILLION).toFixed(1) + "M km";
  }
  if (km >= THOUSAND) {
    return (km / THOUSAND).toFixed(0) + "K km";
  }
  return km.toFixed(0) + " km";
}
function formatMass(massObj) {
  if (!massObj) return "N/A";
  const exp = massObj.massExponent;
  const val = massObj.massValue;
  return `${val.toFixed(5)} × 10^${exp} kg`;
}
function formatDays(days) {
  if (!days) return "N/A";
  if (days > 365.25) return (days / 365.25).toFixed(1) + " years";
  return days.toFixed(1) + " days";
}
function formatHours(hours) {
  if (!hours) return "N/A";
  if (hours > 24) return (hours / 24).toFixed(1) + " days";
  return hours.toFixed(1) + " hours";
}
document.addEventListener("DOMContentLoaded", fetchPlanets);
window.selectPlanet = selectPlanet;
window.fetchPlanets = fetchPlanets;
