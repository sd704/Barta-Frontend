import { motion } from "motion/react";
import { fadeUp } from "../../utils/animations";

// Title + optional subtitle on the left, optional action (button / link) on the right
const PageHeader = ({ title, subtitle, action, className = "mb-10 sm:mb-12" }) => {
    return (
        <motion.header className={className} {...fadeUp()}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:flex sm:flex-wrap sm:justify-between sm:items-end">
                <div className="min-w-0">
                    <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-balance">{title}</h1>
                    {subtitle && <p className="mt-2 max-w-xl text-sm sm:text-base text-[#71717a]">{subtitle}</p>}
                </div>
                {action}
            </div>
        </motion.header>
    );
}

export default PageHeader;
