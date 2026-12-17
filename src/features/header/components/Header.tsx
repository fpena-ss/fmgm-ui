import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { useHeaderQuery } from "@api/queries/header.query";
import type { Menu, MenuLink, DropdownItem } from "@interfaces/menu";

const NavLink = ({
    link,
    mobile = false,
    duplicado = false,
    onClose,
}: {
    link: MenuLink;
    mobile?: boolean;
    /** Otro enlace anterior apunta a la misma URL: este no se marca como activo. */
    duplicado?: boolean;
    onClose: () => void;
}) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLLIElement>(null);
    const navigate = useNavigate();
    const { location } = useRouterState();

    useEffect(() => {
        if (!dropdownOpen) return;
        const handleClick = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [dropdownOpen]);

    const baseClass = mobile
        ? "block text-fmgm-blue hover:text-fmgm-green transition-colors py-2 text-lg text-center w-full rounded-full"
        : "text-fmgm-blue/85 hover:text-fmgm-green hover:bg-fmgm-green/10 transition-colors text-sm font-medium px-3.5 py-2 rounded-full";

    const handleAnchorClick = () => {
        onClose();
        const anchorId = link.url?.replace(/^#/, '') ?? '';
        if (location.pathname === '/') {
            const el = document.getElementById(anchorId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            navigate({ to: '/' }).then(() => {
                setTimeout(() => {
                    const el = document.getElementById(anchorId);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            });
        }
    };

    if (link.navType === 'dropdown') {
        const items: DropdownItem[] = link.subItems ?? [];
        return (
            <li ref={dropdownRef} className="relative">
                <button
                    onClick={() => setDropdownOpen((v) => !v)}
                    className={`${baseClass} flex items-center gap-1`}
                >
                    {link.title}
                    <ChevronDownIcon
                        className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                    />
                </button>
                {dropdownOpen && (
                    <ul className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-fmgm-blue border border-fmgm-green/30 rounded-xl shadow-xl z-50 overflow-hidden">
                        {items.length === 0 ? (
                            <li className="px-4 py-3 text-fmgm-green/50 text-sm text-center">
                                Sin elementos
                            </li>
                        ) : (
                            items.map((item) => {
                                const abs = item.url.startsWith('/') || item.url.startsWith('http') ? item.url : `/${item.url}`;
                                const isExternal = item.url.startsWith('http');
                                return (
                                    <li key={item.id}>
                                        {isExternal || item.openInNewTab ? (
                                            <a
                                                href={abs}
                                                target={item.openInNewTab ? '_blank' : '_self'}
                                                rel="noopener noreferrer"
                                                onClick={() => { setDropdownOpen(false); onClose(); }}
                                                className="block px-5 py-3 text-sm text-fmgm-green hover:bg-fmgm-green/10 hover:text-fmgm-lime transition-colors border-b border-fmgm-green/10 last:border-0"
                                            >
                                                {item.title}
                                            </a>
                                        ) : (
                                            <a
                                                href={abs}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setDropdownOpen(false);
                                                    onClose();
                                                    navigate({ to: abs as '/' });
                                                }}
                                                className={`block px-5 py-3 text-sm transition-colors border-b border-fmgm-green/10 last:border-0 ${
                                                    location.pathname === abs
                                                        ? 'text-fmgm-lime font-semibold bg-fmgm-green/10'
                                                        : 'text-fmgm-green hover:bg-fmgm-green/10 hover:text-fmgm-lime'
                                                }`}
                                            >
                                                {item.title}
                                            </a>
                                        )}
                                    </li>
                                );
                            })
                        )}
                    </ul>
                )}
            </li>
        );
    }

    if (link.navType === 'anchor') {
        return (
            <li>
                <button onClick={handleAnchorClick} className={baseClass}>
                    {link.title}
                </button>
            </li>
        );
    }

    if (link.navType === 'external') {
        return (
            <li>
                <a
                    href={link.url}
                    target={link.openInNewTab ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className={baseClass}
                >
                    {link.title}
                </a>
            </li>
        );
    }

    const url = link.url ?? '/';
    const absoluteUrl = url.startsWith('/') || url.startsWith('http') ? url : `/${url}`;

    return (
        <li>
            <a
                href={absoluteUrl}
                onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    navigate({ to: absoluteUrl as '/' });
                }}
                className={`${baseClass} ${!duplicado && location.pathname === absoluteUrl ? 'text-fmgm-lime! bg-fmgm-green font-semibold' : ''}`}
            >
                {link.title}
            </a>
        </li>
    );
};

const esSimple = (l: MenuLink) => !l.navType || l.navType === 'internal';
const esDuplicado = (links: MenuLink[], link: MenuLink) =>
    esSimple(link) && links.findIndex((l) => esSimple(l) && (l.url ?? '/') === (link.url ?? '/')) !== links.indexOf(link);

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { data } = useHeaderQuery();
    const menu: Menu = data?.data;
    const headerRef = useRef<HTMLElement>(null);
    const [overHero, setOverHero] = useState(false);
    const pathname = useRouterState({ select: (s) => s.location.pathname });

    // Publica el alto del menú (para que un banner pueda quedar debajo de él) y lo vuelve
    // transparente mientras está sobre un banner con "superponer menú".
    useEffect(() => {
        const header = headerRef.current;
        if (!header) return;
        const update = () => {
            document.documentElement.style.setProperty("--header-h", `${header.offsetHeight}px`);
            const hero = document.querySelector("[data-hero-menu]");
            setOverHero(!!hero && hero.getBoundingClientRect().top <= 1 && hero.getBoundingClientRect().bottom > header.offsetHeight);
        };
        update();
        const observer = new MutationObserver(update);
        observer.observe(document.body, { childList: true, subtree: true });
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [pathname, menu]);

    if (!menu) return null;

    const toggleMenu = () => setIsMenuOpen((v) => !v);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header
            ref={headerRef}
            className={`w-full sticky top-0 z-50 px-3 md:px-6 pt-3 pointer-events-none ${
                overHero && !isMenuOpen ? "hero-menu" : ""
            }`}
            // Sobre una foto: sombra en el texto para que se lea con cualquier imagen.
            style={overHero && !isMenuOpen ? { textShadow: "0 1px 6px rgba(0,0,0,0.85)" } : undefined}
        >
            <div className={`pointer-events-auto max-w-7xl mx-auto rounded-[2rem] backdrop-blur-xl transition-colors ${
                overHero && !isMenuOpen
                    ? "bg-black/30 border border-white/15"
                    : "bg-fmgm-cream/90 border border-fmgm-blue/10 shadow-lg shadow-fmgm-blue/10"
            }`}>
            <div className="flex justify-between items-center px-5 py-2">
                <Link to="/" onClick={closeMenu}>
                    <div className="flex items-center gap-4">
                        <img
                            src={`${import.meta.env.VITE_API_URL}${menu.logo.url}`}
                            alt={menu.title}
                            className="w-12 h-12 md:w-14 md:h-14 object-contain"
                        />
                        <h1 className={`text-lg md:text-xl font-semibold ${overHero && !isMenuOpen ? "text-white" : "text-fmgm-blue"}`}>{menu.title}</h1>
                    </div>
                </Link>

                <nav className="hidden md:flex justify-end gap-4">
                    <ul className="flex gap-6 items-center">
                        {menu.links.map((link: MenuLink) => (
                            <NavLink key={link.id} link={link} duplicado={esDuplicado(menu.links, link)} onClose={closeMenu} />
                        ))}
                    </ul>
                </nav>

                <button
                    className={`md:hidden p-2 ${overHero && !isMenuOpen ? "text-white" : "text-fmgm-blue"}`}
                    onClick={toggleMenu}
                    aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                >
                    {isMenuOpen ? (
                        <XMarkIcon className="w-6 h-6" />
                    ) : (
                        <Bars3Icon className="w-6 h-6" />
                    )}
                </button>
            </div>

            {isMenuOpen && (
                <nav className="md:hidden border-t border-fmgm-blue/10 px-6 py-4">
                    <ul className="flex flex-col gap-4 items-center">
                        {menu.links.map((link: MenuLink) => (
                            <NavLink key={link.id} link={link} mobile duplicado={esDuplicado(menu.links, link)} onClose={closeMenu} />
                        ))}
                    </ul>
                </nav>
            )}
            </div>
        </header>
    );
};
