import Button from "../common/Button"
import cn from "../../utils/cn"
import { TAP } from "../../utils/animations"

// Icon only (round) below medium, labelled pill from medium up
// disabled swallows the click instead of using the native attribute, so it never reaches the card's own onClick
const TactileButton = ({ onClick, variant, icon, label, disabled = false }) => {
    const handleClick = (e) => {
        if (disabled) { e.stopPropagation(); return }
        onClick?.(e)
    }

    return (
        <Button
            size="sm"
            variant={variant === "primary" ? "accent" : "raised"}
            icon={icon}
            aria-label={label}
            aria-disabled={disabled}
            whileTap={disabled ? undefined : TAP}
            onClick={handleClick}
            className={cn("rounded-full font-bold shadow-md max-medium:w-9 max-medium:px-0 max-medium:pointer-coarse:w-11", disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer")}
        >
            {label && <span className="hidden medium:inline">{label}</span>}
        </Button>
    )
}

export default TactileButton
