import { photoSrc } from '../../api/photos.ts'
import type { Photo } from '../../types/photo.ts'

type Props = { photo: Photo; onOpen: () => void }

export default function PhotoTile({ photo, onOpen }: Props) {
    return (
        <button
        type="button"
        onClick={onOpen}
        className="aspect-square overflow-hidden rounded-md bg-white/10 focus-visible:outline-2 focus-visible:outline-accent"
        >
        <img src={photoSrc(photo)} alt={photo.originalName} loading="lazy" className="size-full object-cover" />
        </button>
    )
}