import { useEffect, useRef } from 'react';
import { landingHref } from '../../lib/briefLinks';

/**
 * Marco visual de las páginas de brief: mismo naranja, logo de fondo y
 * tipografía que la landing, con una barra simple en lugar del menú completo.
 */
const BriefLayout = ({ children }) => {
  const home = landingHref();
  const topRef = useRef(null);

  // Al entrar desde la landing el scroll queda abajo: arrancar arriba.
  useEffect(() => {
    window.scrollTo(0, 0);
    topRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, []);
  const external = home.startsWith('http');

  return (
    <div ref={topRef} className="min-h-screen bg-brand-orange font-sans text-white selection:bg-white selection:text-brand-orange overflow-x-hidden relative">
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center">
        <img
          src="/images/logo-m.png"
          alt=""
          className="w-[85%] h-[85%] object-contain opacity-10 drop-shadow-2xl mix-blend-overlay contrast-125 brightness-110"
        />
      </div>

      <header className="fixed top-0 left-0 right-0 w-full z-50 bg-brand-orange shadow-md">
        <nav className="max-w-5xl mx-auto px-6 py-2 flex items-center justify-between">
          <a href={home} className="flex items-center hover:opacity-90 transition-opacity">
            <img src="/images/logo-marlo-nav.webp" alt="marlo comunica" className="h-10 w-auto" />
          </a>
          <a
            href={home}
            {...(external ? { rel: 'noopener' } : {})}
            className="text-white text-xs sm:text-sm font-bold uppercase tracking-wide hover:opacity-80 transition-opacity"
          >
            Ir a la web
          </a>
        </nav>
      </header>

      <main className="relative z-10 pt-14">{children}</main>

      <footer className="relative z-10 border-t border-white/20">
        <p className="max-w-5xl mx-auto px-6 py-5 text-center text-xs text-white/60">
          © 2026 Marlo comunica · Todos los derechos reservados
        </p>
      </footer>
    </div>
  );
};

export default BriefLayout;
