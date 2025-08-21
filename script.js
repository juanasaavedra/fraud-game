/*
 * script.js – core game logic (versión robusta)
 * - Asegura que los listeners se registren aunque cambie el orden de carga.
 * - Convierte isFraud (0/1) a boolean al evaluar.
 * - Muestra mensajes claros si falta algún elemento.
 */

(function attachWhenReady() {
  // Intenta enlazar todo cuando el DOM esté listo.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // De respaldo absoluto si por alguna razón anterior falla:
  window.addEventListener('load', () => {
    if (!state._initialized) init(true);
  });
})();

const state = {
  dataset: [],
  currentIndex: 0,
  score: 0,
  errors: 0,
  maxErrors: 5,
  _initialized: false
};

function qs(id) {
  const el = document.getElementById(id);
  if (!el) console.error(`[FraudGame] No se encontró #${id} en el DOM.`);
  return el;
}

function init(fromOnLoad = false) {
  if (state._initialized) return;
  // Cache de elementos
  state.instructionsEl = qs('instructions');
  state.gameEl = qs('game');
  state.gameOverEl = qs('gameover');
  state.scoreEl = qs('score');
  state.errorsEl = qs('errors');
  state.transactionEl = qs('transaction');
  state.feedbackEl = qs('feedback');
  state.finalScoreEl = qs('finalScore');

  state.startBtn = qs('startBtn');
  state.fraudBtn = qs('fraudBtn');
  state.legitBtn = qs('legitBtn');
  state.restartBtn = qs('restartBtn');

  // Si falta el botón de comenzar, no podemos seguir
  if (!state.startBtn) return;

  // Listeners (los registramos solo una vez)
  state.startBtn.addEventListener('click', async () => {
    safeHide(state.instructionsEl);
    await loadDataset();
    resetGame();
    safeShow(state.gameEl);
    showTransaction();
  });

  if (state.fraudBtn) {
    state.fraudBtn.addEventListener('click', () => evaluateChoice('fraud'));
  }
  if (state.legitBtn) {
    state.legitBtn.addEventListener('click', () => evaluateChoice('legit'));
  }
  if (state.restartBtn) {
    state.restartBtn.addEventListener('click', () => restartGame());
  }

  state._initialized = true;
  if (fromOnLoad) console.warn('[FraudGame] init ejecutado en window.onload (fallback).');
}

function safeShow(el) { if (el) el.style.display = 'block'; }
function safeHide(el) { if (el) el.style.display = 'none'; }

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function renderTransaction(tx) {
  const amount = Number(tx.amount);
  const amountText = isFinite(amount) ? amount.toFixed(2) : String(tx.amount);
  return `
    <h3>Transacción #${tx.id}</h3>
    <ul>
      <li><strong>Monto:</strong> $${amountText}</li>
      <li><strong>Ciudad:</strong> ${tx.location}</li>
      <li><strong>Hora del día:</strong> ${tx.hour}:00</li>
      <li><strong>Tarjeta presente:</strong> ${tx.cardPresent ? 'Sí' : 'No'}</li>
      <li><strong>Transacciones previas (24h):</strong> ${tx.pastTx}</li>
      <li><strong>Puntuación de riesgo IP:</strong> ${tx.ipRiskScore}</li>
    </ul>
  `;
}

function updateScoreboard() {
  if (state.scoreEl) state.scoreEl.textContent = `Puntuación: ${state.score}`;
  if (state.errorsEl) state.errorsEl.textContent = `Errores: ${state.errors}/${state.maxErrors}`;
}

function showTransaction() {
  if (state.currentIndex >= state.dataset.length) {
    endGame();
    return;
  }
  const tx = state.dataset[state.currentIndex];
  if (state.transactionEl) state.transactionEl.innerHTML = renderTransaction(tx);
  if (state.feedbackEl) state.feedbackEl.textContent = '';
}

function evaluateChoice(choice) {
  const tx = state.dataset[state.currentIndex];
  // Conversión correcta 0/1 → boolean
  const correct = Boolean(tx.isFraud) === (choice === 'fraud');

  if (correct) {
    state.score += 1;
    if (state.feedbackEl) {
      state.feedbackEl.style.color = '#8bc34a';
      state.feedbackEl.textContent = '¡Correcto!';
    }
  } else {
    state.errors += 1;
    if (state.feedbackEl) {
      state.feedbackEl.style.color = '#f44336';
      state.feedbackEl.textContent = 'Incorrecto.';
    }
  }
  updateScoreboard();
  state.currentIndex += 1;

  if (state.errors >= state.maxErrors) {
    setTimeout(endGame, 600);
  } else {
    setTimeout(showTransaction, 600);
  }
}

function endGame() {
  safeHide(state.gameEl);
  safeShow(state.gameOverEl);
  if (state.finalScoreEl) {
    const s = state.score;
    const e = state.errors;
    state.finalScoreEl.textContent =
      `Obtuviste ${s} punto${s !== 1 ? 's' : ''} antes de acumular ${e} error${e !== 1 ? 'es' : ''}.`;
  }
}

function resetGame() {
  state.score = 0;
  state.errors = 0;
  state.currentIndex = 0;
  state.dataset = shuffle(state.dataset || []);
  updateScoreboard();
}

function restartGame() {
  resetGame();
  safeHide(state.gameOverEl);
  safeShow(state.gameEl);
  showTransaction();
}

async function loadDataset() {
  // 1) Intento estándar (funciona en GitHub Pages)
  try {
    const res = await fetch('dataset.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.dataset = shuffle(Array.isArray(data) ? data : []);
    if (!state.dataset.length) throw new Error('Dataset vacío o inválido.');
    return;
  } catch (e) {
    console.warn('[FraudGame] fetch dataset.json falló, intento con dataset.js', e);
  }
  // 2) Fallback para entorno file:// o rutas distintas
  if (typeof datasetData !== 'undefined' && Array.isArray(datasetData) && datasetData.length) {
    state.dataset = shuffle(datasetData.slice());
    return;
  }
  alert('No se pudieron cargar los datos del juego. Verifica dataset.json o dataset.js.');
}
