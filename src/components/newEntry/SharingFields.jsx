import CommentsField from "../journalForm/CommentsField";
import VisibilityField from "../journalForm/VisibilityField";

const VISIBILITY = [
    { value: "public", label: "Public" },
    { value: "friends", label: "Friends only" },
    { value: "private", label: "Private" },
    { value: "subscribed", label: "Subscribers" },
    { value: "selected", label: "Approved only" },
];

// Entry visibilities the API accepts inside a journal of each visibility
const ALLOWED_BY_JOURNAL = {
    private: ["private"],
    friends: ["friends", "private"],
    subscribed: ["subscribed", "private"],
    selected: ["selected", "private"],
    public: ["public", "private", "friends"],
};

// Who can read the entry, and whether it takes comments. Private entries never take comments
const SharingFields = ({ journalVisibility, visibility, onVisibility, comments, onComments }) => {
    const allowed = ALLOWED_BY_JOURNAL[journalVisibility];
    const options = allowed ? VISIBILITY.filter((o) => allowed.includes(o.value)) : VISIBILITY;
    return (
        <div className="flex flex-wrap gap-6">
            <VisibilityField options={options} value={visibility} onChange={onVisibility} />
            <CommentsField value={comments && visibility !== "private"} onChange={onComments} />
        </div>
    );
}

export default SharingFields;
