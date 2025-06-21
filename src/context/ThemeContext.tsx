// context/ThemeContext.tsx
'use client'; // Important for App Router if you missed it

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// 1. Define Theme type
type Theme = 'light' | 'dark';

// 2. Define the shape of the context value
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// 3. Create context with a default undefined value initially,
// and tell TypeScript what type it will hold.
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 4. Corrected ThemeProviderProps:
//    Remove 'children: ReactNode;' from here as React.FC already includes it.
interface ThemeProviderProps {
  children: ReactNode; // REMOVE THIS LINE
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.add(savedTheme);
      if (savedTheme === 'dark') {
        document.documentElement.classList.remove('light');
      }
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme: Theme = prefersDark ? 'dark' : 'light';
      setTheme(initialTheme);
      document.documentElement.classList.add(initialTheme);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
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