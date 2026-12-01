import { useCallback, useState } from 'react'
import { useScroll } from '../hooks/useScroll'
import { ArrowUpIcon } from './icons'

/** 일정 거리 이상 스크롤하면 오른쪽 아래에 나타나는 맨 위로 버튼 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  const update = useCallback(() => setVisible(window.scrollY > 600), [])
  useScroll(update)

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? 'is-visible' : ''}`.trim()}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="맨 위로 이동"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUpIcon />
    </button>
  )
}
