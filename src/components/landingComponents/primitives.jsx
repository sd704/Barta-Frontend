import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

// Landing palette (inline everywhere): paper #faf8f4, surface #fff, ink #0e0e10, muted ink #5a5a60,
// hairline #e7e3da, secondary #f1ece2, accent = Tailwind orange-600 (#ea580c, same as the app), moss #3f5a3a
// Fonts come from the three CSS variables set on the page root in pages/Landing.jsx:
//   font-sans = Inter Tight, font-serif = Instrument Serif (display), font-mono = JetBrains Mono

export const ease = [0.22, 1, 0.36, 1];

// Big emotional headlines
export const DISPLAY = "font-serif font-normal tracking-[-0.02em]";

// Subtle dotted paper texture
export const PAPER_GRAIN = "bg-[radial-gradient(circle_at_1px_1px,rgba(14,14,16,0.045)_1px,transparent_0)] bg-[length:22px_22px]";

// Smooth scroll for #anchors (document scroll, no router navigation)
export const scrollToHash = (e, hash) => {
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const MotionLink = motion.create(Link);

// Button, #anchor or router link depending on `to`
export const Cta = ({ to, className = "", children, ...rest }) => {
    if (!to) return <motion.button type="button" className={className} {...rest}>{children}</motion.button>;
    if (to.startsWith("#")) return <motion.a href={to} onClick={(e) => scrollToHash(e, to)} className={className} {...rest}>{children}</motion.a>;
    return <MotionLink to={to} className={className} {...rest}>{children}</MotionLink>;
};

export const Reveal = ({ children, delay = 0, y = 24, className }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease, delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export const LabelMono = ({ children, className = "text-[#5a5a60]" }) => {
    return <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${className}`}>{children}</span>;
};

const CHIP_TONES = {
    default: "bg-[#f1ece2] text-[#0e0e10]",
    accent: "bg-orange-600/10 text-orange-600",
    moss: "bg-[#3f5a3a]/10 text-[#3f5a3a]",
};

export const Chip = ({ children, tone = "default" }) => {
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium font-mono ${CHIP_TONES[tone]}`}>
            {children}
        </span>
    );
};

// App-window chrome with the hardware-style corner screws
export const WindowFrame = ({ title, children, className = "" }) => {
    return (
        <div className={`relative overflow-hidden rounded-2xl border border-[#e7e3da] bg-white shadow-[0_30px_80px_-30px_rgba(14,14,16,0.18),0_2px_0_rgba(14,14,16,0.03)] ${className}`}>
            <span className="absolute left-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#e7e3da]" />
            <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#e7e3da]" />
            <span className="absolute bottom-2.5 left-2.5 h-1.5 w-1.5 rounded-full bg-[#e7e3da]" />
            <span className="absolute bottom-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-[#e7e3da]" />
            <div className="flex items-center justify-between border-b border-[#e7e3da] px-5 py-3">
                <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e7e3da]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e7e3da]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e7e3da]" />
                </div>
                {title && <LabelMono>{title}</LabelMono>}
                <span className="w-10" />
            </div>
            {children}
        </div>
    );
};

export const PrimaryButton = ({ children, to, className = "" }) => {
    return (
        <Cta to={to} whileHover={{ y: -1 }} whileTap={{ y: 0 }}
            className={`group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0e0e10] px-5 py-3 text-sm font-medium text-[#faf8f4] transition-shadow hover:shadow-[0_10px_30px_-10px_rgba(14,14,16,0.45)] ${className}`}>
            {children}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Cta>
    );
};

export const GhostButton = ({ children, to, className = "" }) => {
    return (
        <Cta to={to} whileHover={{ y: -1 }}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e7e3da] bg-transparent px-5 py-3 text-sm font-medium text-[#0e0e10] transition-colors hover:bg-[#f1ece2] ${className}`}>
            {children}
        </Cta>
    );
};

export const Logo = ({ className = "" }) => {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <img src="/icon.svg" alt="Barta Icon" className="h-7 w-7" />
            <span className="text-lg font-semibold tracking-tight">Barta</span>
        </div>
    );
};
