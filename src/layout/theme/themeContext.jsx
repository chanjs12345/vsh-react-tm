// src/context/ThemeContext.jsx
import { createContext, useState, useEffect } from 'react';
import themes from './themes.json'

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState('light');

  const applyTheme = (name) => {
    const theme = themes[name];
    if (!theme) return;

    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
    setThemeName(name);
    localStorage.setItem('app-theme', name);
  };

  useEffect(() => {
    const saved = localStorage.getItem('app-theme');
    applyTheme(saved || 'light');
  }, []);

  return (
    <ThemeContext.Provider value={{ themeName, setTheme: applyTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
