// import { CheckCheck, Settings2 } from "lucide-react";
import PageHeader from "../common/PageHeader";
// import Button from "../common/Button";
// import IconButton from "../common/IconButton";

// unread / onMarkAll are passed by the page for the commented-out action below
const NotificationHeader = () => {
    return (
        <PageHeader
            title="Notifications"
            caption="A quiet record of who responded to your journeys, journals, and writing. Read in your own time — nothing here is urgent."
        // action={
        //     <div className="flex items-center gap-2">
        //         {unread > 0 && (
        //             <span className="micro inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-ink shadow-soft">
        //                 <span className="relative inline-flex size-1.5">
        //                     <span className="animate-notif-pulse absolute inset-0 rounded-full bg-accent" />
        //                     <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
        //                 </span>
        //                 {unread} unread
        //             </span>
        //         )}
        //         <Button variant="ghost" size="sm" icon={CheckCheck} onClick={onMarkAll}>Mark all read</Button>
        //         <IconButton variant="ghost" size="sm" icon={Settings2} label="Notification Settings" />
        //     </div>
        // }
        />
    );
}

export default NotificationHeader
