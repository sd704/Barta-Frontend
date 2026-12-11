import { UserX, ArrowLeft } from "lucide-react"
import { useNavigate } from 'react-router-dom'
import SubmitButton from "../common/SubmitButton"
import StatusScreen from "../common/StatusScreen"

const UserNotFound = () => {
    const navigate = useNavigate()

    const handleBack = () => {
        if (window.history.length > 1) {
            navigate(-1)
        } else {
            navigate("/people", { replace: true })
        }
    }

    return (
        <StatusScreen icon={<UserX className="h-8 w-8 text-zinc-700" strokeWidth={1.5} />} title="User Not Found!"
            message="The profile you're looking for doesn't exist or may have been removed.">
            <SubmitButton onClick={handleBack}><ArrowLeft size={16} />GO BACK</SubmitButton>
        </StatusScreen>
    )
}

export default UserNotFound
