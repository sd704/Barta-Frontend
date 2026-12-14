import { Logo } from "./primitives";

const Footer = () => {
    return (
        <footer className="border-t border-divider px-6 py-12 expanded:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 expanded:flex-row expanded:items-center">
                <Logo />
                <div className="font-mono text-xs tracking-wide text-muted">
                    Designed &amp; built by <span className="text-ink">Sagar Dutta</span>
                </div>
                <div className="font-mono text-xs text-muted">© 2026 Barta · v0.1.0</div>
            </div>
        </footer>
    );
};

export default Footer;
