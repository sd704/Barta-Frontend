import IconButton from "../common/IconButton"
import Button from "../common/Button"

// Profile header action: round IconButton when it only has an icon (label = hover title), pill Button when it has text
const ProfileHeaderButton = ({ icon, label, variant = 'raised', onClickAction, disabled = false, children }) => {
    const motionProps = {
        initial: { opacity: 0, scale: 0.95, y: 8 },
        animate: { opacity: disabled ? 0.6 : 1, scale: 1, y: 0 },
        transition: { duration: 0.3, ease: 'easeInOut' },
    }

    if (icon) return <IconButton icon={icon} label={label} variant={variant} size="lg" disabled={disabled} onClick={onClickAction} {...motionProps} />

    return (
        <Button variant={variant} disabled={disabled} onClick={onClickAction} {...motionProps}>
            {children}
        </Button>
    )
}

export default ProfileHeaderButton
