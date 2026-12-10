import { Heart, Images, Lock, Trash2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
    { to: '/', label: 'Photos', icon: Images },
    { to: '/favorites', label: 'Favorites', icon: Heart },
    { to: '/trash', label: 'Recently deleted', icon: Trash2 },
]

export default function Sidebar() {
    return (
        <aside className="flex max-w-64 flex-1 basis-56 flex-col gap-6 border-r border-white/10 px-4 py-6">
        <div className="px-3 text-xl font-bold">Snapshelf</div>

        <nav aria-label="Library" className="flex flex-col gap-1">
            {links.map(({ to, label, icon: Icon }) => (
            <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                `flex h-11 items-center gap-3 rounded-lg px-3 text-[15px] ${
                    isActive ? 'bg-white/15 font-semibold' : 'hover:bg-white/10'
                }`
                }
            >
                <Icon size={20} aria-hidden />
                {label}
            </NavLink>
            ))}
        </nav>

        <p className="mt-auto flex gap-2 px-3 text-[13px] leading-snug opacity-75">
            <Lock size={16} className="mt-px shrink-0" aria-hidden />
            Private. Only you can see your photos.
        </p>
        </aside>
    )
}