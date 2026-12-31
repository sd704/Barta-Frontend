import { BadgeDollarSign, BellRing, Eye, LogOut, Moon, Receipt, Trash2 } from "lucide-react"
import PageShell from "../components/common/PageShell"
import PageHeader from "../components/common/PageHeader"
import BackLink from "../components/common/BackLink"
import Toggle from "../components/common/Toggle"
import SettingsGroup from "../components/settings/SettingsGroup"
import SettingsRow from "../components/settings/SettingsRow"
import useToast from "../hooks/useToast"
import { useGetLoggedInUserQuery, useSetNotificationToastsMutation } from "../redux/api/userApi"
import { apiErrorMessage } from "../utils/apiError"

// Preferences first, then money, then the account actions (log out, then the destructive one last).
// Rows marked `soon` are planned: they render, but can't be used yet.
const Settings = () => {
    const { data: loggedInUser } = useGetLoggedInUserQuery()
    const [setNotificationToasts, { isLoading: savingToasts }] = useSetNotificationToastsMutation()
    const { ToastComponent, triggerToast } = useToast()

    const changeToasts = async (on) => {
        if (savingToasts) return
        try {
            await setNotificationToasts(on).unwrap()
        } catch (err) {
            if (err?.status !== 400) triggerToast({ showPfp: false, text: apiErrorMessage(err, "Unable to save this setting.") }, 2500)
        }
    }

    return (
        <PageShell width="unit-1" footer={ToastComponent}>
            <BackLink to="/profile" label="Back to profile" />
            <PageHeader title="Settings" caption="Manage your account and how Barta works for you." />

            <div className="flex flex-col gap-10">
                <SettingsGroup title="Preferences">
                    <SettingsRow soon icon={Moon} title="Dark mode" description="Switch between the light and dark look."
                        control={<Toggle checked={false} disabled label="Dark mode" />} />
                    <SettingsRow icon={BellRing} title="Notification toasts" description="Show a pop-up when a new notification arrives."
                        control={<Toggle checked={loggedInUser?.notificationToasts !== false} onChange={changeToasts} label="Notification toasts" />} />
                    <SettingsRow soon icon={Eye} title="Online status" description="Let people see when you're online or were last seen in a chat."
                        control={<Toggle checked disabled label="Online status" />} />
                </SettingsGroup>

                <SettingsGroup title="Subscriptions and payments">
                    <SettingsRow soon icon={BadgeDollarSign} title="Subscriptions" description="The writers you're subscribed to." />
                    <SettingsRow soon icon={Receipt} title="Payments" description="Your transaction history." />
                </SettingsGroup>

                <SettingsGroup title="Account">
                    <SettingsRow to="/logout" icon={LogOut} title="Log out" description="End this session. You'll need to sign in again." />
                    <SettingsRow to="/delete" icon={Trash2} danger title="Delete account" description="Permanently remove your account and what you've made." />
                </SettingsGroup>
            </div>
        </PageShell>
    )
}

export default Settings
