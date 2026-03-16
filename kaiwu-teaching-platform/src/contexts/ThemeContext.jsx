import { createContext, useContext, useState, useEffect } from 'react';
import { lightTheme, darkTheme } from '../styles/theme';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' ? darkTheme : lightTheme;
  });

  useEffect(() => {
    document.body.classList.toggle('dark', theme.name === 'dark');
    document.body.style.backgroundColor = theme.background.default;
    document.body.style.color = theme.text.primary;
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme.name === 'light' ? darkTheme : lightTheme;
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme.name);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme.name === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
