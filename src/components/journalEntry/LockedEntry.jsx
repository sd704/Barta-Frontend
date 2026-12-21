import { Lock } from "lucide-react";
import Button from "../common/Button";

// paid: subscribers-only journal (title visible, subscribe link), otherwise approved-followers-only (title hidden).
// entry is unset when the teaser does not list it (beyond the first 3 titles of its chapter)
const LockedEntry = ({ journey, entry, paid }) => {
    return (
        <>
            <div className="mx-auto mb-6 grid size-14 place-items-center rounded-2xl bg-ink text-on-ink"><Lock className="size-6" aria-hidden="true" /></div>
            <div className="micro text-accent">{journey.title}</div>
            <h1 className="mt-2 text-2xl font-medium tracking-tight break-words text-ink">{paid ? entry?.title ?? "Subscribers only entry" : "This entry is hidden"}</h1>
            <p className="mt-3 text-sm text-muted">{paid ? "Subscribe once for $5 to read every entry, forever." : "Only followers approved by the author can read entries."}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button variant="raised" to={`/journal/${journey.id}`}>Back to journey</Button>
                {paid && <Button to={`/journal/${journey.id}/subscribe`} className="px-4">Subscribe · $5</Button>}
            </div>
        </>
    );
}

export default LockedEntry;
