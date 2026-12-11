const ChatUserNotFound = () => {
    return (
        <div className="size-full flex flex-col items-center justify-center ">
            <h1 className="mb-2 text-xl uppercase font-mono tracking-widest text-zinc-900">User Not Found!</h1>
            <p className="text-xs leading-relaxed tracking-wide font-mono text-zinc-500 text-center px-40">
                The profile you're looking for doesn't exist or may have been removed.
            </p>
        </div>
    )
}

export default ChatUserNotFound
