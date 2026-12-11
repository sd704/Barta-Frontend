import { motion } from "motion/react";
import { fadeUp } from "../../utils/animations";
import { cardCls } from "../../utils/journalMeta";

// Full-page journal form (new journal, new entry)
const FormCard = ({ onSubmit, children }) => {
    return (
        <motion.form {...fadeUp()} onSubmit={onSubmit} className={`${cardCls} space-y-6 p-6 sm:p-8`}>
            {children}
        </motion.form>
    );
}

export default FormCard;
