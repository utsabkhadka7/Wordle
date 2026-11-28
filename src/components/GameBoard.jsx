import Row from './Row.jsx';

// GameBoard displays the 6x5 Wordle grid.
// It passes each row's letters and evaluation statuses down to the Row component.
function GameBoard({ pastGuesses = [], guessEvaluations = [], currentGuess = '' }) {
  const totalRows = 6;

  return (
    <section className="game-board" aria-label="Wordle board">
      {Array.from({ length: totalRows }).map((_, rowIndex) => {
        const isCurrentRow = rowIndex === pastGuesses.length;
        const guess = isCurrentRow ? currentGuess : pastGuesses[rowIndex] || '';
        const statuses = isCurrentRow ? [] : guessEvaluations[rowIndex] || [];

        return <Row key={rowIndex} guess={guess} statuses={statuses} />;
      })}
    </section>
  );
}

export default GameBoard;
