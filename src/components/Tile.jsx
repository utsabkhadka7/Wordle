// Tile represents a single letter box inside a row of the Wordle board.
// It applies 'correct', 'present', or 'absent' CSS classes when a row is evaluated.
const VALID_STATUSES = ['correct', 'present', 'absent'];

function Tile({ letter = '', status = '' }) {
  const statusClass = VALID_STATUSES.includes(status) ? status : '';
  const tileClass = statusClass ? `tile ${statusClass}` : 'tile';

  return <div className={tileClass}>{letter}</div>;
}

export default Tile;
