import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import solarix from '@/assets/solarix.png';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Subsidy', href: '/subsidy' },
    { label: 'Services', href: '/services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact-us' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'glass-effect shadow-[var(--shadow-card)] py-2' 
        : 'bg-transparent py-4'
    }`}>
      <div className="section-container">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center">
            <div className="w-16 h-16 flex items-center justify-center">
              <img 
                src={solarix} 
                alt="SolarixSecureSystems Solar Installation" 
                className="w-full h-auto"
              />
            </div>
            <h1 className="text-lg font-heading font-bold text-primary">
              SolarixSecureSystems
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`transition-colors duration-300 font-medium relative group ${
                  location.pathname === item.href
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  location.pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <Link to="/contact-us">
              <Button className="btn-enquire">
                Enquire Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button variant="outline" size="sm" onClick={() => setIsMobileMenuOpen(true)}>
              Menu
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-0 left-0 w-full h-full bg-background z-40 flex flex-col items-center justify-center space-y-6 text-center px-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium transition-colors duration-300 ${
                location.pathname === item.href
                  ? 'text-primary font-semibold'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact-us">
            <Button className="btn-enquire" onClick={() => setIsMobileMenuOpen(false)}>
              Enquire Now
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(false)}>
            Close
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
