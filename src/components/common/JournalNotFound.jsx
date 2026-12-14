import { ArrowLeft } from "lucide-react";
import StatusScreen from "./StatusScreen";
import Button from "./Button";

const JournalNotFound = ({ what = "Journey" }) => {
    return (
        <StatusScreen title={`${what} not found`} message="ERROR_404">
            <Button to="/journal" icon={ArrowLeft} full>Back to Journal</Button>
        </StatusScreen>
    );
}

export default JournalNotFound;
