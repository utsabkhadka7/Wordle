// Evaluates a 5-letter guess against the solutionWord using Wordle rules.
// Returns an array of 5 statuses: 'correct', 'present', or 'absent'.
export function evaluateGuess(guess, solutionWord) {
  const guessLetters = guess.toUpperCase().split('');
  const solutionLetters = solutionWord.toUpperCase().split('');

  // Start by assuming every letter is absent until proven otherwise.
  const statuses = Array(5).fill('absent');

  // Track how many times each unmatched solution letter is still available.
  const remainingCounts = {};

  // Pass 1: Identify exact matches ('correct') first.
  // Any non-matching letter in the solution is added to remainingCounts.
  for (let i = 0; i < 5; i++) {
    if (guessLetters[i] === solutionLetters[i]) {
      statuses[i] = 'correct';
    } else {
      const solutionChar = solutionLetters[i];
      remainingCounts[solutionChar] = (remainingCounts[solutionChar] || 0) + 1;
    }
  }

  // Pass 2: Identify misplaced letters ('present') using remainingCounts.
  // Decrement the count each time a letter is marked 'present' so duplicates
  // never exceed the number of occurrences in the solution.
  for (let i = 0; i < 5; i++) {
    if (statuses[i] === 'correct') {
      continue;
    }

    const guessedChar = guessLetters[i];
    if (remainingCounts[guessedChar] > 0) {
      statuses[i] = 'present';
      remainingCounts[guessedChar] -= 1;
    }
  }

  return statuses;
}

// Priority order for keyboard key colors: correct > present > absent.
const STATUS_PRIORITY = {
  absent: 1,
  present: 2,
  correct: 3,
};

// Computes the highest-priority status for each letter guessed so far
// so the virtual keyboard matches the board without ever downgrading a key.
export function getKeyStatuses(pastGuesses, guessEvaluations) {
  const keyStatuses = {};

  for (let row = 0; row < pastGuesses.length; row++) {
    const guess = pastGuesses[row];
    const evaluation = guessEvaluations[row] || [];

    for (let col = 0; col < guess.length; col++) {
      const letter = guess[col].toUpperCase();
      const nextStatus = evaluation[col];

      if (!nextStatus) {
        continue;
      }

      const currentStatus = keyStatuses[letter];
      const currentPriority = STATUS_PRIORITY[currentStatus] || 0;
      const nextPriority = STATUS_PRIORITY[nextStatus] || 0;

      if (nextPriority > currentPriority) {
        keyStatuses[letter] = nextStatus;
      }
    }
  }

  return keyStatuses;
}
