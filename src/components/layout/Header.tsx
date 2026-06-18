import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, ChevronDown } from 'lucide-react';
import { mainNav, announcementBar } from '../../data/navigation';
import { brand } from '../../data/content';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((i) => (i + 1) % announcementBar.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-bg-dark text-text-on-dark text-center text-sm py-2 px-4 overflow-hidden">
        <div className="flex items-center justify-center gap-4">
          <span className="transition-opacity duration-500">
            {announcementBar[announcementIdx]}
          </span>
        </div>
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-50 h-14 flex items-center justify-between px-6 lg:px-10 transition-all duration-300 ${
          scrolled
            ? 'bg-bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-bg-white'
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-text-primary">
          <span>{brand.shortName}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {mainNav.map((item) => (
            <div key={item.label} className="relative group">
              {item.children ? (
                <button className="flex items-center gap-1 text-[15px] font-medium text-text-primary hover:opacity-70 transition-opacity">
                  {item.label}
                  <ChevronDown size={14} />
                </button>
              ) : (
                <Link
                  to={item.link}
                  className="text-[15px] font-medium text-text-primary hover:opacity-70 transition-opacity"
                >
                  {item.label}
                </Link>
              )}

              {/* Dropdown */}
              {item.children && (
                <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-bg-white rounded-xl shadow-lg p-2 min-w-[180px]">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.link}
                        className="block px-4 py-2 text-sm text-text-primary hover:bg-bg-light rounded-lg transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Link to="/carrito" className="text-text-primary hover:opacity-70 transition-opacity">
            <ShoppingBag size={20} />
          </Link>
          <a
            href="https://wa.me/505XXXXXXXX?text=Hola%20Enbici%2C%20quiero%20informaci%C3%B3n"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-primary btn-primary-on-light text-sm"
          >
            Escribinos
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-text-primary"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[calc(2.5rem+3.5rem)] z-40 bg-bg-white p-6 lg:hidden">
          <nav className="flex flex-col gap-4">
            {mainNav.map((item) => (
              <div key={item.label}>
                <Link
                  to={item.link}
                  className="text-lg font-medium text-text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-2 flex flex-col gap-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.link}
                        className="text-sm text-text-muted-light"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="mt-8">
            <a
              href="https://wa.me/505XXXXXXXX?text=Hola%20Enbici%2C%20quiero%20informaci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-primary-on-light w-full text-center"
            >
              Escribinos por WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
