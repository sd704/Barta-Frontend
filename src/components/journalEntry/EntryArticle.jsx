// Main column of the entry page; the body's reading width comes from ReadingSurface.
// @container: the cover fills this column, and images in the text take their size limits from it
const EntryArticle = ({ children }) => {
    return <article className="@container min-w-0 w-full">{children}</article>;
}

export default EntryArticle;
