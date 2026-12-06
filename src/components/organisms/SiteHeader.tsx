import { useState } from "react";
import type { JSX } from "react";
import { Link } from "react-router-dom";

export function SiteHeader(): JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-primary text-black">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-5 lg:px-8">
        <Link
          to="/#inicio"
          className="text-2xl font-bold"
          onClick={() => setMenuOpen(false)}
        >
          Where in the world?
        </Link>

        <button
          type="button"
          className="rounded-md border border-black px-3 py-2 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
        >
          {menuOpen ? "Cerrar ✕" : "Menú ☰"}
        </button>

        <nav
          id="menu-principal"
          aria-label="Navegación principal"
          className={`${
            menuOpen ? "block" : "hidden"
          } absolute left-0 top-full z-50 w-full bg-primary p-5 md:static md:block md:w-auto md:p-0`}
        >
          <ul className="flex flex-col gap-5 text-sm font-medium md:flex-row md:items-center md:gap-6">
            <li>
              <Link to="/#inicio" onClick={() => setMenuOpen(false)}>
                Inicio
              </Link>
            </li>

            <li>
              <Link to="/#paises" onClick={() => setMenuOpen(false)}>
                Explorar países
              </Link>
            </li>

            <li>
              <Link to="/#acerca-de" onClick={() => setMenuOpen(false)}>
                Acerca de
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}