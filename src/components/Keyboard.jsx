// Keyboard displays the visual QWERTY on-screen keyboard.
// It receives input handlers and synchronized letter statuses from App via props.
const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
];

function Keyboard({ onLetter, onBackspace, onEnter, keyStatuses = {}, isDisabled = false }) {
  function handleKeyClick(event, keyLabel) {
    // Remove focus from the button so pressing physical Enter won't re-click it.
    event.currentTarget.blur();

    if (isDisabled) {
      return;
    }

    if (keyLabel === 'ENTER') {
      onEnter();
    } else if (keyLabel === 'BACKSPACE') {
      onBackspace();
    } else {
      onLetter(keyLabel);
    }
  }

  return (
    <section className="keyboard" aria-label="On-screen keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((keyLabel) => {
            const isActionKey = keyLabel === 'ENTER' || keyLabel === 'BACKSPACE';
            // Only apply evaluation color classes to letter keys, never ENTER or BACKSPACE.
            const keyStatus = !isActionKey ? keyStatuses[keyLabel] : '';
            const keyClass = [
              'key',
              isActionKey ? 'key-action' : '',
              keyStatus || '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={keyLabel}
                type="button"
                className={keyClass}
                disabled={isDisabled}
                onClick={(event) => handleKeyClick(event, keyLabel)}
              >
                {keyLabel}
              </button>
            );
          })}
        </div>
      ))}
    </section>
  );
}

export default Keyboard;
