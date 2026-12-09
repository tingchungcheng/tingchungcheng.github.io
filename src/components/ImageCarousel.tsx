import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { GalleryImage } from '../data/projectGallery'

type ImageCarouselProps = {
  images: GalleryImage[]
  label: string
}

const SWIPE_THRESHOLD_PX = 40

export function ImageCarousel({ images, label }: ImageCarouselProps) {
  const [index, setIndex] = useState(0)
  const dragStartX = useRef<number | null>(null)
  const count = images.length

  if (!count) return null

  const go = (next: number) => setIndex((next + count) % count)
  const multiple = count > 1

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!multiple) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(index - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(index + 1)
    }
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!multiple || (event.target as HTMLElement).closest('button')) return
    dragStartX.current = event.clientX
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return
    const delta = event.clientX - dragStartX.current
    dragStartX.current = null
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return
    go(delta < 0 ? index + 1 : index - 1)
  }

  return (
    <div
      className="image-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={multiple ? 0 : -1}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (dragStartX.current = null)}
    >
      <div className="image-carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((image, i) => (
          <figure
            key={image.src}
            className="image-carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
          >
            <img className="image-carousel-backdrop" src={image.src} alt="" aria-hidden draggable={false} />
            <img
              className="image-carousel-image"
              src={image.src}
              alt={image.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              draggable={false}
            />
          </figure>
        ))}
      </div>

      {multiple ? (
        <>
          <button
            type="button"
            className="image-carousel-arrow is-prev"
            onClick={() => go(index - 1)}
            aria-label="Previous image"
          >
            <span aria-hidden>‹</span>
          </button>
          <button
            type="button"
            className="image-carousel-arrow is-next"
            onClick={() => go(index + 1)}
            aria-label="Next image"
          >
            <span aria-hidden>›</span>
          </button>
          <div className="image-carousel-dots">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                className={`image-carousel-dot${i === index ? ' is-active' : ''}`}
                onClick={() => go(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
          <span className="image-carousel-count" aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </>
      ) : null}
    </div>
  )
}
