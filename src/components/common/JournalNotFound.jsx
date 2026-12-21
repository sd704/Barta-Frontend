import { ArrowLeft } from "lucide-react";
import StatusScreen from "./StatusScreen";
import Button from "./Button";
import { apiErrorMessage, isNotFound } from "../../utils/apiError";

// error: the failed API call, when it was not a 404 the screen says the load failed instead
const JournalNotFound = ({ what = "Journey", error }) => {
    const failed = error && !isNotFound(error);
    return (
        <StatusScreen title={failed ? `Couldn't load this ${what.toLowerCase()}` : `${what} not found`} message={failed ? apiErrorMessage(error) : "ERROR_404"}>
            <Button to="/journal" icon={ArrowLeft} full>Back to Journal</Button>
        </StatusScreen>
    );
}

export default JournalNotFound;
