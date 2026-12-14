import { motion } from "motion/react"

// Spinning neumorphic clock above "AUTHENTICATE"
const AuthHeader = () => {
    return (
        <div className="mb-12 text-center short:mb-3">
            <motion.div className="relative mb-8 inline-block short:hidden" animate={{ rotate: [0, 360] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
                <div className="relative flex size-16 items-center justify-center rounded-full bg-page shadow-raised">
                    <div className="size-12 rounded-full bg-page shadow-inset-deep">
                        <div className="absolute top-3 left-1/2 h-4 w-0.5 origin-bottom bg-accent" />
                    </div>
                </div>
            </motion.div>
            <h1 className="mb-2 font-mono text-2xl tracking-widest text-ink">AUTHENTICATE</h1>
            <p className="font-mono text-xs tracking-wider text-muted">SYSTEM ACCESS CONTROL</p>
        </div>
    )
}

export default AuthHeader
