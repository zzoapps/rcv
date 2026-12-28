import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  {
    id: 'rcv',
    label: 'RCV',
    subtitle: 'Risco Cardiovascular',
    href: 'https://zzoapps.github.io/rcv/',
  },
  {
    id: 'calcinped',
    label: 'CALCINPED',
    subtitle: 'Cálculos Pediátricos',
    href: 'https://zzoapps.github.io/calcinped/',
  },
  {
    id: 'pele',
    label: 'PELE',
    subtitle: 'Dermatologia e Feridas',
    href: 'https://zzoapps.github.io/pele/',
  },
];

export default function HamburgerMenu({ currentApp = 'rcv' }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = 'app-nav-menu';

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Abrir menu de navegação"
        aria-expanded={isOpen}
        aria-controls={menuId}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/20 text-white backdrop-blur-xs transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <nav
          id={menuId}
          aria-label="Navegação entre aplicativos"
          className="absolute left-0 top-full z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#CFE0EC] bg-white p-2 text-[#1E293B] shadow-lg"
        >
          <p className="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            Navegação
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === currentApp;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#009EAA] ${
                      isActive
                        ? 'bg-[#E8F6F8] text-[#0C4E6E]'
                        : 'text-[#1E293B] hover:bg-[#F1F6F8]'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-tight tracking-wide">
                        {item.label}
                      </span>
                      <span
                        className={`block truncate text-xs ${
                          isActive ? 'text-[#0E7088]' : 'text-[#64748B]'
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </span>
                    {isActive && (
                      <span className="shrink-0 rounded-full border border-[#B8E3EA] bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0C4E6E]">
                        Atual
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
