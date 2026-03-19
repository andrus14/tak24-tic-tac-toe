function gameInit () {
    gameState = [
        '', '', '',
        '', '', '',
        '', '', ''
    ];
    currentPlayer = 'X';
    gameResult = undefined;    

    restartBtn.classList.add('hidden');

    cellDivs.forEach(cell => {
        cell.innerText = '';
    });
    messageDiv.innerText = 'Mängib X';
}

const gameBoardDiv = document.getElementById('game-board');
const restartBtn = document.getElementById('restart');
const cellDivs = document.querySelectorAll('div.cell');
const messageDiv = document.getElementById('message');

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

let gameState, currentPlayer, gameResult, message;
gameInit();

gameBoardDiv.addEventListener('click', e => {
    
    if ( e.target.classList.contains('cell') ) {

        const index = e.target.dataset.index;

        if ( !gameResult && !gameState[index] ) {

            e.target.innerText = currentPlayer;
            gameState[index] = currentPlayer;

            message = currentPlayer == 'X' ? 'Mängib O' : 'Mängib X';

            winningConditions.forEach( c => {
                
                if ( gameState[c[0]] && gameState[c[0]] == gameState[c[1]] && gameState[c[0]] == gameState[c[2]] ) {
                    message = 'Võitis ' + currentPlayer;
                    gameResult = currentPlayer;
                }

            });

            if ( !gameState.includes('') && !gameResult ) {
                message = 'Mäng jäi viiki'
                gameResult = 'tie';
            }

            if ( gameResult ) {
                restartBtn.classList.remove('hidden');
            }

            messageDiv.innerText = message;
            currentPlayer = currentPlayer == 'X' ? 'O' : 'X';


        }

    }

});

restartBtn.addEventListener('click', e => {
    gameInit();
});

