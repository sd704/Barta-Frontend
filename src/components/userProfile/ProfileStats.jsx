import StatsCard from './StatsCard'

// Placeholder numbers until the API returns real counts
const ProfileStats = () => {
    return (
        <div className="grid grid-cols-3 gap-4">
            <StatsCard label="Posts" value="156" />
            <StatsCard label="Followers" value="12400" />
            <StatsCard label="Following" value="324" />
        </div>
    )
}

export default ProfileStats
