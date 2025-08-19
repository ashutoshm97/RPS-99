
// Rock Paper Scissors X99 Game Logic
// All game logic functions and variables are defined here.


// Player move types and values
let playerOneMoveOneType, playerOneMoveTwoType, playerOneMoveThreeType;
let playerTwoMoveOneType, playerTwoMoveTwoType, playerTwoMoveThreeType;
let playerOneMoveOneValue, playerOneMoveTwoValue, playerOneMoveThreeValue;
let playerTwoMoveOneValue, playerTwoMoveTwoValue, playerTwoMoveThreeValue;


// Checks if a move type is valid
const isValidMoveType = (moveType) => ['rock', 'paper', 'scissors'].includes(moveType);


// Checks if a move value is valid (between 1 and 99)
const isValidMoveValue = (moveValue) => moveValue >= 1 && moveValue <= 99;


// Checks if the sum of all move values is between 1 and 99
const isValidMoveSum = (moveOneValue, moveTwoValue, moveThreeValue) => {
    const total = moveOneValue + moveTwoValue + moveThreeValue;
    return total >= 1 && total <= 99;
}


// Sets the moves for a player if all inputs are valid
const setPlayerMoves = (
    player, moveOneType, moveOneValue, moveTwoType, moveTwoValue, moveThreeType, moveThreeValue
) => {
    if (
        !moveOneType || !moveOneValue || !moveTwoType || !moveTwoValue || !moveThreeType || !moveThreeValue ||
        !isValidMoveType(moveOneType) || !isValidMoveType(moveTwoType) || !isValidMoveType(moveThreeType) ||
        !isValidMoveValue(moveOneValue) || !isValidMoveValue(moveTwoValue) || !isValidMoveValue(moveThreeValue) ||
        !isValidMoveSum(moveOneValue, moveTwoValue, moveThreeValue)
    ) {
        return;
    }
    if (player === 'Player One') {
        playerOneMoveOneType = moveOneType;
        playerOneMoveOneValue = moveOneValue;
        playerOneMoveTwoType = moveTwoType;
        playerOneMoveTwoValue = moveTwoValue;
        playerOneMoveThreeType = moveThreeType;
        playerOneMoveThreeValue = moveThreeValue;
    } else if (player === 'Player Two') {
        playerTwoMoveOneType = moveOneType;
        playerTwoMoveOneValue = moveOneValue;
        playerTwoMoveTwoType = moveTwoType;
        playerTwoMoveTwoValue = moveTwoValue;
        playerTwoMoveThreeType = moveThreeType;
        playerTwoMoveThreeValue = moveThreeValue;
    }
}



// Determines the winner of a round
const getRoundWinner = (roundNumber) => {
    let playerOneMove, playerTwoMove, playerOneMoveValue, playerTwoMoveValue;
    switch (roundNumber) {
        case 1:
            playerOneMove = playerOneMoveOneType;
            playerTwoMove = playerTwoMoveOneType;
            playerOneMoveValue = playerOneMoveOneValue;
            playerTwoMoveValue = playerTwoMoveOneValue;
            break;
        case 2:
            playerOneMove = playerOneMoveTwoType;
            playerTwoMove = playerTwoMoveTwoType;
            playerOneMoveValue = playerOneMoveTwoValue;
            playerTwoMoveValue = playerTwoMoveTwoValue;
            break;
        case 3:
            playerOneMove = playerOneMoveThreeType;
            playerTwoMove = playerTwoMoveThreeType;
            playerOneMoveValue = playerOneMoveThreeValue;
            playerTwoMoveValue = playerTwoMoveThreeValue;
            break;
        default:
            return null;
    }
    // If any move is missing, return null
    if (!playerOneMove || !playerTwoMove || !playerOneMoveValue || !playerTwoMoveValue) {
        return null;
    }
    // If move types are the same, compare values
    if (playerOneMove === playerTwoMove) {
        if (playerOneMoveValue === playerTwoMoveValue) return 'Tie';
        return playerOneMoveValue > playerTwoMoveValue ? 'Player One' : 'Player Two';
    }
    // Standard RPS rules
    if (
        (playerOneMove === 'rock' && playerTwoMove === 'scissors') ||
        (playerOneMove === 'paper' && playerTwoMove === 'rock') ||
        (playerOneMove === 'scissors' && playerTwoMove === 'paper')
    ) {
        return 'Player One';
    }
    return 'Player Two';
}


// Determines the overall winner of the game
const getGameWinner = () => {
    const roundWinners = [getRoundWinner(1), getRoundWinner(2), getRoundWinner(3)];
    let playerOneRoundWins = 0, playerTwoRoundWins = 0;
    if (roundWinners.includes(null)) return null;
    roundWinners.forEach(winner => {
        if (winner === 'Player One') playerOneRoundWins++;
        else if (winner === 'Player Two') playerTwoRoundWins++;
    });
    if (playerOneRoundWins > playerTwoRoundWins) return 'Player One';
    if (playerTwoRoundWins > playerOneRoundWins) return 'Player Two';
    return 'Tie';
}


// Randomly sets computer (Player Two) moves, ensuring sum of values is <= 99
const setComputerMoves = () => {
    const moveTypes = ['rock', 'paper', 'scissors'];
    playerTwoMoveOneType = moveTypes[Math.floor(Math.random() * moveTypes.length)];
    playerTwoMoveTwoType = moveTypes[Math.floor(Math.random() * moveTypes.length)];
    playerTwoMoveThreeType = moveTypes[Math.floor(Math.random() * moveTypes.length)];
    // Ensure values sum to <= 99 and each is >= 1
    const maxTotal = 99;
    playerTwoMoveOneValue = Math.floor(Math.random() * (maxTotal - 2)) + 1;
    playerTwoMoveTwoValue = Math.floor(Math.random() * (maxTotal - playerTwoMoveOneValue - 1)) + 1;
    playerTwoMoveThreeValue = maxTotal - playerTwoMoveOneValue - playerTwoMoveTwoValue;
}