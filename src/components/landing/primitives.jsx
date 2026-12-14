import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Button from "../common/Button";
import RaisedPanel from "../common/RaisedPanel";
import CornerDots from "../common/CornerDots";
import cn from "../../utils/cn";

// The landing uses the app's named colours (canvas-grid page, bg-card paper, divider bands, ink text, accent)
// and the global fonts: font-sans = Inter Tight, font-serif = Gelasio (headlines only), font-mono = Inconsolata

export const ease = [0.22, 1, 0.36, 1];

// Big emotional headlines
export const DISPLAY = "font-serif font-normal tracking-tight";

// The page root already paints the app's grid paper; kept for sections that want it on their own surface
export const PAPER_GRAIN = "canvas-grid";

// Asks the lazy sections (LazySection) at or above the given id to mount
export const REVEAL_EVENT = "landing:reveal";

// True while the target, or a section above it, is still a lazy placeholder
const isPending = (id) => {
    const first = document.querySelector("[data-lazy-section]");
    const target = document.getElementById(id);
    return !!first && !!target && !(target.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING);
};

// Smooth scroll for #anchors (document scroll, no router navigation). Lazy sections up to the target mount
// first so it doesn't move mid-scroll; on a slow connection it scrolls anyway after 5s
export const scrollToHash = (e, hash) => {
    const id = hash.slice(1);
    if (!document.getElementById(id)) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent(REVEAL_EVENT, { detail: id }));
    const giveUp = performance.now() + 5000;
    const go = () => {
        if (isPending(id) && performance.now() < giveUp) return requestAnimationFrame(go);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    go();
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

// Decorative copy of an app screen: not focusable, not clickable, hidden from screen readers
export const StaticDemo = ({ className, style, children }) => {
    return <div inert aria-hidden="true" className={className} style={style}>{children}</div>;
};

// className replaces the default muted colour (e.g. "text-on-ink/60" on dark panels)
export const LabelMono = ({ children, className }) => {
    return <span className={cn("micro", className)}>{children}</span>;
};

const CHIP_TONES = {
    default: "bg-divider text-ink",
    accent: "bg-accent/10 text-accent",
    moss: "bg-success/10 text-success",
};

// Rounded-full micro tag
export const Chip = ({ children, tone = "default" }) => {
    return (
        <span className={cn("micro inline-flex items-center gap-1.5 rounded-full px-3 py-1", CHIP_TONES[tone])}>
            {children}
        </span>
    );
};

// App window: the raised panel with its corner dots, optional title bar
export const WindowFrame = ({ title, children, className }) => {
    return (
        <RaisedPanel size="none" dots={false} className={cn("overflow-hidden", className)}>
            {title && (
                <div className="border-b border-divider px-12 py-3 text-center">
                    <LabelMono>{title}</LabelMono>
                </div>
            )}
            {children}
            <CornerDots />
        </RaisedPanel>
    );
};

// #anchors scroll smoothly instead of navigating
const anchorProps = (to) => (to?.startsWith("#") ? { onClick: (e) => scrollToHash(e, to) } : {});

export const PrimaryButton = ({ children, to, className }) => {
    return (
        <Button to={to} {...anchorProps(to)} whileHover={{ y: -1 }} className={cn("group", className)}>
            {children}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Button>
    );
};

export const GhostButton = ({ children, to, className }) => {
    return (
        <Button variant="raised" to={to} {...anchorProps(to)} whileHover={{ y: -1 }} className={className}>
            {children}
        </Button>
    );
};

export const Logo = ({ className = "" }) => {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <img src="/icon.svg" alt="Barta Icon" className="size-8" />
            <span className="text-lg font-semibold tracking-tight">Barta</span>
        </div>
    );
};
