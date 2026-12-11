import { Logo } from "./primitives";

const Footer = () => {
    return (
        <footer className="border-t border-[#e7e3da] px-5 py-12 md:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <Logo />
                <div className="font-mono text-[11px] tracking-wide text-[#5a5a60]">
                    Designed &amp; built by <span className="text-[#0e0e10]">Sagar Dutta</span>
                </div>
                <div className="font-mono text-[11px] text-[#5a5a60]">© 2026 Barta · v0.1.0</div>
            </div>
        </footer>
    );
};

export default Footer;
