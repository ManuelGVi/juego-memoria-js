// ============================================
// 🎮 JUEGO DE MEMORIA - PRÁCTICA DE JAVASCRIPT
// ============================================
// PASO 1: DECLARAR VARIABLES GLOBALES
// ============================================
// 1.1 Array con 8 emojis diferentes para las cartas
const emojis = ['🐶', '🐱', '🦊', '🐸', '🐵', '🐼', '🦁', '🐷'];
// 1.2 Variables de estado del juego
let cards = []; // Array que contendrá todas las cartas
let flippedCards = []; // Array para las cartas volteadas (máximo 2)
let matchedPairs = 0; // Contador de pares encontrados
let moves = 0; // Contador de movimientos
let canFlip = true; // Bandera para controlar si se pueden voltear cartas
// PASO 2: FUNCIÓN PRINCIPAL - INICIALIZAR EL JUEGO
// ============================================
function initGame() {
 // TODO: 2.1 Crear el contenedor principal (#game-container)
const gameContainer = document.createElement('div');
gameContainer.id = 'game-container';
document.body.appendChild(gameContainer);
 // TODO: 2.2 Llamar a las funciones para crear cada parte
 createHeader(gameContainer);
 createGameBoard(gameContainer);
 createButtons(gameContainer);
 createModal();
 // TODO: 2.3 Iniciar el juego
 startNewGame();
}
// PASO 3: CREAR EL HEADER CON TÍTULO Y ESTADÍSTICAS
// ============================================
function createHeader(container) {
 // TODO: 3.1 Crear div con clase 'game-header'
 const header = document.createElement('div');
 header.className = 'game-header';
 // TODO: 3.2 Crear h1 con el título '🧠 Juego de Memoria'
 const title = document.createElement ('h1');
 title.textContent = '🧠 Juego de Memoria';
 // TODO: 3.3 Crear div de estadísticas con clase 'stats'
const stats = document.createElement('div');
stats.className = 'stats';
stats.innerHTML = `<div class="stat-item">Movimientos: <span id="moves">0</span></div>
    <div class="stat-item">Pares: <span id="pairs">0/8</span></div>`;

 // TODO: 3.4 Agregar todo al header y el header al container
 header.appendChild(title);
 header.appendChild(stats);
 container.appendChild(header);
}
// PASO 4: CREAR EL TABLERO DE JUEGO
// ============================================
function createGameBoard(container) {
 // TODO: 4.1 Crear div con clase 'game-board' e id 'game-board'
 const board = document.createElement('div');
 board.className = 'game-board';
 board.id = 'game-board';
 // TODO: 4.2 Agregar el tablero al container
 container.appendChild(board);
}
// PASO 5: CREAR BOTONES DE CONTROL
// ============================================
function createButtons(container) {
 // TODO: 5.1 Crear div con clase 'buttons'
 const btnDiv = document.createElement('div');
 btnDiv.className = 'buttons';

 // TODO: 5.2 Crear botón de reiniciar
const btnRestart = document.createElement('button');
btnRestart.textContent = '🔄 Reiniciar';
btnRestart.onclick = startNewGame;
 // TODO: 5.3 Agregar botón al div y el div al container
 btnDiv.appendChild(btnRestart);
 container.appendChild(btnDiv)
}
// PASO 6: CREAR MODAL DE VICTORIA
// ============================================
function createModal() {
 // TODO: 6.1 Crear div con clase 'modal' e id 'victory-modal'
const modal = document.createElement('div');
modal.className = 'modal';
modal.id = 'victory-modal';
 // TODO: 6.2 Crear div con clase 'modal-content'
const content = document.createElement('div');
  content.className = 'modal-content';
  content.innerHTML = `
    <h2>🎉 ¡Felicidades!</h2>
    <p>Has completado el juego</p>
    <p id="final-moves"></p>
    <button id="close-modal">Cerrar</button>
    <button id="play-again">Jugar de nuevo</button>
  `;
 // TODO: 6.3 Agregar modal-content al modal
 modal.appendChild(content);
 // TODO: 6.4 Agregar modal al body
 document.body.appendChild(modal);
 //Eventos de los botones
 document.getElementById('close-modal').onclick = closeModal;
  document.getElementById('play-again').onclick = function() {
    closeModal();
    startNewGame();
  };
}
// PASO 7: INICIAR NUEVO JUEGO
// ============================================
function startNewGame() {
 // TODO: 7.1 Resetear todas las variables a su estado inicial
 moves = 0;
 matchedPairs = 0;
 flippedCards = [];
 canFlip = true;
 // TODO: 7.2 Actualizar las estadísticas en pantalla
 updateStats();
 // TODO: 7.3 Crear el array de cartas
 cards = createCards();
 // TODO: 7.4 Mezclar las cartas
 shuffleCards(cards);
 // TODO: 7.5 Renderizar el tablero
 renderBoard();
}
// PASO 8: CREAR ARRAY DE CARTAS
// ============================================
function createCards() {
 // TODO: 8.1 Duplicar el array de emojis para crear pares
const allEmojis = [...emojis,...emojis];
 // TODO: 8.2 Crear un array de objetos carta
  return allEmojis.map((emoji, idx) => ({
    id: idx + '-' + Math.random().toString(36).substr(2, 5),
    emoji,
    flipped: false,
    matched: false
  }));
}
// PASO 9: MEZCLAR CARTAS (Algoritmo de Fisher-Yates)
// ============================================
function shuffleCards(array) {
  // 9.1 Implementar el algoritmo de Fisher-Yates
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
// PASO 10: RENDERIZAR EL TABLERO
// ============================================
function renderBoard() {
 // TODO: 10.1 Obtener el elemento del tablero
 const board = document.getElementById('game-board');
 // TODO: 10.2 Limpiar el tablero (innerHTML = '')
 board.innerHTML = '';
 // TODO: 10.3 Para cada carta en el array cards:
 cards.forEach(card => {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card';
    cardDiv.dataset.id = card.id;

    if (card.flipped || card.matched) {
      cardDiv.classList.add('flipped');
      cardDiv.innerHTML = `<span>${card.emoji}</span>`;
    } else {
      cardDiv.innerHTML = `<span>?</span>`;
    }

    if (card.matched) {
      cardDiv.classList.add('matched');
    }

    cardDiv.onclick = () => flipCard(card.id);
    board.appendChild(cardDiv);
  });}
// PASO 11: VOLTEAR UNA CARTA
// ============================================
function flipCard(cardId) {
 // TODO: 11.1 VALIDACIONES (return si alguna es verdadera)
  if (!canFlip) return;
  if (flippedCards.length === 2) return;
  const card = cards.find(c => c.id === cardId);
  if (card.flipped || card.matched) return;

  // 11.3 Voltear la carta
  card.flipped = true;
  flippedCards.push(card);
  renderBoard();

  // 11.4 Si hay 2 cartas volteadas:
  if (flippedCards.length === 2) {
    moves++;
    updateStats();
    checkMatch();
  }
}
// PASO 12: VERIFICAR SI HAY COINCIDENCIA
// ============================================
function checkMatch() {
 canFlip = false;
 const [card1, card2] = flippedCards;
 // TODO: 12.1 Si los emojis coinciden:
 if (card1.emoji === card2.emoji) {
 setTimeout(() => {
      card1.matched = true;
      card2.matched = true;
      matchedPairs++;
      flippedCards = [];
      updateStats();
      renderBoard();
      canFlip = true;
      if (matchedPairs === emojis.length) {
        showVictory();
      }
    }, 500);
 } else {
setTimeout(() => {
      card1.flipped = false;
      card2.flipped = false;
      flippedCards = [];
      renderBoard();
      canFlip = true;
    }, 1000);
 }
}
// PASO 13: ACTUALIZAR ESTADÍSTICAS
// ============================================
function updateStats() {
  document.getElementById('moves').textContent = moves;
  document.getElementById('pairs').textContent = `${matchedPairs}/${emojis.length}`;
}
// PASO 14: MOSTRAR MODAL DE VICTORIA
// ============================================
function showVictory() {
  const modal = document.getElementById('victory-modal');
  document.getElementById('final-moves').textContent = `Lo completaste en ${moves} movimientos`;
  modal.classList.add('show');
}
// PASO 15: CERRAR MODAL
// ============================================
function closeModal() {
  const modal = document.getElementById('victory-modal');
  if (modal) modal.classList.remove('show');
}
// PASO 16: INICIAR EL JUEGO AL CARGAR LA PÁGINA
// ============================================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGame);
} else {
  initGame();
}