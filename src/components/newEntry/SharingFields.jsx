import FieldLabel from "../journalForm/FieldLabel";
import CommentsField from "../journalForm/CommentsField";
import TabBar from "../common/TabBar";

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
            <div>
                <FieldLabel>Visibility</FieldLabel>
                <TabBar options={VISIBILITY} value={visibility} onChange={onVisibility} label="Visibility" className="inline-flex flex-wrap" />
            </div>
            <CommentsField value={comments} onChange={onComments} />
        </div>
    );
}

export default SharingFields;
