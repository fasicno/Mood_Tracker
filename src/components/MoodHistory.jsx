export default function MoodHistory({ history }) {
  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' });
  };

  return (
    <div className="glass-panel history-container">
      <h3>
        <span>Mood History</span>
        <span style={{ fontSize: '0.9rem', fontWeight: 400, opacity: 0.7 }}>
          {history.length} {history.length === 1 ? 'Entry' : 'Entries'}
        </span>
      </h3>
      
      {history.length === 0 ? (
        <p style={{ opacity: 0.6, fontStyle: 'italic', textAlign: 'center', marginTop: '2rem' }}>
          No mood entries yet. Your history will appear here.
        </p>
      ) : (
        <div className="history-list">
          {history.map((entry, index) => (
            <div 
              key={entry.id} 
              className="history-item"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="history-emoji">{entry.emoji}</span>
              <div className="history-details">
                <span className="history-mood-name" style={{ color: entry.color }}>
                  {entry.mood}
                </span>
                <span className="history-time">{formatTime(entry.timestamp)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
