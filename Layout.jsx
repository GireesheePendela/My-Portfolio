import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Mail, MapPin, Sun, Moon, ArrowRight } from 'lucide-react';
import { createPageUrl } from './utils';

export default function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const location = useLocation();
  const currentPath = location.pathname;

  const handleEmailClick = (e) => {
    e.preventDefault();
    const email = 'gp590@scarletmail.rutgers.edu';
    
    // Try to open mail client
    window.location.href = `mailto:${email}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(email).then(() => {
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    });
  };

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {}
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: 'Home' },
    { name: 'Profile', path: 'About' },
    { name: 'Stack', path: 'Skills' },
    { name: 'Work', path: 'Projects' },
    { name: 'Timeline', path: 'Experience' },
    { name: 'Academics', path: 'Education' },
    { name: 'Credentials', path: 'Certifications' },
    { name: 'Contact', path: 'Contact' }
  ];

  const isActive = (path) => {
    return currentPath === createPageUrl(path) || (currentPath === '/' && path === 'Home');
  };

  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-200' : 'bg-transparent border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-6 h-20">
            {/* Wordmark */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-3 flex-shrink-0">
              <span className="font-display text-[1.35rem] leading-none tracking-tight text-slate-900 whitespace-nowrap">
                Gireeshee Pendela<span className="text-blue-500">.</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center">
              {navLinks.filter((link) => !['Home', 'Contact'].includes(link.path)).map((link) => (
                <Link
                  key={link.path}
                  to={createPageUrl(link.path)}
                  className={`relative px-3 py-2 whitespace-nowrap font-mono text-[13px] lowercase transition-colors ${
                    isActive(link.path)
                      ? 'text-slate-900 after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:bg-blue-500'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:border-slate-900 transition-colors"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Contact CTA */}
              <Link
                to={createPageUrl('Contact')}
                className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-stone-900 px-4 py-2 text-sm font-bold text-[#fffdf9] hover:bg-blue-700 dark:bg-blue-300 dark:text-[#181614] dark:hover:bg-blue-200 transition-colors"
              >
                Get in touch
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-xl">
            <div className="px-4 py-5 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={createPageUrl(link.path)}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-3 rounded-lg font-mono text-sm lowercase transition-colors ${
                    isActive(link.path)
                      ? 'bg-blue-50 text-blue-800'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 dark:bg-[#0f0d0c] dark:bg-black/30 dark:border-t dark:border-slate-200 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <div className="font-display text-3xl text-[#fffdf9] mb-3">Gireeshee Pendela<span className="text-blue-400">.</span></div>
              <p className="text-white/60 text-sm leading-relaxed">
                Data pipelines, analytics and applied AI.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-mono text-xs lowercase mb-4 text-blue-300">-- quick links</h3>
              <div className="space-y-2">
                {navLinks.slice(0, 4).map((link) => (
                  <Link
                    key={link.path}
                    to={createPageUrl(link.path)}
                    className="block text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="relative">
              <h3 className="font-mono text-xs lowercase mb-4 text-blue-300">-- get in touch</h3>
              <div className="space-y-3">
                <button onClick={handleEmailClick} className="flex items-center space-x-2 text-white/60 hover:text-white text-sm transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>gp590@scarletmail.rutgers.edu</span>
                </button>
                {showCopied && (
                  <div className="absolute -top-8 left-0 bg-white text-slate-900 text-xs px-3 py-1 rounded-lg shadow-lg">
                    Email copied!
                  </div>
                )}
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4 mt-6">
                <a
                  href="https://github.com/GireesheePendela"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/gireeshee-pendela"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <button
                  onClick={handleEmailClick}
                  className="w-9 h-9 bg-white/10 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-8 text-center">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} Gireeshee Pendela
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}