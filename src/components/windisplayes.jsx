export default function WinDisplay({ score, setDeficulty, setScore, setw }) {
  return (
    <div className="win-container">
      <div className="win-card">
        <div className="trophy-container">
          <div className="trophy">🎉</div>
          <div className="sparkle sparkle-left">✨</div>
          <div className="sparkle sparkle-right">✨</div>
        </div>

        <h1 className="win-title">You Won!</h1>

        <div className="score-container">
          <p className="score-label">Your Score</p>
          <p className="score-value">{score}</p>
        </div>

        <button
          className="play-again-btn"
          onClick={() => {
            setDeficulty(null);
            setScore(0);
            setw(false);
          }}
        >
          Play Again
        </button>
        <div className="decorative-emojis">
          <span className="emoji">🌟</span>
          <span className="emoji">🎊</span>
          <span className="emoji">🏆</span>
          <span className="emoji">🎊</span>
          <span className="emoji">🌟</span>
        </div>
      </div>
    </div>
  );
}
