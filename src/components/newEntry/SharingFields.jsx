import CommentsField from "../journalForm/CommentsField";
import VisibilityField from "../journalForm/VisibilityField";

const VISIBILITY = [
    { value: "public", label: "Public" },
    { value: "friends", label: "Friends only" },
    { value: "private", label: "Private" },
    { value: "subscribed", label: "Subscribers" },
    { value: "selected", label: "Approved only" },
];

// Who can read the entry, and whether it takes comments
const SharingFields = ({ visibility, onVisibility, comments, onComments }) => {
    return (
        <div className="flex flex-wrap gap-6">
            <VisibilityField options={VISIBILITY} value={visibility} onChange={onVisibility} />
            <CommentsField value={comments} onChange={onComments} />
        </div>
    );
}

export default SharingFields;
