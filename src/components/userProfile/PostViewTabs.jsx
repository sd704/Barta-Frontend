import { Grid, List } from 'lucide-react'
import ListGridButton from './ListGridButton'
import QuickActions from './QuickActions'

// Grid / List toggle on the left, quick actions on the right
const PostViewTabs = ({ view, onChange }) => {
    return (
        <div className="flex items-center gap-4 mb-8">
            <ListGridButton icon={Grid} label="Grid" isActive={view === 'grid'} onClick={() => onChange('grid')} />
            <ListGridButton icon={List} label="List" isActive={view === 'list'} onClick={() => onChange('list')} />
            <div className="flex-1" />
            <QuickActions />
        </div>
    )
}

export default PostViewTabs
