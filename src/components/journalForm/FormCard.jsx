import { fadeUp } from "../../utils/animations";
import RaisedPanel from "../common/RaisedPanel";

// Full-page journal form (new journal, new entry): fields stacked, actions below them
const FormCard = ({ onSubmit, actions, children }) => {
    return (
        <RaisedPanel {...fadeUp()}>
            <form onSubmit={onSubmit}>
                <div className="flex flex-col gap-6">{children}</div>
                {actions}
            </form>
        </RaisedPanel>
    );
}

export default FormCard;
