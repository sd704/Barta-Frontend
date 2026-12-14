import { motion } from "motion/react"

const PostCard = ({ imageUrl, likes, comments, date }) => {

    // Post Card on Profile Page

    return (
        <motion.div
            initial={false}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: "easeInOut", }}
            className="bg-page rounded-2xl overflow-hidden cursor-pointer relative shadow-raised hover:shadow-raised-hover transition-shadow duration-300 ease-in-out"
        >

            <div className="absolute top-4 right-4 z-20 text-xs font-mono font-bold tracking-wider text-page">{date}</div>

            <div className="aspect-square overflow-hidden">
                <motion.img
                    src={imageUrl}
                    alt="Post"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5, ease: "easeInOut", }}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4 flex items-center justify-between font-mono text-sm text-muted">
                <span>{likes} likes</span>
                <span>{comments} comments</span>
            </div>
        </motion.div>
    )
}

export default PostCard
