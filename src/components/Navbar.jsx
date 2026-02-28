import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'Forms', 'Fruits', 'Reflect', 'Reward'];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-navy-900/80 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-8">
            <h1 className="font-arabic text-3xl text-gold-400 hover:text-gold-300 transition-colors cursor-pointer">
              توكل
            </h1>
            
            {/* Nav Links */}
            <div className="hidden md:flex items-center ms-80 space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-beige-100 hover:text-gold-400 transition-all duration-300 relative group"
                >
                  {link}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>

          {/* Crescent Icon */}
          <div className="relative">
            <div className="w-8 h-8 animate-glow">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 4C9.5 4 6.5 6.5 6.5 10C6.5 13.5 9.5 16 13 16C14.5 16 16 15.5 17 14.5C15 16 12.5 17 10 17C5.5 17 2 13.5 2 9C2 5.5 4.5 2.5 8 2C9.5 2 11 2.5 12 3.5C12.5 3.5 13 4 13 4Z" 
                      fill="#E9B17A" fillOpacity="0.8"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;