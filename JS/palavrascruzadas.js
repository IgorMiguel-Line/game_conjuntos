document.addEventListener('DOMContentLoaded', () => {
    // 1. Definição do Jogo
    const palavrasCruzadas = [
        // Resposta, ID da Pergunta, Início (Linha, Coluna), Direção (H/V)
        { answer: "CARDINALIDADE", id: 1, start: { row: 0, col: 0 }, direction: 'H' },
        { answer: "VAZIO", id: 2, start: { row: 2, col: 0 }, direction: 'V' }, // V cruzado com C de 1
        { answer: "PERTENCE", id: 3, start: { row: 5, col: 5 }, direction: 'H' },
        { answer: "SUBCONJUNTO", id: 4, start: { row: 0, col: 2 }, direction: 'V' }, // S cruzado com R de 1
        { answer: "UNIAO", id: 5, start: { row: 7, col: 0 }, direction: 'H' },
        { answer: "INTERSECAO", id: 6, start: { row: 2, col: 1 }, direction: 'V' }, // T cruzado com A de 1
        { answer: "UNITARIO", id: 7, start: { row: 4, col: 12 }, direction: 'H' },
        { answer: "DISJUNTOS", id: 8, start: { row: 3, col: 14 }, direction: 'V' }, // U cruzado com T de 7
        { answer: "DIAGRAMA", id: 9, start: { row: 10, col: 0 }, direction: 'H' },
        { answer: "FINITO", id: 10, start: { row: 1, col: 9 }, direction: 'V' }, // I cruzado com N de 1
        { answer: "UNIVERSO", id: 11, start: { row: 8, col: 10 }, direction: 'H' }, // E cruzado com O de 6
        { answer: "COMPLEMENTAR", id: 12, start: { row: 12, col: 3 }, direction: 'H' }, // E cruzado com I de 9
        { answer: "DIFERENCA", id: 13, start: { row: 6, col: 12 }, direction: 'V' }, // C cruzado com I de 7
        { answer: "EXTENSAO", id: 14, start: { row: 14, col: 0 }, direction: 'H' }, // O cruzado com C de 12
        { answer: "SUBCONJUNTOS", id: 15, start: { row: 4, col: 4 }, direction: 'V' } // U cruzado com R de 3
    ];

    // 2. Definição das Perguntas
    const perguntas = {
        1: "Qual é o nome do número que conta quantos elementos existem em um conjunto?",
        2: "Como chamamos o conjunto que não possui nenhum elemento?",
        3: "Qual é o símbolo matemático usado para dizer que algo faz parte de um conjunto?",
        4: "Se o conjunto A está completamente dentro do conjunto B, A é o quê de B?",
        5: "Qual operação junta todos os elementos de dois ou mais conjuntos?",
        6: "Qual operação pega apenas os elementos que são comuns aos conjuntos (aqueles que se repetem)?",
        7: "Como se chama o conjunto que tem apenas um único elemento?",
        8: "Dois conjuntos que não têm nada em comum (interseção vazia) são chamados de conjuntos...?",
        9: "Qual é o nome dado à representação gráfica (com círculos) usada para mostrar as relações entre conjuntos?",
        10: "Se um conjunto tem um número limitado de elementos (você consegue contá-los), ele é um conjunto...?",
        11: "Qual é o conjunto que contém todos os elementos que estamos considerando em um problema?",
        12: "Se o conjunto U é o Universo, a operação que pega o que falta em A para se tornar U é o...?",
        13: "Qual operação matemática é representada pelo símbolo de subtração A - B no estudo de conjuntos?",
        14: "Na forma de escrever A = {1, 3, 5}, onde listamos todos os elementos, qual é o método de representação?",
        15: "O Conjunto das Partes de A é formado por todos os ... de A."
    };

    // 3. Configuração da Grade (Tamanho)
    const MAX_ROWS = 15;
    const MAX_COLS = 16;
    const gridEl = document.getElementById('crossword-grid');
    const cluesListEl = document.getElementById('clues-list');
    const checkButton = document.getElementById('check-button');
    const messageEl = document.getElementById('message');
    
    // Matriz 2D para mapear quais células contêm letras
    const solutionGrid = Array(MAX_ROWS).fill(0).map(() => Array(MAX_COLS).fill(''));

    // Configura o CSS Grid para ter o número correto de colunas
    if (gridEl) {
        gridEl.style.gridTemplateColumns = `repeat(${MAX_COLS}, 1fr)`;
    }


    // 4. Funções de Injeção
    
    // Mapeia a grade com as respostas
    const fillSolutionGrid = () => {
        palavrasCruzadas.forEach(word => {
            for (let i = 0; i < word.answer.length; i++) {
                let row = word.start.row;
                let col = word.start.col;
                
                if (word.direction === 'H') {
                    col += i;
                } else { // V
                    row += i;
                }
                
                // Armazena a letra na matriz de solução
                // Garante que o índice exista antes de atribuir
                if (row < MAX_ROWS && col < MAX_COLS) {
                    solutionGrid[row][col] = word.answer[i];
                }
            }
        });
    };

    // Cria as células HTML
    const createGrid = () => {
        let clueStarts = {}; // { 'row-col': id }
        
        // Mapeia onde as perguntas começam para colocar o número na célula
        palavrasCruzadas.forEach(word => {
            clueStarts[`${word.start.row}-${word.start.col}`] = word.id;
        });

        for (let r = 0; r < MAX_ROWS; r++) {
            for (let c = 0; c < MAX_COLS; c++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.id = `cell-${r}-${c}`;
                
                if (solutionGrid[r][c] === '') {
                    // Célula vazia (preta)
                    cell.classList.add('empty');
                } else {
                    // Célula que aceita input
                    const input = document.createElement('input');
                    input.type = 'text';
                    input.maxLength = 1;
                    input.dataset.row = r;
                    input.dataset.col = c;
                    cell.appendChild(input);

                    // Adiciona o número da pergunta se for um ponto de partida
                    if (clueStarts[`${r}-${c}`]) {
                        const clueNumber = document.createElement('span');
                        clueNumber.className = 'clue-number';
                        clueNumber.textContent = clueStarts[`${r}-${c}`];
                        cell.appendChild(clueNumber);
                    }
                }
                if (gridEl) {
                   gridEl.appendChild(cell);
                }
            }
        }
    };

    // Cria a lista de perguntas
    const createClues = () => {
        if (!cluesListEl) return; // Proteção caso o elemento não exista
        
        palavrasCruzadas
            .sort((a, b) => a.id - b.id) // Garante a ordem numérica
            .forEach(word => {
                const li = document.createElement('li');
                // Determina se a palavra é Horizontal ou Vertical
                const directionText = word.direction === 'H' ? 'Horizontal' : 'Vertical';
                li.id = `clue-${word.id}`;
                li.innerHTML = `<strong>${word.id}. (${directionText})</strong> ${perguntas[word.id]}`;
                cluesListEl.appendChild(li);
            });
    };
    
    // 5. Lógica de Verificação
    const checkAnswers = () => {
        let correctCount = 0;
        let totalWords = palavrasCruzadas.length;

        palavrasCruzadas.forEach(word => {
            let isWordCorrect = true;
            let currentAnswer = '';
            
            for (let i = 0; i < word.answer.length; i++) {
                let row = word.start.row;
                let col = word.start.col;
                
                if (word.direction === 'H') {
                    col += i;
                } else {
                    row += i;
                }

                // Pega o input da célula
                const inputEl = document.querySelector(`#cell-${row}-${col} input`);
                const userAnswer = inputEl ? inputEl.value.toUpperCase() : '';
                currentAnswer += userAnswer;
            }

            // Verifica se a palavra inteira corresponde
            if (currentAnswer === word.answer) {
                correctCount++;
                document.getElementById(`clue-${word.id}`).classList.add('solved');
            } else {
                document.getElementById(`clue-${word.id}`).classList.remove('solved');
                isWordCorrect = false;
            }

            // Destaca células corretas/incorretas
            for (let i = 0; i < word.answer.length; i++) {
                let row = word.start.row;
                let col = word.start.col;
                if (word.direction === 'H') { col += i; } else { row += i; }
                const cellInput = document.querySelector(`#cell-${row}-${col} input`);
                if (cellInput) {
                    cellInput.style.backgroundColor = isWordCorrect ? '#e8f5e9' : '#ffebee';
                }
            }
        });

        // Exibe a mensagem de status
        if (correctCount === totalWords) {
            messageEl.innerHTML = `🎉 **Parabéns!** Você acertou todas as ${totalWords} palavras!`;
            messageEl.style.backgroundColor = '#d4edda';
            messageEl.style.color = '#155724';
        } else {
            messageEl.innerHTML = `Você acertou **${correctCount}** de **${totalWords}** palavras. Continue tentando!`;
            messageEl.style.backgroundColor = '#fff3cd';
            messageEl.style.color = '#856404';
        }
    };
    
    // 6. Inicialização
    if (gridEl && cluesListEl && checkButton) {
        fillSolutionGrid();
        createGrid();
        createClues();

        // 7. Event Listener
        checkButton.addEventListener('click', checkAnswers);
    } else {
        console.error("Erro: Um ou mais elementos HTML não foram encontrados (crossword-grid, clues-list, check-button).");
    }
});