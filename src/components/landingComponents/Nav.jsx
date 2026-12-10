import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu } from "lucide-react";
import { Logo, scrollToHash } from "./primitives";

const LINKS = [
    { href: "#journeys", label: "Journeys" },
    { href: "#stories", label: "Stories" },
    { href: "#privacy", label: "Privacy" },
    { href: "#pricing", label: "Pricing" },
];

// Sticky top bar, blurs once the page scrolls. Sign in -> /auth#login, Get started -> /auth#signup
const Nav = () => {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const on = () => setScrolled(window.scrollY > 12);
        on();
        window.addEventListener("scroll", on, { passive: true });
        return () => window.removeEventListener("scroll", on);
    }, []);

    return (
        <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-[#e7e3da] bg-[#faf8f4]/75 backdrop-blur-md" : ""}`}>
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
                <Logo />
                <nav className="hidden items-center gap-8 text-sm text-[#5a5a60] md:flex">
                    {LINKS.map((l) => (
                        <a key={l.href} href={l.href} onClick={(e) => scrollToHash(e, l.href)} className="transition-colors hover:text-[#0e0e10]">{l.label}</a>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    <Link to="/auth#login" className="text-sm text-[#5a5a60] transition-colors hover:text-[#0e0e10]">Sign in</Link>
                    <Link to="/auth#signup" className="hidden items-center gap-1.5 rounded-full bg-[#0e0e10] px-4 py-2 text-sm text-[#faf8f4] sm:inline-flex">
                        Get started <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button type="button" aria-label="Menu" className="grid h-9 w-9 place-items-center rounded-full border border-[#e7e3da] md:hidden">
                        <Menu className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Nav;
