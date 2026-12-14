// No messages yet; prompt is the "Connect with ..." line, empty when already connected
const EmptyChat = ({ prompt }) => {
    return (
        <div className="size-full flex flex-col items-center justify-center">
            {prompt && <h1 className="mb-2 text-center text-base font-mono tracking-widest text-ink">{prompt}</h1>}
        </div>
    )
}

export default EmptyChat
