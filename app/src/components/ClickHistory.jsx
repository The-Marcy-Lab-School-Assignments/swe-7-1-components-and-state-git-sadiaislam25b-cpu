const ClickHistory = ({ history, onClear }) => {
  return (
    <div className="history">
      <h2>History</h2>
      <ul>
        {history.map((lang, index) => (
          <li key={index}>{lang}</li>
        ))}
      </ul>
      <button onClick={onClear}>Clear History</button>
    </div>
  );
};

export default ClickHistory;
