import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, LogIn, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/store/auth-store';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuthStore();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-[9999] animate-slide-in-down shadow-lg">
      {/* Animated Gradient Overlay Background */}
      <div className="absolute inset-0 navbar-gradient-overlay"></div>
      <div className="absolute inset-0 bg-white/85 backdrop-blur-md border-b border-blue-200/30"></div>
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Company Name */}
          <Link to="/" className="flex items-center space-x-3 group py-2">
            <img 
              src="https://static.devv.ai/fcjzgqt6a4n4.png" 
              alt="Data Drift Logo" 
              className="h-20 w-auto object-contain group-hover:scale-110 transition-all duration-300 drop-shadow-md"
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                Data Drift
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                Pvt Ltd
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-all duration-300 hover:text-secondary relative group ${
                  isActive(link.to) ? 'text-secondary' : 'text-foreground'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all duration-300 ${
                  isActive(link.to) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link to="/admin">
                  <Button variant="ghost" size="sm" className="hover-lift">
                    Dashboard
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={logout} className="hover-lift">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button variant="default" size="sm" className="hover-lift hover-glow">
                  <LogIn className="w-4 h-4 mr-2" />
                  Admin Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="relative md:hidden py-4 space-y-3 animate-slide-in-up">
            {navLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 animate-fade-in-up ${
                  isActive(link.to)
                    ? 'bg-secondary text-white'
                    : 'text-foreground hover:bg-muted'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 animate-fade-in-up animate-delay-300"
                >
                  <Button variant="ghost" className="w-full justify-start hover-lift">
                    Dashboard
                  </Button>
                </Link>
                <div className="px-3 py-2 animate-fade-in-up animate-delay-400">
                  <Button
                    variant="outline"
                    className="w-full justify-start hover-lift"
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 animate-fade-in-up animate-delay-300"
              >
                <Button variant="default" className="w-full justify-start hover-lift">
                  <LogIn className="w-4 h-4 mr-2" />
                  Admin Login
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
