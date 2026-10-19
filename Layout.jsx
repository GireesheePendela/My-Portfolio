import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Mail, MapPin, Sun, Moon } from 'lucide-react';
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
    { name: 'About', path: 'About' },
    { name: 'Skills', path: 'Skills' },
    { name: 'Projects', path: 'Projects' },
    { name: 'Experience', path: 'Experience' },
    { name: 'Education', path: 'Education' },
    { name: 'Certifications', path: 'Certifications' },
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
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform">
                  <span className="text-white font-display font-bold text-xl">GP</span>
                </div>
              </div>
              <div className="hidden sm:block">
                <div className="text-slate-900 font-display font-bold text-lg whitespace-nowrap">Gireeshee Pendela</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={createPageUrl(link.path)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? 'bg-blue-50 text-blue-800'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-1">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-xl">
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={createPageUrl(link.path)}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? 'bg-blue-50 text-blue-800'
                      : 'text-slate-600 hover:bg-slate-100'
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
      <footer className="bg-slate-900 dark:bg-black/30 dark:border-t dark:border-slate-200 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">GP</span>
                </div>
                <div className="text-xl font-display font-bold">Gireeshee Pendela</div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Data Science @ Rutgers · AI engineering and data engineering
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4 text-blue-300">Quick Links</h3>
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
              <h3 className="font-semibold mb-4 text-blue-300">Get In Touch</h3>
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
                <div className="flex items-center space-x-2 text-white/60 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>New Brunswick, NJ 08901</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4 mt-6">
                <a
                  href="https://github.com/GireesheePendela"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-slate-800 hover:bg-blue-800 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/gireeshee-pendela"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-slate-800 hover:bg-blue-800 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <button
                  onClick={handleEmailClick}
                  className="w-9 h-9 bg-slate-800 hover:bg-blue-800 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-10 pt-8 text-center">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} Gireeshee Pendela
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}