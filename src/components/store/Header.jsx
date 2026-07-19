import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import CartButton from './CartButton';

const links = [
  { label: 'Que bom, que você chegou!', to: '/' },
  { label: 'Terapias Alternativas', to: '/terapias' },
  { label: 'Dança e Eventos', to: '/danca' },
  { label: 'AproprieSi!', to: '/apropriesi' },
  { label: 'Loja', to: '/loja' },
  { label: 'Fale Conosco', to: '/contato' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 h-[64px] backdrop-blur-xl bg-[#FAF9F6]/70 border-b border-[#e6e0d8]">
        <div className="max-w-7xl mx-auto h-full px-5 md:px-10 flex items-center justify-between">
          <Link
            to="/"
            className="font-heading text-xl md:text-2xl text-wine tracking-tight leading-none"
          >
            Nany Rodrigues<span className="text-wine">.</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-[0.9rem] tracking-wide transition-colors hover:text-wine ${
                  location.pathname === l.to ? 'text-wine' : 'text-[#2D2422]/80'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <CartButton />
            <button
              className="lg:hidden w-11 h-11 flex items-center justify-center text-[#2D2422]"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[#B38B71] flex flex-col animate-in fade-in duration-300">
          <div className="h-[64px] px-5 flex items-center justify-between">
           <span className="font-heading text-2xl text-[#FAF9F6]">
              Nany Rodrigues<span className="text-[#FAF9F6]">.</span>
            </span>
            <button
              className="w-11 h-11 flex items-center justify-center text-[#FAF9F6]"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
            >
              <X className="w-7 h-7" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center gap-6 px-8">
            {links.map((l, i) => (
              <Link
                key={l.to}
                to={l.to}
                className="font-heading text-4xl sm:text-5xl text-[#FAF9F6] hover:text-[#2D2422] transition-colors"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}