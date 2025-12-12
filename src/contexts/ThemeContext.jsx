import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Récupérer le thème depuis localStorage ou utiliser 'dark' par défaut
    let initialTheme = 'dark';
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const savedTheme = localStorage.getItem('healthtrack-theme');
        initialTheme = savedTheme || 'dark';
      }
    } catch (e) {
      // Si localStorage n'est pas disponible, utiliser 'dark' par défaut
      initialTheme = 'dark';
    }
    
    // Appliquer immédiatement au chargement
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', initialTheme);
    }
    return initialTheme;
  });

  useEffect(() => {
    // Appliquer le thème au document
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
    }
    
    // Sauvegarder le thème dans localStorage
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('healthtrack-theme', theme);
      }
    } catch (e) {
      // Ignorer les erreurs localStorage
      console.warn('Could not save theme to localStorage:', e);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

