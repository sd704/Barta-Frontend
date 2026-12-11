import { motion } from 'motion/react'
import RaisedCard from '../components/common/RaisedCard'
import FloatingOrbs from '../components/common/FloatingOrbs'
import Big404 from '../components/notFound/Big404'
import NotFoundMessage from '../components/notFound/NotFoundMessage'

const NotFound = () => {
    return (
        <div className="size-full flex items-center justify-center overflow-hidden relative">
            <div className="relative z-10 flex flex-col items-center px-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative">
                    <RaisedCard className="px-16 py-12">
                        <Big404 />
                    </RaisedCard>
                </motion.div>
                <NotFoundMessage />
            </div>

            <FloatingOrbs />
        </div>
    )
}

export default NotFound
