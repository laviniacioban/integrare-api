// Selectăm elementele din DOM bazat pe ID-urile din index.html
const btnFetch = document.getElementById('btnFetch');
const ipDisplay = document.getElementById('ip-display');
const cityDisplay = document.getElementById('city-display');

// Variabile pentru a gestiona instanța hărții (pentru a evita duplicarea)
let map = null;
let marker = null;

/**
 * Funcție asincronă pentru a prelua datele de geolocație
 */
async function checkConnection() {
    console.log("Se inițiază scanarea conexiunii...");
    
    // Schimbăm starea butonului în timpul încărcării
    btnFetch.disabled = true;
    btnFetch.textContent = "Se încarcă...";

    try {
        // 1. Apelăm API-ul (http://ip-api.com/json/)
        const response = await fetch('http://ip-api.com/json/');

        // Verificăm dacă răspunsul HTTP este OK (status 200-299)
        if (!response.ok) {
            throw new Error(`Eroare HTTP! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Date primite cu succes:", data);

        // 2. Verificăm dacă API-ul a returnat o eroare internă
        if (data.status === "fail") {
            throw new Error(`API Error: ${data.message}`);
        }

        // 3. Actualizăm elementele text din pagină
        // "query" conține IP-ul, iar "city" orașul conform documentației ip-api
        ipDisplay.textContent = data.query;
        cityDisplay.textContent = data.city;

        // 4. Actualizăm harta interactivă
        updateMap(data.lat, data.lon, data.city);

    } catch (error) {
        // Gestionarea erorilor (afisare în consolă și alertă utilizator)
        console.error("A apărut o problemă la preluarea datelor:", error);
        alert("Nu s-au putut obține datele. Motive posibile:\n- Lipsă conexiune internet\n- Browserul blochează cererile HTTP pe site-uri HTTPS (Mixed Content)\n- API-ul este momentan indisponibil.");
        
        ipDisplay.textContent = "Eroare";
        cityDisplay.textContent = "Eroare";
    } finally {
        // Resetăm butonul indiferent dacă cererea a reușit sau a eșuat
        btnFetch.disabled = false;
        btnFetch.textContent = "Verifică conexiunea";
    }
}

/**
 * Funcție pentru inițializarea sau actualizarea hărții Leaflet
 */
function updateMap(lat, lon, city) {
    // Dacă harta nu a fost încă creată, o inițializăm
    if (map === null) {
        // 'map-container' este ID-ul div-ului din HTML
        map = L.map('map-container').setView([lat, lon], 13);

        // Adăugăm stratul de hărți de la OpenStreetMap
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(map);

        // Adăugăm un marker pe poziția găsită
        marker = L.marker([lat, lon]).addTo(map)
            .bindPopup(`Locație estimată: ${city}`)
            .openPopup();
    } else {
        // Dacă harta există deja (la a doua apăsare de buton), doar mutăm vederea
        map.flyTo([lat, lon], 13);
        marker.setLatLng([lat, lon])
              .setPopupContent(`Locație estimată: ${city}`)
              .openPopup();
    }
}

// Adăugăm evenimentul de click pe buton
btnFetch.addEventListener('click', checkConnection);