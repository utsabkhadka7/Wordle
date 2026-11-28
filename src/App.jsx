import { useCallback, useEffect, useState } from 'react';
import './App.css';
import GameBoard from './components/GameBoard.jsx';
import GameOverModal from './components/GameOverModal.jsx';
import Keyboard from './components/Keyboard.jsx';
import { evaluateGuess, getKeyStatuses } from './utils/gameLogic.js';

// App is the root component that holds the centralized game state,
// handles keyboard input, checks win/loss conditions, and coordinates UI components.
function App() {
  // 1. The hidden 5-letter target word players are trying to guess.
  const [solutionWord] = useState('APPLE');

  // 2. The letters currently being typed for the active row.
  const [currentGuess, setCurrentGuess] = useState('');

  // 3. The list of previously submitted 5-letter guesses.
  const [pastGuesses, setPastGuesses] = useState([]);

  // 4. Current status of the game: 'IN_PROGRESS', 'WON', or 'LOST'.
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');

  // 5. Stores the 5-tile status arrays ('correct', 'present', 'absent')
  // for each submitted guess so previous row colors stay preserved.
  const [guessEvaluations, setGuessEvaluations] = useState([]);

  // Add a single A-Z letter (converted to uppercase) up to 5 letters max.
  const handleLetter = useCallback(
    (letter) => {
      if (gameStatus !== 'IN_PROGRESS') return;
      if (pastGuesses.length >= 6) return;

      const upperLetter = letter.toUpperCase();

      setCurrentGuess((prevGuess) => {
        if (prevGuess.length >= 5) {
          return prevGuess;
        }
        return prevGuess + upperLetter;
      });
    },
    [gameStatus, pastGuesses.length]
  );

  // Remove the last letter from currentGuess, or do nothing if empty.
  const handleBackspace = useCallback(() => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (pastGuesses.length >= 6) return;

    setCurrentGuess((prevGuess) => {
      if (prevGuess.length === 0) {
        return prevGuess;
      }
      return prevGuess.slice(0, -1);
    });
  }, [gameStatus, pastGuesses.length]);

  // Evaluate and submit currentGuess, then check for win or loss conditions.
  const handleEnter = useCallback(() => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (pastGuesses.length >= 6) return;
    if (currentGuess.length !== 5) return;

    const evaluation = evaluateGuess(currentGuess, solutionWord);
    const isWin = currentGuess.toUpperCase() === solutionWord.toUpperCase();
    const nextGuessCount = pastGuesses.length + 1;

    setPastGuesses((prevGuesses) => {
      if (prevGuesses.length >= 6) {
        return prevGuesses;
      }
      return [...prevGuesses, currentGuess];
    });

    setGuessEvaluations((prevEvaluations) => {
      if (prevEvaluations.length >= 6) {
        return prevEvaluations;
      }
      return [...prevEvaluations, evaluation];
    });

    setCurrentGuess('');

    // Update gameStatus immediately if the player won or used all 6 attempts.
    if (isWin) {
      setGameStatus('WON');
    } else if (nextGuessCount >= 6) {
      setGameStatus('LOST');
    }
  }, [gameStatus, pastGuesses.length, currentGuess, solutionWord]);

  // Reset all round state back to the beginning while keeping solutionWord.
  const handleRestart = useCallback(() => {
    setCurrentGuess('');
    setPastGuesses([]);
    setGuessEvaluations([]);
    setGameStatus('IN_PROGRESS');
  }, []);

  // Register physical keyboard listener and clean it up when dependencies change or unmount.
  useEffect(() => {
    function handleKeyDown(event) {
      // Stop accepting physical keyboard input once the game is won or lost.
      if (gameStatus !== 'IN_PROGRESS') {
        return;
      }

      // Ignore browser shortcut combinations like Ctrl+R or Cmd+C.
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (event.key === 'Enter') {
        handleEnter();
      } else if (event.key === 'Backspace') {
        handleBackspace();
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleLetter(event.key);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameStatus, handleLetter, handleBackspace, handleEnter]);

  // Derive keyboard colors directly from submitted guesses and their evaluations.
  const keyStatuses = getKeyStatuses(pastGuesses, guessEvaluations);
  const isGameOver = gameStatus !== 'IN_PROGRESS';

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">WORDLE</h1>
        <p className="app-subtitle">Guess the 5-letter word in 6 attempts.</p>
      </header>

      <main className="game-area">
        <GameBoard
          pastGuesses={pastGuesses}
          guessEvaluations={guessEvaluations}
          currentGuess={currentGuess}
        />
        <Keyboard
          onLetter={handleLetter}
          onBackspace={handleBackspace}
          onEnter={handleEnter}
          keyStatuses={keyStatuses}
          isDisabled={isGameOver}
        />
      </main>

      <GameOverModal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        attempts={pastGuesses.length}
        onRestart={handleRestart}
      />
    </div>
  );
}

export default App;
