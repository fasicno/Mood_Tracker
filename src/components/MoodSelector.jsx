const moods = [
  { name: 'Happy', emoji: '😊', color: '#FFB75E', message: "That's wonderful! Keep smiling." },
  { name: 'Calm', emoji: '😌', color: '#4facfe', message: "Peace and tranquility." },
  { name: 'Sad', emoji: '😢', color: '#30cfd0', message: "It's okay to feel this way. Take care." },
  { name: 'Angry', emoji: '😠', color: '#f5576c', message: "Take a deep breath. Focus on your center." },
  { name: 'Energetic', emoji: '🤩', color: '#43e97b', message: "Channel that energy into something great!" }
];

export default function MoodSelector({ onSelect, currentMood }) {
  return (
    <div className="glass-panel selector-container">
      <h3>How are you feeling?</h3>
      <div className="mood-buttons">
        {moods.map(mood => {
          const isSelected = currentMood?.name === mood.name;
          return (
            <button
              key={mood.name}
              className={`mood-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(mood)}
              style={{ '--hover-color': mood.color }}
            >
              <span className="emoji">{mood.emoji}</span>
              <span className="name">{mood.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
