"use client";

import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check initial theme state
    const currentTheme = document.documentElement.getAttribute('data-theme');
    setIsDark(currentTheme === 'dark');

    // Setup mutation observer to watch for theme changes from other components
    // (though not strictly necessary if this is the only toggle)
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme') {
          setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default link behavior if used in a link
    const newTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    setIsDark(!isDark);
  };

  // Prevent hydration mismatch by not rendering anything until mounted
  if (!mounted) {
    return (
      <button 
        className="nav-theme-toggle" 
        style={{ padding: '0.7rem 1.2rem', borderRadius: '14px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        aria-label="Toggle theme"
      >
        <i className="fa-solid fa-circle-half-stroke" style={{ color: 'var(--text-secondary)' }}></i>
      </button>
    );
  }

  return (
    <button 
      onClick={toggleTheme}
      className="nav-theme-toggle"
      style={{ 
        padding: '0.7rem 1.2rem', 
        borderRadius: '14px', 
        background: 'transparent', 
        border: 'none', 
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s var(--transition-smooth)'
      }}
      aria-label="Toggle theme"
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <i 
        className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} 
        style={{ 
          color: isDark ? 'var(--accent-2)' : 'var(--accent-1)',
          fontSize: '1rem',
          transition: 'transform 0.3s var(--transition-smooth)'
        }}
      ></i>
    </button>
  );
}
