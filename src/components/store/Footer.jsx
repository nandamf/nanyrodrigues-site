import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-umber text-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col items-center gap-8 text-center">
        <span className="font-heading text-3xl">Nany Rodrigues<span className="text-[#B38B71]">.</span></span>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-[#FAF9F6]/80">
          <Link to="/contato" className="hover:text-[#B38B71] transition-colors">Contato</Link>
          <Link to="/terapias" className="hover:text-[#B38B71] transition-colors">Terapias</Link>
          <Link to="/danca" className="hover:text-[#B38B71] transition-colors">Dança e Eventos</Link>
          <Link to="/loja" className="hover:text-[#B38B71] transition-colors">Loja</Link>
          <Link to="/politica-de-privacidade" className="hover:text-[#B38B71] transition-colors">Política de Privacidade</Link>
        </nav>

        <div className="flex items-center gap-5">
          <a href="https://www.instagram.com/nanyrodrigues.oficial/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-11 h-11 flex items-center justify-center rounded-full border border-[#FAF9F6]/25 hover:border-[#B38B71] hover:text-[#B38B71] transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="https://api.whatsapp.com/message/64KVJS52QMFAA1?autoload=1&app_absent=0" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-11 h-11 flex items-center justify-center rounded-full border border-[#FAF9F6]/25 hover:border-[#B38B71] hover:text-[#B38B71] transition-colors">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M17.5 14.4c-.3-.15-1.7-.85-2-.94-.26-.1-.45-.15-.64.14-.19.28-.73.94-.9 1.13-.16.19-.33.21-.61.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.04-.17-.29-.02-.44.13-.59.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.08-.14-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36s-1 .98-1 2.38 1.02 2.76 1.17 2.95c.14.19 2.02 3.08 4.9 4.32.68.29 1.22.47 1.63.6.69.22 1.31.19 1.8.12.55-.08 1.7-.7 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34zM12 2a10 10 0 0 0-8.5 15.28L2 22l4.85-1.27A10 10 0 1 0 12 2z"/></svg>
          </a>
        </div>
      </div>
      <div className="border-t border-[#FAF9F6]/10 py-5 text-center text-xs text-[#FAF9F6]/50">
        © {new Date().getFullYear()} Nany Rodrigues. Todos os direitos reservados.
      </div>
    </footer>
  );
}