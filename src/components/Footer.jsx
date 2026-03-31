'use client';

import Image from "next/image";
import { useTheme } from '@/context/ThemeContext'; // Import the useTheme hook

const Footer = () => {
  const { theme, toggleTheme } = useTheme(); // Use the theme hook

  return (
    <footer
      className="flex justify-between items-center p-3 mt-16 rounded-xl
                 bg-inherit dark:bg-inherit // Apply dark mode styles to the footer itself
                 text-gray-600 dark:text-gray-300 // Text color adaptation
                 transition-colors duration-300" // Smooth transition for theme change
    >
      <p className="text-xs opacity-60">@2026 allrights reserved Made with love by Archearc</p>

      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme} // Attach the toggleTheme function
        className="p-2 rounded-full border // Changed to full circle for icon button
                   bg-gray-200 border-gray-300 text-gray-800 // Light mode styles
                   dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 // Dark mode styles
                   flex items-center justify-center w-8 h-8
                   transition-colors duration-200
                   shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        aria-label={`Toggle to ${theme === 'light' ? 'dark' : 'light'} mode`} // Good for accessibility
      >
        {theme === 'light' ? (
          // Moon icon for dark mode (current theme is light, so show moon to switch)
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        ) : (
          // Sun icon for light mode (current theme is dark, so show sun to switch)
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h1M4 12H3m15.325 3.325l-.707.707M6.707 6.707l-.707-.707m12.62 0l-.707.707M6.707 17.293l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        )}
      </button>
      
    </footer>
  );
};

export default Footer;