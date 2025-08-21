let transactions = [];
let currentRound = 0;
let score = 0;
let errors = 0;
const maxErrors = 5;

// Cargar dataset
async function loadDataset() {
    try {
        const response = await fetch('dataset.json');
        transactions = await response.json();
        startGame();
    } catch (error) {
        console.error('Error cargando dataset:', error);
    }
}

// Iniciar juego
function startGame() {
    currentRound = 0;
    score = 0;
    errors = 0;
    document.getElementById('score').textContent = score;
    document.getElementById('errors').textContent = errors;
    nextRound();
}

// Siguiente ronda
function nextRound() {
    if (errors >= maxErrors) {
        alert("Perdiste el juego. Demasiados errores.");
        startGame();
        return;
    }

    if (currentRound >= transactions.length) {
        alert("¡Felicidades! Has revisado todas las transacciones.");
        startGame();
        return;
    }

    const tx = transactions[currentRound];
    document.getElementById('transaction').innerHTML = `
        <p><strong>Monto:</strong> $${tx.amount}</p>
        <p><strong>Tipo:</strong> ${tx.type}</p>
        <p><strong>Ubicación:</strong> ${tx.location}</p>
        <p><strong>Hora:</strong> ${tx.time}</p>
    `;
}

// Evaluar decisión del jugador
function evaluateChoice(choice) {
    const tx = transactions[currentRound];

    // Convertir el valor numérico (0 o 1) a booleano para compararlo correctamente
    const correct = Boolean(tx.isFraud) === (choice === 'fraud');

    if (correct) {
        score++;
    } else {
        errors++;
    }

    document.getElementById('score').textContent = score;
    document.getElementById('errors').textContent = errors;

    currentRound++;
    nextRound();
}

// Event listeners
document.getElementById('fraudBtn').addEventListener('click', () => evaluateChoice('fraud'));
document.getElementById('legitBtn').addEventListener('click', () => evaluateChoice('legit'));

// Iniciar juego al cargar
window.onload = loadDataset;
