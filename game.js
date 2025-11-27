/**
 * 3D Othello Game
 * A visually stunning 3D Othello/Reversi game
 */

(function() {
    'use strict';

    // Constants
    const EMPTY = 0;
    const BLACK = 1;
    const WHITE = 2;
    const DIRECTIONS = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1]
    ];

    // Game State
    let board = [];
    let currentPlayer = BLACK;
    let showHints = true;
    let gameOver = false;

    // DOM Elements
    const boardEl = document.getElementById('board');
    const messageEl = document.getElementById('message');
    const blackScoreEl = document.getElementById('black-score');
    const whiteScoreEl = document.getElementById('white-score');
    const blackPlayerEl = document.getElementById('black-player');
    const whitePlayerEl = document.getElementById('white-player');
    const gameOverOverlay = document.getElementById('game-over');
    const winnerTextEl = document.getElementById('winner-text');
    const finalScoreEl = document.getElementById('final-score');
    const hintsBtn = document.getElementById('hints-btn');

    /**
     * Initialize the game board
     */
    function initBoard() {
        board = Array(8).fill(null).map(() => Array(8).fill(EMPTY));
        board[3][3] = WHITE;
        board[3][4] = BLACK;
        board[4][3] = BLACK;
        board[4][4] = WHITE;
    }

    /**
     * Create floating particles for background effect
     */
    function createParticles() {
        const container = document.getElementById('particles');
        const colors = [
            'rgba(0, 245, 212, 0.6)',
            'rgba(123, 44, 191, 0.6)',
            'rgba(255, 107, 107, 0.6)'
        ];

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (10 + Math.random() * 10) + 's';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            container.appendChild(particle);
        }
    }

    /**
     * Render the game board
     */
    function renderBoard() {
        boardEl.innerHTML = '';
        
        const validMoves = getValidMoves(currentPlayer);
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                
                if (showHints && validMoves.some(m => m.row === row && m.col === col)) {
                    cell.classList.add('valid-move');
                }
                
                if (board[row][col] !== EMPTY) {
                    const disc = document.createElement('div');
                    disc.className = 'disc ' + (board[row][col] === BLACK ? 'black' : 'white');
                    cell.appendChild(disc);
                }
                
                cell.addEventListener('click', () => handleCellClick(row, col));
                boardEl.appendChild(cell);
            }
        }
        
        updateStatus();
    }

    /**
     * Check if position is within board bounds
     */
    function isValidPosition(row, col) {
        return row >= 0 && row < 8 && col >= 0 && col < 8;
    }

    /**
     * Get all discs that would be flipped by placing at (row, col)
     */
    function getFlippedDiscs(row, col, player) {
        if (board[row][col] !== EMPTY) return [];
        
        const opponent = player === BLACK ? WHITE : BLACK;
        const allFlipped = [];
        
        for (const [dr, dc] of DIRECTIONS) {
            const flipped = [];
            let r = row + dr;
            let c = col + dc;
            
            while (isValidPosition(r, c) && board[r][c] === opponent) {
                flipped.push({row: r, col: c});
                r += dr;
                c += dc;
            }
            
            if (flipped.length > 0 && isValidPosition(r, c) && board[r][c] === player) {
                allFlipped.push(...flipped);
            }
        }
        
        return allFlipped;
    }

    /**
     * Get all valid moves for a player
     */
    function getValidMoves(player) {
        const moves = [];
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                if (getFlippedDiscs(row, col, player).length > 0) {
                    moves.push({row, col});
                }
            }
        }
        return moves;
    }

    /**
     * Handle cell click
     */
    function handleCellClick(row, col) {
        if (gameOver) return;
        
        const flipped = getFlippedDiscs(row, col, currentPlayer);
        if (flipped.length === 0) return;
        
        // Place the disc
        board[row][col] = currentPlayer;
        
        // Render board to show placed disc
        renderBoard();
        
        // Animate placed disc
        const cells = document.querySelectorAll('.cell');
        const cellIndex = row * 8 + col;
        const placedDisc = cells[cellIndex].querySelector('.disc');
        if (placedDisc) {
            placedDisc.classList.add('placed');
        }
        
        // Flip discs with animation
        setTimeout(() => {
            flipped.forEach((pos, index) => {
                setTimeout(() => {
                    board[pos.row][pos.col] = currentPlayer;
                    const flipIndex = pos.row * 8 + pos.col;
                    const disc = cells[flipIndex].querySelector('.disc');
                    if (disc) {
                        disc.classList.add('flipping');
                        setTimeout(() => {
                            disc.className = 'disc ' + (currentPlayer === BLACK ? 'black' : 'white');
                        }, 300);
                    }
                }, index * 100);
            });
            
            // Switch player after animations
            setTimeout(() => {
                switchPlayer();
            }, flipped.length * 100 + 400);
        }, 200);
    }

    /**
     * Switch to the next player
     */
    function switchPlayer() {
        currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
        
        const validMoves = getValidMoves(currentPlayer);
        
        if (validMoves.length === 0) {
            // Current player has no moves, switch back
            currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
            const otherMoves = getValidMoves(currentPlayer);
            
            if (otherMoves.length === 0) {
                // No one can move, game over
                endGame();
            } else {
                showMessage((currentPlayer === BLACK ? 'WHITE' : 'BLACK') + ' cannot move! Skipping turn...');
                renderBoard();
            }
        } else {
            renderBoard();
        }
    }

    /**
     * Update the status display
     */
    function updateStatus() {
        let blackCount = 0;
        let whiteCount = 0;
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                if (board[row][col] === BLACK) blackCount++;
                else if (board[row][col] === WHITE) whiteCount++;
            }
        }
        
        blackScoreEl.textContent = blackCount;
        whiteScoreEl.textContent = whiteCount;
        
        blackPlayerEl.classList.toggle('active', currentPlayer === BLACK);
        whitePlayerEl.classList.toggle('active', currentPlayer === WHITE);
    }

    /**
     * Show a temporary message
     */
    function showMessage(msg) {
        messageEl.textContent = msg;
        setTimeout(() => {
            messageEl.textContent = '';
        }, 2000);
    }

    /**
     * End the game and show results
     */
    function endGame() {
        gameOver = true;
        
        let blackCount = 0;
        let whiteCount = 0;
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                if (board[row][col] === BLACK) blackCount++;
                else if (board[row][col] === WHITE) whiteCount++;
            }
        }
        
        let winnerText;
        if (blackCount > whiteCount) {
            winnerText = 'BLACK WINS!';
        } else if (whiteCount > blackCount) {
            winnerText = 'WHITE WINS!';
        } else {
            winnerText = "IT'S A DRAW!";
        }
        
        winnerTextEl.textContent = winnerText;
        finalScoreEl.textContent = `BLACK: ${blackCount} - WHITE: ${whiteCount}`;
        gameOverOverlay.classList.add('show');
    }

    /**
     * Reset the game
     */
    function resetGame() {
        gameOver = false;
        currentPlayer = BLACK;
        gameOverOverlay.classList.remove('show');
        initBoard();
        renderBoard();
    }

    /**
     * Toggle hints display
     */
    function toggleHints() {
        showHints = !showHints;
        hintsBtn.textContent = 'HINTS: ' + (showHints ? 'ON' : 'OFF');
        renderBoard();
    }

    // Event Listeners
    document.getElementById('new-game-btn').addEventListener('click', resetGame);
    document.getElementById('play-again-btn').addEventListener('click', resetGame);
    hintsBtn.addEventListener('click', toggleHints);

    // Initialize game
    createParticles();
    initBoard();
    renderBoard();

})();
