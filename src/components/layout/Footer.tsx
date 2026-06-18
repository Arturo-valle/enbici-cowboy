import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { footer, brand } from '../../data/content';

export function Footer() {
  return (
    <footer className="bg-bg-dark text-text-on-dark">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-text-on-dark">
              Explorar
            </h3>
            <ul className="space-y-3">
              {footer.explore.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.link}
                    className="text-sm text-text-muted-dark hover:text-text-on-dark transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-text-on-dark">
              Servicios
            </h3>
            <ul className="space-y-3">
              {footer.services.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.link}
                    className="text-sm text-text-muted-dark hover:text-text-on-dark transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-text-on-dark">
              Nosotros
            </h3>
            <ul className="space-y-3">
              {footer.about.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.link}
                    className="text-sm text-text-muted-dark hover:text-text-on-dark transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-text-on-dark">
              Ayuda
            </h3>
            <ul className="space-y-3">
              {footer.help.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.link}
                    className="text-sm text-text-muted-dark hover:text-text-on-dark transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-text-on-dark">
              {footer.newsletter.heading}
            </h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex"
            >
              <input
                type="email"
                placeholder={footer.newsletter.placeholder}
                className="flex-1 bg-transparent border border-white/15 px-3 py-2.5 text-sm text-text-on-dark placeholder:text-white/30 focus:border-accent focus:outline-none rounded-l-sm"
              />
              <button
                type="submit"
                className="flex items-center justify-center border border-l-0 border-white/15 px-3 text-white/60 hover:text-text-on-dark transition-colors rounded-r-sm"
              >
                <Send size={16} />
              </button>
            </form>

            {/* Social */}
            <div className="flex gap-4 mt-6">
              <a
                href={footer.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-text-on-dark transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href={footer.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-text-on-dark transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-lg font-bold tracking-tight">
              {brand.shortName}
            </Link>
          </div>

          <div className="flex items-center gap-2 text-sm text-text-muted-dark">
            <span>{footer.reviews}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-text-muted-dark">
            {footer.legal.map((item) => (
              <Link key={item.label} to={item.link} className="hover:text-text-on-dark transition-colors">
                {item.label}
              </Link>
            ))}
            <span>{footer.copyright}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
