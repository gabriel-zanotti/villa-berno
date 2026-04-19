import { useEffect, useMemo, useState } from 'react'

function AutoCarousel({
  slides,
  intervalMs = 2400,
  speedMs = 420,
  className = '',
  ariaLabel,
  renderSlide,
}) {
  const safeSlides = useMemo(
    () => (Array.isArray(slides) ? slides.filter(Boolean) : []),
    [slides],
  )

  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const currentIndex = safeSlides.length ? index % safeSlides.length : 0

  useEffect(() => {
    if (paused || safeSlides.length <= 1) return undefined

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % safeSlides.length)
    }, intervalMs)

    return () => window.clearInterval(timer)
  }, [paused, safeSlides.length, intervalMs])

  if (!safeSlides.length) return null

  return (
    <div
      className={`auto-carousel ${className}`.trim()}
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="auto-carousel-track"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          transitionDuration: `${speedMs}ms`,
        }}
      >
        {safeSlides.map((slide, slideIndex) => (
          <div className="auto-carousel-slide" key={slide.id ?? slideIndex}>
            {renderSlide(slide, slideIndex)}
          </div>
        ))}
      </div>

      {safeSlides.length > 1 && (
        <div className="auto-carousel-dots" aria-hidden="true">
          {safeSlides.map((_, dotIndex) => (
            <span
              className={dotIndex === currentIndex ? 'is-active' : ''}
              key={`dot-${dotIndex}`}
            ></span>
          ))}
        </div>
      )}
    </div>
  )
}

export default AutoCarousel
