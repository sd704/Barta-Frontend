import NotifRowCardFirstLine from "./NotifRowCardFirstLine"
import { ArrowUpRight } from "lucide-react"
import Avatar from "./Avatar"
import UserAndAction from "./UserAndAction"
import JourneyChip from "./JourneyChip"

const NotifRowJourneyFollowed = ({ n }) => {
    return (
        <div>
            <NotifRowCardFirstLine icon={<ArrowUpRight className="h-3 w-3" />} label="New follower" timestamp={n.timestamp} />
            <div className="mt-4 flex items-start gap-4">
                <Avatar p={n.from} />
                <div className="min-w-0 flex-1">
                    <UserAndAction
                        p={n.from}
                        action={
                            <>
                                started following{" "}
                                <span className="font-serif italic text-[#201914]">“{n.journeyTitle}”</span>.
                            </>
                        }
                    />

                    <JourneyChip cover={n.cover} title={n.journeyTitle} />
                </div>
            </div>
        </div>
    )
}

export default NotifRowJourneyFollowed