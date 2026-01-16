
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Speaking from './pages/Speaking';
import Advisory from './pages/Advisory';
import Media from './pages/Media';
import Contact from './pages/Contact';
import { ThemeProvider } from './context/ThemeContext';

const AppContent: React.FC = () => {
  // Initialize with the current hash or default to home
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const hash = window.location.hash;
    return (hash === '' || hash === '#') ? '#/' : hash;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const normalizedPath = (hash === '' || hash === '#') ? '#/' : hash;
      setCurrentPath(normalizedPath);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial sync
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderContent = () => {
    const path = currentPath.toLowerCase();

    // Exact route matching with a clean fallback to Home
    if (path.startsWith('#/about')) return <About />;
    if (path.startsWith('#/speaking')) return <Speaking />;
    if (path.startsWith('#/advisory')) return <Advisory />;
    if (path.startsWith('#/media')) return <Media />;
    if (path.startsWith('#/contact')) return <Contact />;

    // Default to Home for any other path or #/
    return <Home />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-black selection:bg-brand-orange selection:text-brand-black transition-colors duration-500">
      <Navbar />
      {/* The key property forces React to remount the main content area when the path changes,
          ensuring animations and state are reset correctly. */}
      <main className="flex-grow" key={currentPath}>
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
