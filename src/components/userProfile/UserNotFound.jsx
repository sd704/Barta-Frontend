import { UserX, ArrowLeft } from "lucide-react"
import { useNavigate } from 'react-router-dom'
import Button from "../common/Button"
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
        <StatusScreen icon={<UserX className="size-8 text-ink-2" strokeWidth={1.5} aria-hidden="true" />} title="User Not Found!"
            message="The profile you're looking for doesn't exist or may have been removed.">
            <Button icon={ArrowLeft} full onClick={handleBack}>Go Back</Button>
        </StatusScreen>
    )
}

export default UserNotFound
