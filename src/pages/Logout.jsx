import { ArrowLeft, LogOut } from "lucide-react"
import Button from "../components/common/Button"
import StatusScreen from "../components/common/StatusScreen"
import PowerIcon from "../components/logout/PowerIcon"
import SessionStatus from "../components/logout/SessionStatus"
import useGoBack from "../hooks/useGoBack"
import { useLogoutMutation } from "../redux/api/userApi"

const Logout = () => {
    const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()

    const goBack = useGoBack("/settings")

    const handleLogout = async () => {
        try {
            await logout().unwrap()
        } catch (e) {
            console.error(e) // Logout Unsuccessful!
        }
    }

    return (
        <StatusScreen icon={<PowerIcon active={isLoggingOut} />} title="End Session?"
            message={<>Are you sure you want to log out?<br />You'll need to sign in again to continue.</>}>
            <SessionStatus disconnecting={isLoggingOut} />
            {!isLoggingOut && <>
                <Button icon={LogOut} full onClick={handleLogout}>Log Out</Button>
                <Button variant="ghost" icon={ArrowLeft} full onClick={goBack}>Back</Button>
            </>}
        </StatusScreen>
    )
}

export default Logout
