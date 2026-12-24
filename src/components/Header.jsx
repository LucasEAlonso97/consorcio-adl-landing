import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ConsorcioAdlLogo } from './Logo';

const LINKS = [
  { href: '#demo', name: 'Demo' },
  { href: '#solucion', name: 'Módulos' },
  { href: '#beneficios', name: 'Beneficios' }
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8 xl:px-0">
        <a href="#" aria-label="Consorcio ADL, inicio" className="shrink-0">
          <ConsorcioAdlLogo className="h-9 sm:h-11" />
        </a>
        <nav className="hidden gap-8 font-medium text-ink-soft md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink">
              {l.name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a
            href="#acceso-anticipado"
            className="rounded-md bg-ink px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white hover:bg-slab sm:px-5"
          >
            Solicitar acceso
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(!open)}
            className="-mr-2.5 cursor-pointer p-2.5 text-ink md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="menu"
          aria-label="Principal"
          className="absolute inset-x-0 top-full border-b-4 border-ink bg-paper px-4 pb-3 md:hidden"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-t border-line py-3.5 text-lg font-semibold text-ink"
            >
              {l.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
