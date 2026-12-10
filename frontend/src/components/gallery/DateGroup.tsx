import type { PhotoGroup } from '../../utils/groupByDate.ts'
import type { Photo } from '../../types/photo.ts'
import PhotoTile from './PhotoTile.tsx'

type Props = { group: PhotoGroup; onOpen: (photo: Photo) => void }

export default function DateGroup({ group, onOpen }: Props) {
    return (
        <section className="mt-7">
        <h2 className="mb-3 text-base font-semibold">{group.label}</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-1.5">
            {group.photos.map((photo) => (
            <PhotoTile key={photo.id} photo={photo} onOpen={() => onOpen(photo)} />
            ))}
        </div>
        </section>
    )
}