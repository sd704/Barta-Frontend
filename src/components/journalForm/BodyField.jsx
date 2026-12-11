import FieldLabel from "./FieldLabel";
import MarkdownEditor from "./MarkdownEditor";

const BodyField = ({ value, onChange }) => {
    return (
        <div>
            <FieldLabel>Body</FieldLabel>
            <MarkdownEditor value={value} onChange={onChange} />
        </div>
    );
}

export default BodyField;
