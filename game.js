// Game State Tracker Definitions
let score = 0;
let computerScore = 0;
let shotsTaken = 0;
let currentTurn = "player";
const totalShots = 5;
let isAnimating = false;


// DOM Selectors
const scoreDisplay = document.getElementById('score-val');
const shotsDisplay = document.getElementById('shots-val');
const goalkeeper = document.getElementById('goalkeeper');
const player = document.getElementById('player');
const ball = document.getElementById('ball');
const ballShadow = document.getElementById('ball-shadow');
const goalNet = document.getElementById('goal-net');
const feedback = document.getElementById('feedback');
const controlPrompt = document.getElementById('controls-prompt');
const actionButtons = document.querySelectorAll('.shoot-btn');
const restartBtn = document.getElementById('btn-restart');
const modal = document.getElementById('modal');
const modalText = document.getElementById('final-result-msg');
const modalRestartBtn = document.getElementById('btn-modal-restart');
const trackers = document.querySelectorAll('#shot-trackers .dot');
const computerScoreDisplay = document.getElementById('computer-score');
controlPrompt.textContent = "Your Turn";

// Register Trigger Event Listeners
actionButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const playerChoice = e.currentTarget.getAttribute('data-dir');
        executePenaltyShot(playerChoice);
    });
});

restartBtn.addEventListener('click', restartGame);
modalRestartBtn.addEventListener('click', restartGame);

/**
 * Handle game round timeline animations
 */
function executePenaltyShot(playerDir) {
    if (isAnimating || shotsTaken >= totalShots) return;

    isAnimating = true;
    disableControls(true);

    // Compute keeper random choice
    const directions = ['left', 'center', 'right'];
    const keeperDir = directions[Math.floor(Math.random() * directions.length)];
    const isSave = (playerDir === keeperDir);

    // Step 1: Start approach run sequence
    player.className = 'player-sprite run';

    // Step 2: Transition approach into leg swing prep
    setTimeout(() => {
        player.className = 'player-sprite backswing';
    }, 650);

    // Step 3: Trigger leg strike moment
    setTimeout(() => {
        player.className = 'player-sprite strike';

        // Animate diving GK
        goalkeeper.className = `keeper-sprite dive-${keeperDir}`;

        // Animate flight path of ball
        animateBallFlight(playerDir, isSave);
    }, 800);

    // Step 4: Evaluate outcome at contact window
    setTimeout(() => {
        handleImpactResult(isSave);
    }, 1250);

    // Step 5: Field reset or game termination checks
    setTimeout(() => {
        cleanupAfterShot();
    }, 4000);
}

/**
 * Apply classes mapping to CSS trajectories
 */
function animateBallFlight(playerDir, isSave) {
    clearBallClasses();

    if (isSave) {
        ball.classList.add(`save-${playerDir}`);
        ballShadow.classList.add(`save-${playerDir}`);
    } else {
        ball.classList.add(`curve-${playerDir}`);
        ballShadow.classList.add(`curve-${playerDir}`);
    }
}

/**
 * Process visual results, updates trackers and character reactions
 */
function handleImpactResult(isSave) {
    feedback.classList.remove('hidden', 'goal', 'save');

    if (isSave) {
        // SAVED
        feedback.innerText = "SAVED!";
        feedback.classList.add('save');
        trackers[shotsTaken].classList.add('save');

        // Goalkeeper celebrates / Player is dejected
        goalkeeper.className = 'keeper-sprite celebrate';
        player.className = 'player-sprite dejected';
    } else {
        // GOAL
        feedback.innerText = "GOAL!";
        feedback.classList.add('goal');
        trackers[shotsTaken].classList.add('goal');
        
        score++;
        scoreDisplay.textContent = score;

        // Rumble net mesh
        goalNet.classList.add('shake');

        // Goalkeeper dejected / Player celebrates
        goalkeeper.className = 'keeper-sprite dejected';
        player.className = 'player-sprite celebrate';
    }

    shotsTaken++;
    shotsDisplay.textContent = totalShots - shotsTaken;
    currentTurn = "computer"
// Computer takes a penalty too
if (Math.random() > 0.5) {
    computerScore++;
    computerScoreDisplay.textContent = computerScore;
}
}

/**
 * Clear styles before resetting positions
 */
function clearBallClasses() {
    ball.className = 'ball-sprite';
    ballShadow.className = 'ball-shadow';
}

/**
 * Cleanup actors back to ready states
 */
function cleanupAfterShot() {
    feedback.classList.add('hidden');
    goalNet.classList.remove('shake');
    clearBallClasses();

    goalkeeper.className = 'keeper-sprite idle';
    player.className = 'player-sprite idle';

    isAnimating = false;
if (shotsTaken >= totalShots) {

    showGameOver();

} else {

    if (currentTurn === "computer") {

        disableControls(true);

        computerTakeShot();

    } else {

        disableControls(false);
}
}
}

/**
 * Enable/Disable action keys
 */
function disableControls(disabled) {
    actionButtons.forEach(btn => btn.disabled = disabled);
}

/**
 * Open score summary panel
 */
function showGameOver() {

    if (score > computerScore) {
        modalText.textContent = `🏆 You Win! ${score} - ${computerScore}`;
    }
    else if (computerScore > score) {
        modalText.textContent = `😢 Computer Wins! ${computerScore} - ${score}`;
    }
    else {
        modalText.textContent = `🤝 Draw! ${score} - ${computerScore}`;
    }

    modal.classList.remove('hidden');
    restartBtn.classList.remove('hidden');
    controlPrompt.classList.add('hidden');
    disableControls(true);
}

/**
 * Reset configurations back to original defaults
 */
function restartGame() {
    score = 0;
    computerScore = 0;
    shotsTaken = 0;
    isAnimating = false;

    scoreDisplay.textContent = score;
    computerScoreDisplay.textContent = 0;
    shotsDisplay.textContent = totalShots;

    feedback.classList.add('hidden');
    modal.classList.add('hidden');
    restartBtn.classList.add('hidden');
    controlPrompt.classList.remove('hidden');

    // Reset status tracker array
    trackers.forEach(dot => {
        dot.className = 'dot';
    });

    goalkeeper.className = 'keeper-sprite idle';
    player.className = 'player-sprite idle';
    clearBallClasses();

    controlPrompt.textContent = "Your Turn";

    disableControls(false);
    }
    function computerTakeShot() {

    controlPrompt.textContent = "Computer Shooting...";

    setTimeout(() => {

        const directions = ['left', 'center', 'right'];

        const computerChoice =
            directions[Math.floor(Math.random() * directions.length)];

        const keeperChoice =
            directions[Math.floor(Math.random() * directions.length)];

        if (computerChoice !== keeperChoice) {

            computerScore++;

            computerScoreDisplay.textContent =
                computerScore;
        }

        currentTurn = "player";

        controlPrompt.textContent = "Your Turn";

        disableControls(false);

    }, 2000);
}