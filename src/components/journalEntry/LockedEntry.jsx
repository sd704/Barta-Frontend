import { Link } from "react-router-dom";
import { Lock } from "lucide-react";

// paid: subscribers-only journal (title visible, subscribe link), otherwise approved-followers-only (title hidden)
const LockedEntry = ({ journey, entry, paid }) => {
    return (
        <>
            <div className="mx-auto mb-5 grid size-14 place-items-center rounded-sm bg-[#18181b] text-[#f4f3f0]"><Lock className="size-6" /></div>
            <div className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-orange-600">{journey.title}</div>
            <h1 className="mt-2 text-2xl font-medium tracking-tight">{paid ? entry.title : "This entry is hidden"}</h1>
            <p className="mt-3 text-sm text-[#71717a]">{paid ? "Subscribe once for $5 to read every entry, forever." : "Only followers approved by the author can read entries."}</p>
            <div className="mt-8 flex justify-center gap-3">
                <Link to={`/journal/${journey.slug}`} className="rounded-sm bg-zinc-100 px-4 py-2 text-sm font-medium border border-zinc-300 hover:border-zinc-500 transition-colors">Back to journey</Link>
                {paid && <Link to={`/journal/${journey.slug}/subscribe`} className="rounded-sm bg-[#18181b] px-4 py-2 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">Subscribe · $5</Link>}
            </div>
        </>
    );
}

export default LockedEntry;
