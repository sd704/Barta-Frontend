import { useNavigate } from 'react-router-dom'
import { motion } from "motion/react"
import TactileButton from "./TactileButton"
import { CONNECTION_ACTIONS } from "../../utils/connectionConfig"
import { User } from "lucide-react"
import cn from "../../utils/cn"

// actions: the buttons, keys of CONNECTION_ACTIONS
const UserCard = ({ userObj, actions, connectionActions }) => {
    const navigate = useNavigate()

    const id = userObj._id
    const fullName = userObj.fullName
    const handle = '@' + userObj.email?.split("@")[0]
    const pfp = userObj.pfp
    const about = userObj.about
    const variants = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }
    const { sendRequest, isLoading } = connectionActions

    return (
        <motion.div
            variants={variants}
            whileTap={{ scale: 0.98 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="group flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl bg-page p-5 shadow-raised-sm"
            onClick={() => { navigate('/people/' + id) }}
        >
            <div className={cn("flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-inset", !pfp && "text-accent")}>
                {pfp && <img src={pfp} alt={fullName} className="size-full object-cover" />}
                {!pfp && <User aria-hidden="true" />}
            </div>

            {/* Below about 8rem for the name, the actions wrap under it */}
            <div className="min-w-0 flex-1 basis-32">
                <h3 className="truncate font-mono text-sm font-bold text-ink group-hover:text-accent">{fullName}</h3>
                <p className="truncate font-mono text-xs text-muted">{handle}</p>
                {about && <p className="mt-1 line-clamp-1 font-mono text-xs text-muted">{about}</p>}
            </div>

            <div className="ml-auto flex shrink-0 gap-2">
                <>
                    {actions.map(a => {
                        const action = CONNECTION_ACTIONS[a]
                        return <TactileButton
                            key={a}
                            label={action.label}
                            icon={action.icon}
                            variant={action.variant}
                            disabled={isLoading(id)}
                            onClick={(e) => sendRequest(e, userObj, action)}
                        />
                    })}
                </>
            </div>
        </motion.div>
    )
}

export default UserCard