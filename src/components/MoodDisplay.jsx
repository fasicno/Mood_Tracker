export default function MoodDisplay({ currentMood }) {
  if (!currentMood) {
    return (
      <div className="glass-panel mood-display">
        <div className="empty-state">
          <div className="emoji-hero" style={{ filter: 'grayscale(1)', opacity: 0.5, animation: 'none' }}>😶</div>
          <h2>Awaiting Mood</h2>
          <p>Select your current mood below to begin tracking.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel mood-display">
      <div className="emoji-hero">{currentMood.emoji}</div>
      <h2>Feeling {currentMood.name}</h2>
      <p>{currentMood.message}</p>
    </div>
  );
}
