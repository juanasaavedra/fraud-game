/*
 * script.js – core game logic for the fraud detection game.
 *
 * The script loads a synthetic dataset (dataset.json) generated at build
 * time. Each record contains basic transaction attributes along with a
 * binary label indicating whether the transaction is fraudulent (1) or
 * legitimate (0). During each round the player must guess the label. A
 * correct guess earns a point; an incorrect guess increments the error
 * counter. After five mistakes the game ends.
 */

document.addEventListener('DOMContentLoaded', () => {
  const instructionsEl = document.getElementById('instructions');
  const gameEl = document.getElementById('game');
  const gameOverEl = document.getElementById('gameover');
  const scoreEl = document.getElementById('score');
  const errorsEl = document.getElementById('errors');
  const transactionEl = document.getElementById('transaction');
  const feedbackEl = document.getElementById('feedback');
  const finalScoreEl = document.getElementById('finalScore');

  const startBtn = document.getElementById('startBtn');
  const fraudBtn = document.getElementById('fraudBtn');
  const legitBtn = document.getElementById('legitBtn');
  const restartBtn = document.getElementById('restartBtn');

  let dataset = [];
  let currentIndex = 0;
  let score = 0;
  let errors = 0;
  const maxErrors = 5;

  // Shuffle an array in-place using Fisher–Yates algorithm
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Render the current transaction's attributes as a formatted list
  function renderTransaction(tx) {
    return `\
      <h3>Transacción #${tx.id}</h3>
      <ul>
        <li><strong>Monto:</strong> $${tx.amount.toFixed(2)}</li>
        <li><strong>Ciudad:</strong> ${tx.location}</li>
        <li><strong>Hora del día:</strong> ${tx.hour}:00</li>
        <li><strong>Tarjeta presente:</strong> ${tx.cardPresent ? 'Sí' : 'No'}</li>
        <li><strong>Transacciones previas (24h):</strong> ${tx.pastTx}</li>
        <li><strong>Puntuación de riesgo IP:</strong> ${tx.ipRiskScore}</li>
      </ul>
    `;
  }

  function updateScoreboard() {
    scoreEl.textContent = `Puntuación: ${score}`;
    errorsEl.textContent = `Errores: ${errors}/${maxErrors}`;
  }

  function showTransaction() {
    if (currentIndex >= dataset.length) {
      // Dataset exhausted – end game
      endGame();
      return;
    }
    const tx = dataset[currentIndex];
    transactionEl.innerHTML = renderTransaction(tx);
    feedbackEl.textContent = '';
  }

  function evaluateChoice(choice) {
    const tx = dataset[currentIndex];
    const correct = tx.isFraud === (choice === 'fraud');
    if (correct) {
      score += 1;
      feedbackEl.style.color = '#8bc34a';
      feedbackEl.textContent = '¡Correcto!';
    } else {
      errors += 1;
      feedbackEl.style.color = '#f44336';
      feedbackEl.textContent = 'Incorrecto.';
    }
    updateScoreboard();
    currentIndex += 1;
    if (errors >= maxErrors) {
      setTimeout(() => {
        endGame();
      }, 600);
    } else {
      // Brief pause before next transaction
      setTimeout(() => {
        showTransaction();
      }, 600);
    }
  }

  function endGame() {
    gameEl.style.display = 'none';
    gameOverEl.style.display = 'block';
    finalScoreEl.textContent = `Obtuviste ${score} punto${score !== 1 ? 's' : ''} antes de acumular ${errors} error${errors !== 1 ? 'es' : ''}.`;
  }

  function restartGame() {
    score = 0;
    errors = 0;
    currentIndex = 0;
    dataset = shuffle(dataset);
    updateScoreboard();
    gameOverEl.style.display = 'none';
    gameEl.style.display = 'block';
    showTransaction();
  }

  // Load dataset from JSON file
  async function loadDataset() {
    try {
      const res = await fetch('dataset.json');
      if (!res.ok) throw new Error(`Error al cargar los datos: ${res.status}`);
      const data = await res.json();
      dataset = shuffle(data);
    } catch (err) {
      // If running from a file:// URL, fetch will fail due to CORS. In that
      // case, fall back to the globally defined datasetData from dataset.js.
      if (typeof datasetData !== 'undefined') {
        dataset = shuffle(datasetData);
      } else {
        console.error(err);
        alert('No se pudieron cargar los datos del juego.');
      }
    }
  }

  // Event listeners
  startBtn.addEventListener('click', async () => {
    // Hide instructions, show loading, and start game once dataset is loaded
    instructionsEl.style.display = 'none';
    await loadDataset();
    score = 0;
    errors = 0;
    currentIndex = 0;
    updateScoreboard();
    gameEl.style.display = 'block';
    showTransaction();
  });

  fraudBtn.addEventListener('click', () => {
    evaluateChoice('fraud');
  });

  legitBtn.addEventListener('click', () => {
    evaluateChoice('legit');
  });

  restartBtn.addEventListener('click', () => {
    restartGame();
  });
});