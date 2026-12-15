import { Share2 } from "lucide-react";
import IconButton from "../common/IconButton";

// Round icon button beside Edit and Delete; onShare copies the journal's link
const ShareButton = ({ onShare }) => {
    return <IconButton icon={Share2} label="Share Journal" variant="plain" size="lg" onClick={onShare} />;
}

export default ShareButton;
