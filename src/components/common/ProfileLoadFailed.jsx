import { CloudAlert, RotateCw } from "lucide-react"
import Button from "./Button"
import StatusPanel from "./StatusPanel"

// The person's request failed for another reason than "not found" (API error, no connection). Used on the profile pages and in chat
const ProfileLoadFailed = ({ onRetry, retrying }) => {
    return (
        <StatusPanel icon={<CloudAlert className="size-8 text-ink-2" strokeWidth={1.5} aria-hidden="true" />} title="Couldn't load this profile"
            message="Something went wrong. Try again in a moment.">
            <Button icon={RotateCw} full disabled={retrying} onClick={onRetry}>{retrying ? "Retrying…" : "Retry"}</Button>
        </StatusPanel>
    )
}

export default ProfileLoadFailed
