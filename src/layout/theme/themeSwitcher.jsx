// src/components/ThemeSwitcher.jsx
import { useContext } from 'react';
import { ThemeContext } from './themeContext';

export const ThemeSwitcher = ()=> {
  const { themeName, setTheme } = useContext(ThemeContext);

  return (
    <div>
      <select value={themeName} onChange={(e) => setTheme(e.target.value)}>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  );
}
