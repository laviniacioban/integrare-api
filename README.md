# 🌐 Network Insights & Geolocation Dashboard

## 📝 Descriere
Această aplicație este o utilitate web interactivă concepută pentru a oferi utilizatorilor informații instantanee despre conexiunea lor la internet. Printr-o singură interacțiune, aplicația identifică adresa IP publică, locația geografică (orașul) și afișează poziția pe o hartă interactivă.

## 🔌 API Utilizat
Proiectul utilizează serviciul [IP-API](http://ip-api.com/), un punct de acces JSON gratuit care furnizează metadate despre adresele IP. 
- **Endpoint**: `http://ip-api.com/json/`
- **Date extrase**: Adresa IP (`query`), orașul (`city`) și coordonatele geografice (`lat`, `lon`).

## 🚀 Cum se utilizează
1. Descarcă fișierele proiectului într-un folder local.
2. Deschide fișierul `index.html` folosind orice browser web modern.
3. **Apasă butonul "Verifică conexiunea"** pentru a declanșa procesul de scanare. 
4. Aplicația va afișa automat IP-ul tău în chenarul stâng, orașul în chenarul drept și va centra harta pe locația detectată.

## 🛠️ Tehnologii
- **Frontend**: HTML5, CSS3 (Custom Dashboard Design).
- **Interactivitate**: JavaScript (Async/Await, Fetch API).
- **Hărți**: Leaflet.js & OpenStreetMap.

## Atenție
Pe hartă este marcat ORAȘUL în care vă aflați, nu ADRESA voastră. 