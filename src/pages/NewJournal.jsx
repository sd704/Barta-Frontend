import { useState } from "react";
import { CATEGORIES } from "../utils/journalMeta";
import PageShell from "../components/common/PageShell";
import PageHeader from "../components/common/PageHeader";
import BackLink from "../components/common/BackLink";
import ConfirmationCard from "../components/common/ConfirmationCard";
import FormCard from "../components/journalForm/FormCard";
import CoverField from "../components/journalForm/CoverField";
import TextField from "../components/journalForm/TextField";
import TextAreaField from "../components/journalForm/TextAreaField";
import CategoryField from "../components/journalForm/CategoryField";
import VisibilityField from "../components/journalForm/VisibilityField";
import CommentsField from "../components/journalForm/CommentsField";
import PageFormActions from "../components/journalForm/PageFormActions";
import ChapterSetup from "../components/newJournal/ChapterSetup";

// Design demo: the form validates and confirms, nothing is saved yet
const NewJournal = () => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [custom, setCustom] = useState("");
    const [visibility, setVisibility] = useState("public");
    const [tags, setTags] = useState("");
    const [cover, setCover] = useState(null);
    const [comments, setComments] = useState(true);
    const [useChapters, setUseChapters] = useState(false);
    const [chapters, setChapters] = useState([""]);
    const [done, setDone] = useState(false);

    const onSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) setDone(true);
    };

    if (done) {
        return (
            <ConfirmationCard title={`“${title}” is ready`} linkTo="/journal" linkLabel="Back to Journal">
                <p>This is a design demo, so it isn't saved yet.</p>
            </ConfirmationCard>
        );
    }

    return (
        <PageShell width="unit-1">
            <BackLink to="/journal" label="Journal" />
            <PageHeader title="Begin a journey" />

            <FormCard onSubmit={onSubmit} actions={<PageFormActions cancelTo="/journal" label="Create Journey" />}>
                <CoverField value={cover} onChange={setCover} />
                <TextField label="Title" required value={title} onChange={setTitle} placeholder="Building a music platform" />
                <TextAreaField label="Description" value={desc} onChange={setDesc} placeholder="What are you working toward?" />
                <CategoryField category={category} onCategory={setCategory} custom={custom} onCustom={setCustom} autoFocusCustom />
                <VisibilityField value={visibility} onChange={setVisibility} />
                <TextField label="Tags (comma separated)" value={tags} onChange={setTags} placeholder="audio, design" />
                <CommentsField value={comments} onChange={setComments} />
                <ChapterSetup enabled={useChapters} onEnabled={setUseChapters} chapters={chapters} onChapters={setChapters} />
            </FormCard>
        </PageShell>
    );
}

export default NewJournal;
