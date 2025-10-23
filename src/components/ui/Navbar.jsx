import React from 'react';
import PrimaryButton from './PrimaryButton';

const Navbar = ({ onGetStarted }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Features', href: '#features', icon: '⭐' },
    { label: 'Inventory', href: '#inventory', icon: '🚗' },
    { label: 'Financing', href: '#financing', icon: '💳' },
    { label: 'About', href: '#about', icon: 'ℹ️' },
    { label: 'Contact', href: '#contact', icon: '📞' }
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className={`w-full bg-amber-900/80 backdrop-blur-md border-b transition-all duration-300 sticky top-0 z-50 ${
        isScrolled 
          ? 'bg-amber-900/95 backdrop-blur-lg border-amber-200/10 shadow-2xl' 
          : 'bg-amber-900/80 backdrop-blur-md border-amber-200/5'
      }`}>
        <div className="max-w-7xl mx-auto py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center group cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-brown-500 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <span className="text-white font-bold text-sm">DN</span>
              </div>
              <span className="text-white font-bold text-xl bg-gradient-to-r from-amber-400 to-brown-500 bg-clip-text text-transparent">
                DanikNik
              </span>
            </div>

            {/* Desktop Menu - WITH YOUR SPECIFIED ITEMS */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-amber-200 hover:text-white transition-all duration-300 font-medium px-4 py-2 rounded-lg hover:bg-amber-800/50 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-brown-500 group-hover:w-3/5 transition-all duration-300"></span>
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <PrimaryButton 
                label="Get Started" 
                onClick={onGetStarted}
                size="medium"
                className="hover:shadow-amber-500/25"
              />
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-amber-200 hover:text-white transition-all duration-300 p-2 rounded-lg hover:bg-amber-800/50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1.5">
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}></div>
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}></div>
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`md:hidden bg-amber-800/95 backdrop-blur-lg border-t border-amber-200/10 transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col space-y-1">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-amber-200 hover:text-white transition-all duration-300 font-medium py-3 px-4 rounded-lg hover:bg-amber-700/50 hover:translate-x-2 flex items-center group"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="w-2 h-2 bg-amber-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-amber-200/10">
                <PrimaryButton 
                  label="Start Here" 
                  onClick={() => {
                    onGetStarted();
                    setIsMenuOpen(false);
                  }}
                  size="small"
                  fullWidth
                  className="hover:shadow-amber-500/25"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-amber-900/95 backdrop-blur-lg border-t border-amber-200/10 z-50 py-2 px-4">
        <div className="flex justify-between items-center">
          
          {/* First 3 Navigation Items */}
          {navItems.slice(0, 3).map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex flex-col items-center text-amber-200 hover:text-amber-400 transition-all duration-300 flex-1 py-1"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="text-lg mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </a>
          ))}
          
          {/* More Button */}
          <button 
            className="flex flex-col items-center text-amber-200 hover:text-amber-400 transition-all duration-300 flex-1 py-1"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="text-lg mb-1">⋯</span>
            <span className="text-xs font-medium">More</span>
          </button>

          {/* Get Started Button */}
          <button 
            className="flex flex-col items-center text-amber-400 hover:text-amber-300 transition-all duration-300 flex-1 py-1"
            onClick={onGetStarted}
          >
            <span className="text-lg mb-1">🚀</span>
            <span className="text-xs font-medium">Get Started</span>
          </button>
        </div>
      </nav>

      {/* Mobile More Menu Modal */}
      {isMenuOpen && (
        <div className="md:hidden fixed bottom-16 left-4 right-4 bg-amber-800/95 backdrop-blur-lg rounded-2xl border border-amber-200/10 shadow-2xl z-40 p-4">
          <div className="grid grid-cols-2 gap-3">
            {/* Remaining Navigation Items */}
            {navItems.slice(3).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 text-amber-200 hover:text-white hover:bg-amber-700/50 p-3 rounded-xl transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </a>
            ))}
            {/* Additional Menu Items */}
            <div className="flex items-center gap-3 text-amber-300/70 p-3 rounded-xl">
              <span className="text-lg">👤</span>
              <span className="font-medium">Profile</span>
            </div>
            <div className="flex items-center gap-3 text-amber-300/70 p-3 rounded-xl">
              <span className="text-lg">⚙️</span>
              <span className="font-medium">Settings</span>
            </div>
          </div>
        </div>
      )}

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Spacer for mobile bottom nav */}
      <div className="md:hidden pb-16"></div>
    </>
  );
};

export default Navbar;