// GameOverModal displays the win or loss message when a round ends,
// reveals the solution word on a loss, and provides a Restart Game button.
function GameOverModal({ gameStatus, solutionWord, attempts, onRestart }) {
  if (gameStatus !== 'WON' && gameStatus !== 'LOST') {
    return null;
  }

  const isWin = gameStatus === 'WON';
  const attemptLabel = attempts === 1 ? 'attempt' : 'attempts';

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        <h2 id="modal-title" className={`modal-title ${isWin ? 'won' : 'lost'}`}>
          {isWin ? 'You Won!' : 'Game Over'}
        </h2>

        {isWin ? (
          <p className="modal-message">
            Great job! You guessed the word in {attempts} {attemptLabel}.
          </p>
        ) : (
          <>
            <p className="modal-message">
              You ran out of attempts. Better luck next time!
            </p>
            <p className="solution-reveal">
              The word was <strong className="solution-word">{solutionWord}</strong>
            </p>
          </>
        )}

        <button type="button" className="restart-button" onClick={onRestart}>
          Restart Game
        </button>
      </div>
    </div>
  );
}

export default GameOverModal;
