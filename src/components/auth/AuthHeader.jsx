import { motion } from "motion/react"

// Spinning neumorphic clock above "AUTHENTICATE"
const AuthHeader = () => {
    return (
        <div className="mb-12 text-center">
            <motion.div className="inline-block mb-8 relative" animate={{ rotate: [0, 360] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
                <div className="w-16 h-16 bg-zinc-200 rounded-full relative flex items-center justify-center"
                    style={{ boxShadow: "8px 8px 16px rgba(0,0,0,0.2), -8px -8px 16px rgba(255,255,255,0.8)" }}>
                    <div className="w-12 h-12 bg-zinc-200 rounded-full"
                        style={{ boxShadow: "inset 4px 4px 8px rgba(0,0,0,0.15), inset -4px -4px 8px rgba(255,255,255,0.7)" }}>
                        <div className="absolute top-3 left-1/2 w-0.5 h-4 bg-orange-600 origin-bottom" />
                    </div>
                </div>
            </motion.div>
            <h1 className="text-2xl font-mono tracking-widest text-zinc-900 mb-2">AUTHENTICATE</h1>
            <p className="text-xs font-mono text-zinc-500 tracking-wider">SYSTEM ACCESS CONTROL</p>
        </div>
    )
}

export default AuthHeader
