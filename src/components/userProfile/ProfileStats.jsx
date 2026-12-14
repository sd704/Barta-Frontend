import StatsCard from './StatsCard'

// Placeholder numbers until the API returns real counts. Equal thirds when they fit, otherwise they wrap
const ProfileStats = () => {
    return (
        <div className="flex flex-wrap gap-4 *:flex-1">
            <StatsCard label="Posts" value="156" />
            <StatsCard label="Followers" value="12400" />
            <StatsCard label="Following" value="324" />
        </div>
    )
}

export default ProfileStats
