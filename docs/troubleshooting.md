# 🔍 Troubleshooting

> 개발 중 겪은 문제와 해결 과정을 기록합니다.

<br>

## 1. 미리보기 창이 열리자마자 닫히는 문제
> 2026.12.01 · `PreviewModal.tsx`

### 문제
Portfolio 카드의 **Preview** 버튼을 누르면 창이 열렸다가 곧바로 닫혀 화면에 나타나지 않았습니다.

### 원인
- 미리보기 창은 `<dialog>` 요소로 만들었고, `useEffect`에서 `showModal()`로 열고 정리 함수에서 `close()`로 닫도록 작성했습니다.
- React의 `StrictMode`는 개발 모드에서 effect를 **실행 → 정리 → 재실행** 순서로 두 번 호출합니다.
- 이때 정리 함수의 `close()`가 `<dialog>`의 `close` 이벤트를 발생시켰고, 연결해 둔 `onClose`가 호출되면서 창을 여는 상태(state)가 `null`로 바뀌어 컴포넌트가 사라졌습니다.

```tsx
// 수정 전
useEffect(() => {
  const dialog = ref.current
  dialog?.showModal()
  return () => dialog?.close() // close 이벤트 → onClose 호출 → 창이 닫힘
}, [])
```

### 해결
- 정리 함수에서 `close()`를 제거했습니다. 컴포넌트가 사라지면 `<dialog>`도 DOM에서 함께 제거되므로 따로 닫을 필요가 없습니다.
- 두 번째 실행에서 이미 열린 창을 다시 열지 않도록 `open` 여부를 확인했습니다.

```tsx
// 수정 후
useEffect(() => {
  const dialog = ref.current
  if (dialog && !dialog.open) dialog.showModal()
}, [])
```

### 배운 점
- 정리 함수는 effect가 두 번 실행되어도 문제가 없도록 작성해야 합니다.
- 정리 함수가 **이벤트를 발생시켜 상태를 바꾸는 부작용**이 없는지 확인해야 합니다.

<br>

## 2. 페이지에 8px 가로 스크롤이 생기는 문제
> 2026.12.01 · `index.css`

### 문제
화면 폭과 관계없이 페이지가 오른쪽으로 약 8px 더 스크롤되었습니다. (`scrollWidth` 751px, `clientWidth` 743px)

### 원인
- 첫 화면(Hero)의 도트 배경을 화면 끝까지 채우려고 `inset: 0 calc(50% - 50vw)`를 사용했습니다.
- `100vw`는 **세로 스크롤바 폭(약 15px)까지 포함**한 값이라, 배경이 실제 보이는 영역보다 좌우로 약 7.5px씩 넓어졌습니다.
- `body`에 `overflow-x: clip`을 적용했지만, 넘친 폭이 문서 전체의 스크롤 폭에 반영되어 가로 스크롤이 남았습니다.

### 해결
`html`에도 `overflow-x: clip`을 적용해 넘친 영역을 잘라냈습니다.

```css
html {
  overflow-x: clip;
}
```

`clip`은 `hidden`과 달리 스크롤 영역을 새로 만들지 않고 넘친 부분만 잘라냅니다.

### 결과
1280px, 743px, 375px 폭에서 `scrollWidth`와 `clientWidth`가 같아지는 것을 확인했습니다.

<br>

## 3. 스크롤 애니메이션과 카드 호버 효과가 충돌하는 문제
> 2026.12.01 · `index.css`

### 문제
카드에 **화면에 들어올 때 떠오르는 애니메이션**과 **마우스를 올리면 살짝 뜨는 호버 효과**를 함께 적용하는 과정에서, 두 효과가 서로를 덮어쓰는 구조라는 것을 확인했습니다.

### 원인
- 처음에는 두 효과 모두 `transform` 속성으로 위치를 움직이도록 설계했습니다.
- 한 요소의 `transform`은 하나의 값만 가질 수 있어서, 나중에 적용된 규칙이 앞의 값을 덮어씁니다.
- `transition`도 한 요소에 하나의 목록만 지정되므로, 두 효과의 전환 시간과 지연(`delay`)이 서로 섞였습니다.

### 해결
1. **속성 분리**: 등장 애니메이션은 개별 변환 속성인 `translate`, 호버는 `transform`을 사용했습니다. 두 속성은 독립적으로 적용되고 합쳐서 계산됩니다.

```css
.reveal { opacity: 0; translate: 0 28px; }
.reveal.is-visible { opacity: 1; translate: 0 0; }

.card:hover { transform: translateY(-4px); }
```

2. **지연 시간 분리**: 카드마다 순서대로 나타나게 하는 지연 시간을 CSS 변수(`--delay`)로 전달해, 등장 애니메이션에만 적용하고 호버에는 적용되지 않게 했습니다.

```css
.card {
  transition:
    opacity 0.7s var(--ease) var(--delay, 0ms),
    translate 0.7s var(--ease) var(--delay, 0ms),
    transform 0.3s var(--ease);
}
```

### 결과
카드가 순서대로 나타난 뒤에도 호버 효과가 지연 없이 바로 동작합니다.
