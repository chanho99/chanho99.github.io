import { useEffect } from 'react'

/** 스크롤할 때마다(프레임당 한 번) 콜백을 호출합니다. */
export function useScroll(onScroll: () => void) {
  useEffect(() => {
    let frame = 0
    const handler = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(onScroll)
    }
    onScroll()
    window.addEventListener('scroll', handler, { passive: true })
    window.addEventListener('resize', handler)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', handler)
      window.removeEventListener('resize', handler)
    }
  }, [onScroll])
}
