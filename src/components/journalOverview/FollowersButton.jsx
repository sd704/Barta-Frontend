import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Clock, UserCheck, Users } from "lucide-react";
import Modal from "../common/Modal";
import TabBar from "../common/TabBar";
import { followerApproved } from "../../redux/journalSlice";
import { FOLLOWERS, PENDING } from "../../mockData/followers";

const TABS = [
    { value: "approved", label: "Approved", Icon: UserCheck },
    { value: "pending", label: "Pending", Icon: Clock },
];

// The dialog lives in the URL hash: /journal/jid#followers (approved) and /journal/jid#followers-pending
const HASH = { approved: "#followers", pending: "#followers-pending" };

const Person = ({ name, initials, note, action }) => (
    <li className="flex items-center gap-3 px-2 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-zinc-100 border border-black/8 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">{initials}</span>
        <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{name}</p>
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{note}</p>
        </div>
        {action}
    </li>
);

// isOwner: only the journal owner sees (and can approve) pending requests
const FollowersButton = ({ journey, isOwner = false }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { hash, state } = useLocation();
    const approvedNames = useSelector((s) => s.journal.approvedFollowers[journey.slug]);

    const open = hash === HASH.approved || hash === HASH.pending;
    const tab = isOwner && hash === HASH.pending ? "pending" : "approved";
    const go = (nextHash) => navigate({ hash: nextHash }, { replace: true, state }); // keep state so the back link survives

    // Approving moves a person from Pending to the top of Approved
    const justApproved = (approvedNames ?? []).map((name) => PENDING.find(([n]) => n === name)).filter(Boolean)
        .map(([name, initials]) => [name, initials, "Approved just now"]);
    const pending = PENDING.filter(([name]) => !(approvedNames ?? []).includes(name));
    const existing = FOLLOWERS.slice(0, journey.followers);
    const approved = [...justApproved, ...existing];
    const total = journey.followers + justApproved.length;
    const more = journey.followers - existing.length;

    return (
        <>
            <button type="button" onClick={() => go(HASH.approved)}
                className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a] hover:text-orange-600 transition-colors">
                <Users className="size-3" /> Followers · View
            </button>

            <Modal open={open} onClose={() => go("")} title={`Followers · ${total.toLocaleString()}`} className="max-w-md">

                {/* Approved <-> Pending (owner only), same bar as Following / Bookmarks in Library */}
                {isOwner && (
                    <TabBar value={tab} onChange={(value) => go(HASH[value])} label="Followers" className="mb-4 inline-flex"
                        options={TABS.map((t) => ({ ...t, badge: t.value === "pending" ? pending.length : total.toLocaleString() }))} />
                )}

                {tab === "approved" ? (
                    <>
                        {approved.length === 0 ? (
                            <p className="py-8 text-center text-sm text-[#71717a]">No followers yet.</p>
                        ) : (
                            // Approved followers have no button beside the name
                            <ul className="-mx-2 max-h-96 divide-y divide-black/8 overflow-y-auto">
                                {approved.map(([name, initials, note]) => <Person key={name} name={name} initials={initials} note={note} />)}
                            </ul>
                        )}
                        {more > 0 && <p className="mt-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">+ {more.toLocaleString()} more</p>}
                    </>
                ) : pending.length === 0 ? (
                    <p className="py-8 text-center text-sm text-[#71717a]">No pending requests.</p>
                ) : (
                    <ul className="-mx-2 max-h-96 divide-y divide-black/8 overflow-y-auto">
                        {pending.map(([name, initials, note]) => (
                            <Person key={name} name={name} initials={initials} note={note} action={
                                <button type="button" onClick={() => dispatch(followerApproved({ slug: journey.slug, name }))}
                                    className="rounded-sm bg-[#18181b] px-3 py-1.5 text-xs font-medium text-[#f4f3f0] border border-[#18181b] hover:bg-[#18181b]/90 transition-colors">
                                    Approve
                                </button>
                            } />
                        ))}
                    </ul>
                )}
            </Modal>
        </>
    );
}

export default FollowersButton;
