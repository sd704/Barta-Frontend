import { useEffect, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import Button from "../common/Button";
import IconButton from "../common/IconButton";
import Modal from "../common/Modal";
import cn from "../../utils/cn";
import { Logo, scrollToHash } from "./primitives";

const LINKS = [
    { href: "#journeys", label: "Journeys" },
    { href: "#stories", label: "Stories" },
    { href: "#privacy", label: "Privacy" },
    { href: "#pricing", label: "Pricing" },
];

// Sticky top bar, blurs once the page scrolls. Sign in -> /auth#login, Get started -> /auth#signup.
// Below expanded the section links move into a menu (bottom sheet on phones)
const Nav = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    useEffect(() => {
        const on = () => setScrolled(window.scrollY > 12);
        on();
        window.addEventListener("scroll", on, { passive: true });
        return () => window.removeEventListener("scroll", on);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={cn("fixed inset-x-0 top-0 z-50 transition-all safe-top", scrolled && "border-b border-divider bg-page/75 backdrop-blur-md")}>
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 expanded:px-8">
                <Logo />
                <nav className="hidden items-center gap-8 text-sm text-muted expanded:flex">
                    {LINKS.map((l) => (
                        <a key={l.href} href={l.href} onClick={(e) => scrollToHash(e, l.href)} className="transition-colors hover:text-ink pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center">{l.label}</a>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    <Button to="/auth#login" variant="ghost" size="sm">Sign in</Button>
                    <Button to="/auth#signup" size="sm" iconRight={ArrowRight} className="hidden medium:inline-flex">Get started</Button>
                    <IconButton icon={Menu} label="Menu" variant="ghost" size="sm" className="expanded:hidden"
                        aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)} />
                </div>
            </div>

            <Modal open={menuOpen} onClose={closeMenu} title="Menu">
                <nav aria-label="Sections">
                    <ul className="flex flex-col gap-1">
                        {LINKS.map((l) => (
                            <li key={l.href}>
                                <a href={l.href} onClick={(e) => { closeMenu(); scrollToHash(e, l.href); }}
                                    className="flex min-h-12 items-center rounded-xl px-3 text-base font-medium text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink">
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="mt-6 flex flex-col gap-3 border-t border-divider pt-6">
                    <Button to="/auth#login" variant="raised" full onClick={closeMenu}>Log in</Button>
                    <Button to="/auth#signup" iconRight={ArrowRight} full onClick={closeMenu}>Get started</Button>
                </div>
            </Modal>
        </header>
    );
};

export default Nav;
