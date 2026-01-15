// Selectăm elementele din DOM (HTML)
const btn = document.getElementById('btnFetch');
const resultDiv = document.getElementById('result');
const ipSpan = document.getElementById('ip-address');
const citySpan = document.getElementById('city-name');

// Adăugăm un eveniment de tip click pe buton
btn.addEventListener('click', () => {
    // Schimbăm textul butonului în timpul încărcării
    btn.textContent = 'Se încarcă...';

    // Apelăm API-ul extern
    fetch('http://ip-api.com/json/')
        .then(response => {
            if (!response.ok) {
                throw new Error('Eroare la comunicarea cu serverul.');
            }
            return response.json();
        })
        .then(data => {
            // "query" este cheia pentru IP în acest API specific
            ipSpan.textContent = data.query;
            // "city" este cheia pentru oraș
            citySpan.textContent = data.city;
            
            // Facem vizibil div-ul cu rezultate
            resultDiv.style.display = 'block';
            btn.textContent = 'Actualizează Datele';
        })
        .catch(error => {
            console.error('Eroare:', error);
            alert('A apărut o problemă. Asigură-te că nu ești pe o conexiune HTTPS care blochează cererile HTTP simple.');
            btn.textContent = 'Încearcă din nou';
        });
});