import { useState } from 'react';
import GreetingDisplay from './components/GreetingDisplay';
import LanguageButtons from './components/LanguageButtons';
import SizeButtons from './components/SizeButtons';
import ThemeToggle from './components/ThemeToggle';
import ClickHistory from './components/ClickHistory';
import './App.css';

const GREETINGS = {
  English: 'Good Morning',
  Spanish: 'Buenos Días',
  'Haitian Creole': 'Bonjou',
  Portuguese: 'Bom Dia',
  French: 'Bonjour',
  Japanese: 'おはようございます',
};

const MIN_SIZE = 12;
const MAX_SIZE = 72;

const App = () => {
  const [language, setLanguage] = useState('English');
  const [fontSize, setFontSize] = useState(36);
  const [isDark, setIsDark] = useState(false);
  const [history, setHistory] = useState([]);

  const handleSelectLanguage = (lang) => {
    setLanguage(lang);
    setHistory((prev) => [lang, ...prev].slice(0, 5));
  };

  const handleIncrease = () => setFontSize((prev) => Math.min(prev + 4, MAX_SIZE));
  const handleDecrease = () => setFontSize((prev) => Math.max(prev - 4, MIN_SIZE));
  const handleToggleTheme = () => setIsDark((prev) => !prev);
  const handleClearHistory = () => setHistory([]);

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <ThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
      <SizeButtons fontSize={fontSize} onIncrease={handleIncrease} onDecrease={handleDecrease} />
      <GreetingDisplay greeting={GREETINGS[language]} fontSize={fontSize} />
      <LanguageButtons language={language} onSelectLanguage={handleSelectLanguage} />
      <ClickHistory history={history} onClear={handleClearHistory} />
    </div>
  );
};

export default App;
