import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useDispatch, useSelector } from "react-redux";
import { Clock, UserCheck, Users } from "lucide-react";
import Modal from "../common/Modal";
import Segmented from "../common/Segmented";
import Button from "../common/Button";
import { followerApproved } from "../../redux/journalSlice";
import { FOLLOWERS, PENDING } from "../../mockData/followers";
import { DUR, EASE_OUT } from "../../utils/animations";

const TABS = [
    { value: "approved", label: "Approved", Icon: UserCheck },
    { value: "pending", label: "Pending", Icon: Clock },
];

// The dialog lives in the URL hash: /journal/jid#followers (approved) and /journal/jid#followers-pending
const HASH = { approved: "#followers", pending: "#followers-pending" };

// Rows stagger in lightly when a list appears
const Person = ({ name, initials, note, action, index }) => (
    <motion.li initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.state, ease: EASE_OUT, delay: Math.min(index * 0.03, 0.15) }}
        className="flex items-center gap-3 px-2 py-3">
        <span className="micro grid size-9 place-items-center rounded-full bg-card text-ink">{initials}</span>
        <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{name}</p>
            <p className="micro">{note}</p>
        </div>
        {action}
    </motion.li>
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
                className="micro inline-flex items-center gap-1 transition-colors hover:text-accent pointer-coarse:min-h-11">
                <Users className="size-3" aria-hidden="true" /> Followers · View
            </button>

            <Modal open={open} onClose={() => go("")} title={`Followers · ${total.toLocaleString()}`} className="max-w-md">

                {/* Approved <-> Pending (owner only), same toggle as Following / Bookmarks in Library */}
                {isOwner && (
                    <Segmented value={tab} onChange={(value) => go(HASH[value])} label="Followers" className="mb-6"
                        options={TABS.map((t) => ({ ...t, badge: t.value === "pending" ? pending.length : total.toLocaleString() }))} />
                )}

                {/* The list fades and slides a little when the tab changes; the old one leaves first */}
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: DUR.state, ease: EASE_OUT }}>
                        {tab === "approved" ? (
                            <>
                                {approved.length === 0 ? (
                                    <p className="py-8 text-center text-sm text-muted">No followers yet.</p>
                                ) : (
                                    // Approved followers have no button beside the name
                                    <ul className="-mx-2 max-h-96 divide-y divide-divider overflow-y-auto">
                                        {approved.map(([name, initials, note], i) => <Person key={name} index={i} name={name} initials={initials} note={note} />)}
                                    </ul>
                                )}
                                {more > 0 && <p className="micro mt-3">+ {more.toLocaleString()} more</p>}
                            </>
                        ) : pending.length === 0 ? (
                            <p className="py-8 text-center text-sm text-muted">No pending requests.</p>
                        ) : (
                            <ul className="-mx-2 max-h-96 divide-y divide-divider overflow-y-auto">
                                {pending.map(([name, initials, note], i) => (
                                    <Person key={name} index={i} name={name} initials={initials} note={note} action={
                                        <Button size="sm" onClick={() => dispatch(followerApproved({ slug: journey.slug, name }))}
                                            className="shadow-ink-edge">Approve</Button>
                                    } />
                                ))}
                            </ul>
                        )}
                    </motion.div>
                </AnimatePresence>            </Modal>
        </>
    );
}

export default FollowersButton;
