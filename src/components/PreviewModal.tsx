import { useEffect, useRef } from 'react'

type Props = {
  title: string
  src: string
  onClose: () => void
}

/** 프로젝트 메인 화면 스크린샷을 띄우는 창. Esc나 바깥 영역 클릭으로 닫힙니다. */
export default function PreviewModal({ title, src, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  // 정리 함수에서 close()를 부르면 onClose가 다시 호출되므로 열기만 합니다.
  // 컴포넌트가 사라지면 dialog도 DOM에서 함께 제거됩니다.
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="preview-modal"
      aria-label={`${title} 미리보기`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="preview-inner">
        <div className="preview-head">
          <h3>{title}</h3>
          <button type="button" className="preview-close" onClick={onClose} aria-label="닫기">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <img src={src} alt={`${title} 메인 화면`} />
      </div>
    </dialog>
  )
}
