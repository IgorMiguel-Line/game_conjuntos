// ⚠️ ATENÇÃO: Verifique se os caminhos das suas imagens estão corretos.
const cardImages = [
    '../IMG/1.png', 
    '../IMG/2.png',
    '../IMG/3.png',
    '../IMG/4.png',
    '../IMG/5.png',
    '../IMG/6.png',
    '../IMG/7.png',
    '../IMG/8.png',
    '../IMG/9.png',
    '../IMG/10.png'
];

const gameBoard = document.querySelector('.game-board');
const matchesSpan = document.getElementById('matches');
const attemptsSpan = document.getElementById('attempts');

let cardsArray = [];
let flippedCards = [];
let matchesFound = 0;
let attempts = 0;
let lockBoard = false;

/**
 * Embaralha um array usando o algoritmo de Fisher-Yates (Knuth).
 */
function shuffle(array) {
    let currentIndex = array.length, randomIndex;

    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]
        ];
    }
    return array;
}

/**
 * Cria o array de cartas dobrando as imagens e embaralhando.
 */
function createCards() {
    const pairs = [...cardImages, ...cardImages];
    cardsArray = shuffle(pairs);
}

/**
 * Renderiza as cartas no tabuleiro.
 */
function renderCards() {
    gameBoard.innerHTML = '';
    
    cardsArray.forEach((imagePath, index) => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.dataset.cardImage = imagePath;
        cardElement.dataset.index = index;
        
        // Adiciona o listener de clique no elemento CARD
        cardElement.addEventListener('click', flipCard);

        cardElement.innerHTML = `
            <div class="card-inner">
                <div class="card-front card-face">
                    <img src="${imagePath}" alt="Imagem de jogo da memória">
                </div>
                <div class="card-back card-face">
                    ?
                </div>
            </div>
        `;
        gameBoard.appendChild(cardElement);
    });
}

/**
 * Lida com o clique na carta, virando-a.
 */
function flipCard() {
    // Se o tabuleiro estiver bloqueado ou a carta já estiver virada/pareada, saia.
    if (lockBoard || this.classList.contains('flipped') || this.classList.contains('matched')) {
        return;
    }

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        attempts++;
        attemptsSpan.textContent = attempts;
        lockBoard = true;
        
        checkMatch();
    }
}

/**
 * Checa se as duas cartas viradas formam um par.
 */
function checkMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.cardImage === card2.dataset.cardImage;

    if (isMatch) {
        match(card1, card2);
    } else {
        unflip(card1, card2);
    }
}

/**
 * Ação de par encontrado.
 */
function match(card1, card2) {
    matchesFound++;
    matchesSpan.textContent = matchesFound;

    // Adiciona a classe 'matched'. A classe 'flipped' permanece, 
    // mantendo a carta virada para a frente.
    card1.classList.add('matched');
    card2.classList.add('matched');
    
    resetFlippedCards(); 
    
    if (matchesFound === cardImages.length) {
        setTimeout(() => alert(`🎉 Parabéns! Você encontrou todos os ${matchesFound} pares em ${attempts} tentativas!`), 500);
    }
}

/**
 * Ação de desvirar cartas (não é um par).
 */
function unflip(card1, card2) {
    setTimeout(() => {
        // Remove o estado 'flipped', virando a carta para o verso.
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        resetFlippedCards();
    }, 1000); // 1 segundo de espera
}

/**
 * Reseta o estado das cartas viradas e o bloqueio do tabuleiro.
 */
function resetFlippedCards() {
    [flippedCards, lockBoard] = [[], false];
}

/**
 * Função principal para iniciar ou reiniciar o jogo.
 */
function resetGame() {
    flippedCards = [];
    matchesFound = 0;
    attempts = 0;
    lockBoard = false;
    
    matchesSpan.textContent = matchesFound;
    attemptsSpan.textContent = attempts;

    createCards();
    renderCards();
}

// Inicia o jogo quando a página carrega
resetGame();