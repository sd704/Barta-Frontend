import PostCard from './PostCard'

const PostGrid = ({ posts }) => {
    return (
        <div className="@container">
            <div className="grid grid-cols-1 gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {posts.map((post) => (
                    <PostCard key={post.id} imageUrl={post.imageUrl} likes={post.likes} comments={post.comments} date="10 Nov, 2025" />
                ))}
            </div>
        </div>
    )
}

export default PostGrid
