const LANGUAGES = ['English', 'Spanish', 'Haitian Creole', 'Portuguese', 'French', 'Japanese'];

const LanguageButtons = ({ language, onSelectLanguage }) => {
  return (
    <div className="language-buttons">
      {LANGUAGES.map((lang) => (
        <button
          key={lang}
          className={`lang-btn ${language === lang ? 'active' : ''}`}
          onClick={() => onSelectLanguage(lang)}
        >
          {lang}
        </button>
      ))}
    </div>
  );
};

export default LanguageButtons;
