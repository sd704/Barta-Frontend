import { LayoutGrid, List } from 'lucide-react'
import Segmented from '../common/Segmented'
import QuickActions from './QuickActions'

const VIEW_OPTIONS = [
    { value: 'grid', label: 'Grid', Icon: LayoutGrid },
    { value: 'list', label: 'List', Icon: List },
]

// Grid / List toggle on the left, quick actions on the right
const PostViewTabs = ({ view, onChange }) => {
    return (
        <div className="flex flex-wrap items-center gap-3 mb-8">
            <Segmented label="Post view" options={VIEW_OPTIONS} value={view} onChange={onChange} />
            <div className="flex-1" />
            <QuickActions />
        </div>
    )
}

export default PostViewTabs
