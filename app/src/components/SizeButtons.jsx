const MIN_SIZE = 12;
const MAX_SIZE = 72;

const SizeButtons = ({ fontSize, onIncrease, onDecrease }) => {
  return (
    <div className="size-buttons">
      <button onClick={onDecrease} disabled={fontSize <= MIN_SIZE}>A-</button>
      <span>{fontSize}px</span>
      <button onClick={onIncrease} disabled={fontSize >= MAX_SIZE}>A+</button>
    </div>
  );
};

export default SizeButtons;
