import { ChevronLeft, ChevronRight, Heart, RotateCcw, Trash2, X } from 'lucide-react'
import { useEffect } from 'react'
import { photoSrc } from '../../api/photos.ts'
import type { Photo, PhotoView } from '../../types/photo.ts'

type Props = {
    photo: Photo
    view: PhotoView
    onClose: () => void
    onPrev?: () => void
    onNext?: () => void
    onFavorite: () => void
    onTrash: () => void
    onRestore: () => void
    onDeleteForever: () => void
}

const iconButton = 'flex size-11 items-center justify-center rounded-full hover:bg-white/15'

export default function PhotoViewer({
    photo, view, onClose, onPrev, onNext, onFavorite, onTrash, onRestore, onDeleteForever,
}: Props) {
  // Keyboard: Esc closes, arrow keys move between photos
    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape') onClose()
        if (event.key === 'ArrowLeft') onPrev?.()
        if (event.key === 'ArrowRight') onNext?.()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [onClose, onPrev, onNext])

    const takenOn = new Date(photo.takenAt).toLocaleDateString('en-US', { dateStyle: 'long' })

    return (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex flex-col bg-black/95">
        <div className="flex items-center justify-between p-3">
            <button type="button" onClick={onClose} aria-label="Close" className={iconButton}>
            <X size={22} />
            </button>
            <div className="flex gap-1">
            {view === 'trash' ? (
                <>
                <button type="button" onClick={onRestore} aria-label="Restore" className={iconButton}>
                    <RotateCcw size={22} />
                </button>
                <button
                    type="button"
                    aria-label="Delete forever"
                    className={iconButton}
                    onClick={() => {
                    if (window.confirm('Delete this photo forever? This cannot be undone.')) onDeleteForever()
                    }}
                >
                    <Trash2 size={22} />
                </button>
                </>
            ) : (
                <>
                <button
                    type="button"
                    onClick={onFavorite}
                    aria-label={photo.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    className={iconButton}
                >
                    <Heart size={22} fill={photo.isFavorite ? 'currentColor' : 'none'} />
                </button>
                <button type="button" onClick={onTrash} aria-label="Move to Recently deleted" className={iconButton}>
                    <Trash2 size={22} />
                </button>
                </>
            )}
            </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center px-14">
            <img src={photoSrc(photo)} alt={photo.originalName} className="max-h-full max-w-full object-contain" />
            {onPrev && (
            <button type="button" onClick={onPrev} aria-label="Previous photo" className={`${iconButton} absolute left-2`}>
                <ChevronLeft size={26} />
            </button>
            )}
            {onNext && (
            <button type="button" onClick={onNext} aria-label="Next photo" className={`${iconButton} absolute right-2`}>
                <ChevronRight size={26} />
            </button>
            )}
        </div>

        <p className="p-4 text-center text-sm opacity-75">
            {photo.originalName} · {takenOn}
        </p>
        </div>
    )
}