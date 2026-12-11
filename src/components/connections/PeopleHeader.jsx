import { motion } from "motion/react"

const PeopleHeader = () => {
    return (
        <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">PEOPLE</h1>
            <p className="text-zinc-500 text-xs font-mono mt-1 uppercase tracking-widest">Find · Connect · Curate</p>
        </motion.div>
    )
}

export default PeopleHeader
