// Inset follows RaisedPanel's padding (p-6 on phones, p-8 from medium) so the dots never touch the content
const POSITIONS = [
    "top-3 left-3 medium:top-4 medium:left-4", "top-3 right-3 medium:top-4 medium:right-4",
    "bottom-3 left-3 medium:bottom-4 medium:left-4", "bottom-3 right-3 medium:bottom-4 medium:right-4",
]

// The four screw-head dots in the corners of a RaisedPanel; the parent needs `relative`
const CornerDots = () => {
    return POSITIONS.map(p => (
        <span key={p} aria-hidden="true" className={`pointer-events-none absolute ${p} size-3 rounded-full bg-page shadow-dot`} />
    ))
}

export default CornerDots
