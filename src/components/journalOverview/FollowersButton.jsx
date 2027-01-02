import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Clock, UserCheck, Users } from "lucide-react";
import Modal from "../common/Modal";
import Segmented from "../common/Segmented";
import Button from "../common/Button";
import ListLoader from "../common/ListLoader";
import LoadMore from "../common/LoadMore";
import { useApproveAllFollowersMutation, useGetFollowersInfiniteQuery, useReviewFollowerMutation } from "../../redux/api/journalApi";
import getLastSeenTime from "../../utils/getLastSeenTime";
import { fmtDateTime } from "../../utils/journalMeta";
import { apiErrorMessage } from "../../utils/apiError";
import { DUR, EASE_OUT } from "../../utils/animations";

const TABS = [
    { value: "approved", label: "Approved", Icon: UserCheck },
    { value: "pending", label: "Pending", Icon: Clock },
];

// The dialog lives in the URL hash: /journal/jid#followers (approved) and /journal/jid#followers-pending
const HASH = { approved: "#followers", pending: "#followers-pending" };

const useHashNavigate = () => {
    const navigate = useNavigate();
    const { hash, state } = useLocation();
    const go = (nextHash) => navigate({ hash: nextHash }, { replace: true, state }); // keep state so the back link survives
    return { hash, go };
};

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

const Empty = ({ children }) => <p className="py-8 text-center text-sm text-muted">{children}</p>;

// The scrolling box of a follower list, it loads the next page near its end. list: the infinite query
const Rows = ({ list, children }) => (
    <div className="-mx-2 max-h-96 overflow-y-auto">
        <ul className="divide-y divide-divider">{children}</ul>
        <LoadMore hasMore={list.hasNextPage} loading={list.hasNextPage && list.isFetching} failed={list.isError} onLoad={list.fetchNextPage} />
    </div>
);

// Rendered once by the page, apart from the button: the button sits in the stats card, which small screens only show in a popup,
// and a link with #followers must open the list without it.
// isOwner: only the journal owner sees (and can approve or reject) pending requests
export const FollowersDialog = ({ journey, isOwner = false }) => {
    const { hash, go } = useHashNavigate();
    const [error, setError] = useState("");

    const open = hash === HASH.approved || hash === HASH.pending;
    const tab = isOwner && hash === HASH.pending ? "pending" : "approved";

    const jid = journey.id;
    const active = useGetFollowersInfiniteQuery({ jid, status: "active" }, { skip: !open });
    const pending = useGetFollowersInfiniteQuery({ jid, status: "pending" }, { skip: !open || !isOwner });
    const [reviewFollower, { isLoading: reviewingOne }] = useReviewFollowerMutation();
    const [approveAllFollowers, { isLoading: approvingAll }] = useApproveAllFollowersMutation();
    const reviewing = reviewingOne || approvingAll;

    // null: the reader has no full access and gets no profiles
    const approved = active.data && (active.data.pages[0].followers === null ? null : active.data.pages.flatMap((p) => p.followers ?? []));
    const requests = pending.data?.pages.flatMap((p) => p.followers ?? []) ?? [];
    const pendingCount = active.data?.pages[0].pendingCount ?? requests.length;
    const total = journey.followers;

    const review = async (uid, status) => {
        setError("");
        try {
            await reviewFollower({ jid, uid, status }).unwrap();
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to update this request."));
        }
    };

    const approveAll = async () => {
        setError("");
        try {
            await approveAllFollowers(jid).unwrap();
        } catch (err) {
            setError(apiErrorMessage(err, "Unable to approve these requests."));
        }
    };

    const list = tab === "approved" ? active : pending;

    return (
        <Modal open={open} onClose={() => go("")} title={`Followers · ${total.toLocaleString()}`} className="max-w-md">

            {/* Approved <-> Pending (owner only), same toggle as Following / Bookmarks in Library */}
            {isOwner && (
                <Segmented value={tab} onChange={(value) => go(HASH[value])} label="Followers" className="mb-6"
                    options={TABS.map((t) => ({ ...t, badge: t.value === "pending" ? pendingCount : total.toLocaleString() }))} />
            )}

            {error && <p role="alert" className="mb-3 text-sm text-danger">{error}</p>}

            {/* The list fades and slides a little when the tab changes; the old one leaves first */}
            <AnimatePresence mode="wait" initial={false}>
                <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: DUR.state, ease: EASE_OUT }}>
                    {list.isLoading ? (
                        <ListLoader className="min-h-40" />
                    ) : list.error && !list.currentData ? (
                        <Empty>{apiErrorMessage(list.error)}</Empty>
                    ) : tab === "approved" ? (
                        approved === null ? (
                            <Empty>Follower profiles are available after access is approved.</Empty>
                        ) : !approved?.length ? (
                            <Empty>No followers yet.</Empty>
                        ) : (
                            // Approved followers have no button beside the name
                            <Rows list={active}>
                                {approved.map((f, i) => <Person key={f.id} index={i} name={f.name} initials={f.initials} note={`Following since ${fmtDateTime(f.since).date}`} />)}
                            </Rows>
                        )
                    ) : requests.length === 0 ? (
                        <Empty>No pending requests.</Empty>
                    ) : (
                        <>
                            {pendingCount > 1 && (
                                <div className="mb-3 flex justify-end">
                                    <Button size="sm" variant="accent" disabled={reviewing} onClick={approveAll}>{approvingAll ? "Approving…" : "Approve all"}</Button>
                                </div>
                            )}
                            <Rows list={pending}>
                                {requests.map((f, i) => (
                                    <Person key={f.id} index={i} name={f.name} initials={f.initials} note={`Requested ${getLastSeenTime(f.since)}`} action={
                                        <span className="flex shrink-0 gap-1">
                                            <Button size="sm" variant="ghost" disabled={reviewing} onClick={() => review(f.id, "rejected")}>Reject</Button>
                                            <Button size="sm" disabled={reviewing} onClick={() => review(f.id, "active")} className="shadow-ink-edge">Approve</Button>
                                        </span>
                                    } />
                                ))}
                            </Rows>
                        </>
                    )}
                </motion.div>
            </AnimatePresence>
        </Modal>
    );
}

const FollowersButton = () => {
    const { go } = useHashNavigate();

    return (
        <button type="button" onClick={() => go(HASH.approved)}
            className="micro inline-flex items-center gap-1 transition-colors hover:text-accent pointer-coarse:min-h-11">
            <Users className="size-3" aria-hidden="true" /> Followers · View
        </button>
    );
}

export default FollowersButton;
