import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    localStorage.setItem('theme', theme);

    const root = document.documentElement;
    if (theme === 'dark') {
      root.style.setProperty('--bg-primary', '#0f0f23');
      root.style.setProperty('--bg-secondary', '#1a1a2e');
      root.style.setProperty('--bg-tertiary', '#16213e');
      root.style.setProperty('--bg-accent', '#0f3460');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#e0e0e0');
      root.style.setProperty('--text-muted', '#a0a0a0');
      root.style.setProperty('--accent-color', '#e94560');
      root.style.setProperty('--border-color', '#0f3460');
      root.style.setProperty('--code-bg', '#0d1117');
      root.style.setProperty('--code-text', '#c9d1d9');
    } else {
      root.style.setProperty('--bg-primary', '#f5f5f5');
      root.style.setProperty('--bg-secondary', '#ffffff');
      root.style.setProperty('--bg-tertiary', '#e8e8e8');
      root.style.setProperty('--bg-accent', '#d0d0d0');
      root.style.setProperty('--text-primary', '#1a1a2e');
      root.style.setProperty('--text-secondary', '#333333');
      root.style.setProperty('--text-muted', '#666666');
      root.style.setProperty('--accent-color', '#d63850');
      root.style.setProperty('--border-color', '#cccccc');
      root.style.setProperty('--code-bg', '#f0f0f0');
      root.style.setProperty('--code-text', '#000000');
    }
  }, [theme]);

  const value: ThemeContextType = {
    theme,
    toggleTheme,
    primaryColor: theme === 'dark' ? '#e94560' : '#d63850',
    backgroundColor: theme === 'dark' ? '#1a1a2e' : '#f5f5f5',
    textColor: theme === 'dark' ? '#ffffff' : '#1a1a2e',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
