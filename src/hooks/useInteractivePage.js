import { useEffect } from 'react'

function useInteractivePage() {
  useEffect(() => {
    const revealNodes = Array.from(document.querySelectorAll('.animate-up'))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px',
      },
    )

    revealNodes.forEach((node) => observer.observe(node))

    return () => {
      observer.disconnect()
    }
  }, [])
}

export default useInteractivePage
