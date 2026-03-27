import { useState, useEffect } from 'react';
import MoodSelector from './components/MoodSelector';
import MoodDisplay from './components/MoodDisplay';
import MoodHistory from './components/MoodHistory';
import './index.css';

function App() {
  const [currentMood, setCurrentMood] = useState(null);
  const [moodHistory, setMoodHistory] = useState(() => {
    const saved = localStorage.getItem('moodHistory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('moodHistory', JSON.stringify(moodHistory));
  }, [moodHistory]);

  const handleMoodSelect = (mood) => {
    setCurrentMood(mood);
    setMoodHistory(prev => [{
      id: Date.now(),
      mood: mood.name,
      emoji: mood.emoji,
      color: mood.color,
      message: mood.message,
      timestamp: new Date().toISOString()
    }, ...prev]);
  };

  const getThemeClass = () => {
    if (!currentMood) return 'theme-default';
    return `theme-${currentMood.name.toLowerCase()}`;
  };

  return (
    <div className={`app-container ${getThemeClass()}`}>
      <main className="main-content">
        <header className="header">
          <h1>Moodscape</h1>
          <p>Track your feelings dynamically.</p>
        </header>

        <section className="dashboard">
          <div className="left-panel">
            <MoodDisplay currentMood={currentMood} />
            <MoodSelector onSelect={handleMoodSelect} currentMood={currentMood} />
          </div>
          <div className="right-panel">
            <MoodHistory history={moodHistory} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
