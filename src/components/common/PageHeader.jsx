import { motion } from "motion/react";
import cn from "../../utils/cn";
import { fadeUp } from "../../utils/animations";

// Page title (old /journal style) with the caption below it; optional action (button / link) on the right
const PageHeader = ({ title, caption, action, className }) => {
    return (
        <motion.header className={cn("mb-8 flex flex-wrap medium:mb-12 items-end justify-between gap-6", className)} {...fadeUp()}>
            <div className="min-w-0">
                <h1 className="page-title">{title}</h1>
                {caption && <p className="page-caption">{caption}</p>}
            </div>
            {action}
        </motion.header>
    );
}

export default PageHeader;
