import { Link } from "react-router-dom"
import { motion } from "motion/react"
import cn from "../../utils/cn"
import { TAP } from "../../utils/animations"

const MotionLink = motion.create(Link)

const VARIANTS = {
    raised: "bg-page text-ink-2 shadow-key hover:text-accent",
    accent: "bg-accent text-on-accent shadow-raised-sm hover:bg-accent-hi",
    plain: "bg-card text-ink-2 shadow-md hover:text-accent",
    ghost: "text-muted hover:bg-ink/5 hover:text-ink",
}

const SIZES = {
    sm: ["size-9 pointer-coarse:size-11", "size-4"],
    md: ["size-10 pointer-coarse:size-11", "size-4.5"],
    lg: ["size-11", "size-5"],
}

// Round icon-only button. `label` is required: it is both the aria-label and the hover title
const IconButton = ({ icon: Icon, label, variant = "raised", size = "md", active = false, to, type = "button", className, iconClassName, children, ...rest }) => {
    const [box, glyph] = SIZES[size]
    const cls = cn(
        "relative inline-grid shrink-0 place-items-center rounded-full transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
        box, VARIANTS[active ? "accent" : variant], className
    )
    const content = children ?? <Icon className={cn(glyph, iconClassName)} aria-hidden="true" />

    if (to) return <MotionLink to={to} aria-label={label} title={label} whileTap={TAP} className={cls} {...rest}>{content}</MotionLink>
    return <motion.button type={type} aria-label={label} title={label} whileTap={TAP} className={cls} {...rest}>{content}</motion.button>
}

export default IconButton
