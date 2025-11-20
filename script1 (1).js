document.getElementById('calorieForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Impedisce il ricaricamento della pagina

    // 1. Recupera i valori dai campi di input
    const gender = document.getElementById('gender').value;
    const age = parseFloat(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const activityLevel = document.getElementById('activity').value;

    let bmr = 0; // Metabolismo Basale (BMR)

    // 2. Calcolo del BMR (Harris-Benedict modificata)
    if (gender === 'male') {
        // Uomo: BMR = 88.362 + (13.397 * peso) + (4.799 * altezza) - (5.677 * età)
        bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else if (gender === 'female') {
        // Donna: BMR = 447.593 + (9.247 * peso) + (3.098 * altezza) - (4.330 * età)
        bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }

    // 3. Fattori di attività (per calcolare il TDEE)
    let activityFactor = 1.0;
    switch (activityLevel) {
        case 'sedentary':
            activityFactor = 1.2;
            break;
        case 'light':
            activityFactor = 1.375;
            break;
        case 'moderate':
            activityFactor = 1.55;
            break;
        case 'very_active':
            activityFactor = 1.725;
            break;
        case 'extra_active':
            activityFactor = 1.9;
            break;
    }

    // 4. Calcolo del TDEE (Fabbisogno Calorico Totale Giornaliero)
    const tdee = bmr * activityFactor;

    // 5. Visualizza il risultato
    const resultDiv = document.getElementById('result');
    
    // Arrotonda il risultato all'intero più vicino
    const tdeeRounded = Math.round(tdee);

    resultDiv.innerHTML = `
        <p>Il tuo Metabolismo Basale (BMR) è: **${Math.round(bmr)} kcal/giorno**</p>
        <p>Il tuo Fabbisogno Calorico Giornaliero (TDEE) è: **${tdeeRounded} kcal/giorno**</p>
    `;
    resultDiv.style.display = 'block'; // Rende visibile il risultato
});