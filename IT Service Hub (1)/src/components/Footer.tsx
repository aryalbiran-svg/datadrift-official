import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4 animate-fade-in-up">
            <div className="flex items-center space-x-3">
              <img 
                src="https://static.devv.ai/fcjzgqt6a4n4.png" 
                alt="Data Drift Logo" 
                className="h-20 w-auto object-contain bg-white rounded-lg p-2 hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-sm text-primary-foreground/80">
              Empowering businesses with innovative IT solutions and digital transformation.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/datadrift2072/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-all duration-300 hover:scale-110"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up animate-delay-200">
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-accent transition-all duration-300 hover:translate-x-1 inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-accent transition-all duration-300 hover:translate-x-1 inline-block">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-accent transition-all duration-300 hover:translate-x-1 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-accent transition-all duration-300 hover:translate-x-1 inline-block">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fade-in-up animate-delay-300">
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li className="hover:text-accent transition-colors duration-300">IT Consulting</li>
              <li className="hover:text-accent transition-colors duration-300">Software Development</li>
              <li className="hover:text-accent transition-colors duration-300">Digital Marketing</li>
              <li className="hover:text-accent transition-colors duration-300">Data Analysis</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-fade-in-up animate-delay-400">
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 group">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 group-hover:text-accent transition-colors" />
                <a
                  href="mailto:driftdata3@gmail.com"
                  className="text-sm hover:text-accent transition-colors"
                >
                  driftdata3@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-2 group">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0 group-hover:text-accent transition-colors" />
                <a
                  href="tel:+9779807102898"
                  className="text-sm hover:text-accent transition-colors"
                >
                  +977 9807102898
                </a>
              </li>
              <li className="flex items-start space-x-2 group">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 group-hover:text-accent transition-colors" />
                <span className="text-sm text-primary-foreground/80">
                  Budhanilkantha 5, Kathmandu, Nepal
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 animate-fade-in-up animate-delay-500">
          <p className="text-center text-sm text-primary-foreground/60">
            © {currentYear} Data Drift Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
