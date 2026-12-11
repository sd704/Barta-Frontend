import { LogOut } from "lucide-react"
import SubmitButton from "../components/common/SubmitButton"
import StatusScreen from "../components/common/StatusScreen"
import PowerIcon from "../components/logout/PowerIcon"
import SessionStatus from "../components/logout/SessionStatus"
import { useLogoutMutation } from "../redux/api/userApi"

const Logout = () => {
    const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()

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
            {!isLoggingOut && <SubmitButton onClick={handleLogout} ><LogOut size={16} />LOG OUT</SubmitButton>}
        </StatusScreen>
    )
}

export default Logout
