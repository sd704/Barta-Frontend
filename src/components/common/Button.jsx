import { Link } from "react-router-dom"
import { motion } from "motion/react"
import cn from "../../utils/cn"
import { TAP } from "../../utils/animations"

const MotionLink = motion.create(Link)

const VARIANTS = {
    ink: "bg-ink text-on-ink shadow-ink hover:bg-ink-hover",
    accent: "bg-accent text-on-accent shadow-raised-sm hover:bg-accent-hi",
    raised: "bg-page text-ink shadow-raised-sm hover:text-accent",
    ghost: "text-muted hover:bg-ink/5 hover:text-ink",
    danger: "bg-danger-strong text-on-accent shadow-raised-sm hover:bg-danger",
}

const SIZES = {
    sm: "h-9 px-4 text-xs pointer-coarse:h-11",
    md: "h-11 px-6 text-sm",
    lg: "h-12 px-8 text-sm",
}

// Pill button for every text action. `to` renders a router Link; icon / iconRight are lucide components
const Button = ({ variant = "ink", size = "md", to, icon: Icon, iconRight: IconRight, full = false, type = "button", className, children, ...rest }) => {
    const cls = cn(
        "relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-mono tracking-wider transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
        VARIANTS[variant], SIZES[size], full && "w-full shrink", className
    )
    const content = <>
        {Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />}
        {children}
        {IconRight && <IconRight className="size-4 shrink-0" aria-hidden="true" />}
    </>

    if (to) return <MotionLink to={to} whileTap={TAP} className={cls} {...rest}>{content}</MotionLink>
    return <motion.button type={type} whileTap={TAP} className={cls} {...rest}>{content}</motion.button>
}

export default Button
