import Tile from './Tile.jsx';

// Row represents a single guess attempt on the game board.
// It passes each letter and its evaluation status down to its 5 Tile components.
function Row({ guess = '', statuses = [] }) {
  const totalTiles = 5;

  return (
    <div className="board-row">
      {Array.from({ length: totalTiles }).map((_, tileIndex) => {
        const letter = guess[tileIndex] || '';
        const status = statuses[tileIndex] || '';

        return <Tile key={tileIndex} letter={letter} status={status} />;
      })}
    </div>
  );
}

export default Row;
