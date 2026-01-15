/**
 * Aplicație Dashboard IP Geolocation + Leaflet Map
 */

const btnFetch = document.getElementById('btnFetch');
const btnText = document.getElementById('btnText');
const loader = document.getElementById('loader');
const ipDisplay = document.getElementById('ip-address');
const cityDisplay = document.getElementById('city-name');
const mapSection = document.getElementById('map-section'); // Containerul cardului hărții

// --- Variabile globale pentru Hartă (pentru a păstra starea) ---
let myMap = null;
let myMarker = null;
// -----------------------------------------------------------


async function fetchIPDetails() {
    console.log("--- Începere proces de preluare date și localizare ---");
    toggleLoading(true);

    try {
        // Etapa 1 & 2: Cerere HTTP
        console.log("Etapa 1: Request către API...");
        const response = await fetch('http://ip-api.com/json/');

        if (!response.ok) throw new Error(`Eroare HTTP: ${response.status}`);

        // Etapa 3: Parsare JSON
        const data = await response.json();
        console.log("Etapa 2: Date primite:", data);

        if (data.status === "fail") throw new Error(`API Error: ${data.message}`);

        // Etapa 4: Actualizare Text UI
        console.log("Etapa 3: Actualizare text interfață...");
        ipDisplay.textContent = data.query;
        cityDisplay.textContent = `${data.city}, ${data.country}`; // Afișăm oraș și țară

        // --- Etapa 5: Integrare HARTA ---
        const lat = data.lat;
        const lon = data.lon;
        console.log(`Etapa 4: Inițializare hartă la coordonatele: Lat ${lat}, Lon ${lon}`);
        
        // Facem vizibil containerul hărții
        mapSection.style.display = "block";

        updateMap(lat, lon, data.city, data.isp);
        
        console.log("--- Proces finalizat cu succes! ---");

    } catch (error) {
        console.error("CRITICAL ERROR:", error.message);
        alert(`⚠️ Eroare: ${error.message}\nVerifică consola pentru detalii.`);
        ipDisplay.textContent = "Eroare";
        cityDisplay.textContent = "Eroare";
    } finally {
        toggleLoading(false);
    }
}

// --- Funcție dedicată pentru gestionarea hărții ---
function updateMap(lat, lon, city, isp) {
    // Verificăm dacă harta a fost deja creată
    if (myMap === null) {
        // A. Prima inițializare
        console.log("-> Se creează instanța inițială a hărții Leaflet.");
        
        // 1. Creăm harta și setăm vederea inițială (zoom 13)
        myMap = L.map('map-container').setView([lat, lon], 13);

        // 2. Adăugăm stratul de "tigle" (tiles) de la OpenStreetMap
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(myMap);

        // 3. Adăugăm markerul și un popup
        myMarker = L.marker([lat, lon]).addTo(myMap);
        myMarker.bindPopup(`<b>${city}</b><br>ISP: ${isp}`).openPopup();

    } else {
        // B. Harta există deja, doar o actualizăm
        console.log("-> Harta există. Se actualizează poziția (animat).");
        
        // Folosim flyTo pentru o animație plăcută către noua locație
        myMap.flyTo([lat, lon], 13);
        
        // Mutăm markerul la noile coordonate și actualizăm textul popup-ului
        myMarker.setLatLng([lat, lon])
                .setPopupContent(`<b>${city}</b><br>ISP: ${isp}`)
                .openPopup();
    }

    // FIX IMPORTANT: Uneori Leaflet nu randează corect dacă containerul era ascuns (display:none).
    // Această comandă forțează recalcularea dimensiunilor după ce devine vizibil.
    setTimeout(() => { myMap.invalidateSize(); }, 200);
}


function toggleLoading(isLoading) {
    if (isLoading) {
        btnFetch.disabled = true;
        btnText.textContent = "Se procesează...";
        loader.style.display = "block";
    } else {
        btnFetch.disabled = false;
        btnText.textContent = "Scanare și Localizare";
        loader.style.display = "none";
    }
}

btnFetch.addEventListener('click', fetchIPDetails);