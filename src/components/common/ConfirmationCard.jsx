import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { fadeUp } from "../../utils/animations";
import { cardCls } from "../../utils/journalMeta";

// Check mark, title, message lines and one link onward (journal created, entry logged, deleted)
const ConfirmationCard = ({ title, children, linkTo, linkLabel, replace = false }) => {
    return (
        <motion.div className={`${cardCls} p-8 text-center`} {...fadeUp()}>
            <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-[#18181b] text-[#f4f3f0]"><Check className="size-5" /></div>
            <h2 className="text-xl font-medium">{title}</h2>
            {children}
            <Link to={linkTo} replace={replace} className="mt-6 inline-block rounded-sm bg-[#18181b] px-4 py-2 text-sm text-[#f4f3f0] hover:bg-[#18181b]/90 transition-colors">{linkLabel}</Link>
        </motion.div>
    );
}

export default ConfirmationCard;
