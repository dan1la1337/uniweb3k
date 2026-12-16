import { useId } from 'react'
import './PhonePreview.css'

// Блок камер на задней панели. У каждой марки он свой, остальные получают вариант по умолчанию.
// Координаты заданы для задней панели размером 120 × 240.
function CameraBlock({ brand }) {
  if (brand === 'Apple') {
    return (
      <g>
        <rect className="phone-preview__block" x="14" y="14" width="52" height="52" rx="14" />
        <circle className="phone-preview__lens" cx="29" cy="29" r="9" />
        <circle className="phone-preview__lens" cx="29" cy="51" r="9" />
        <circle className="phone-preview__lens" cx="51" cy="40" r="9" />
        <circle className="phone-preview__flash" cx="51" cy="23" r="3" />
      </g>
    )
  }

  if (brand === 'Samsung') {
    return (
      <g>
        <circle className="phone-preview__lens" cx="26" cy="28" r="9" />
        <circle className="phone-preview__lens" cx="26" cy="50" r="9" />
        <circle className="phone-preview__lens" cx="26" cy="72" r="9" />
        <circle className="phone-preview__flash" cx="44" cy="28" r="3" />
      </g>
    )
  }

  if (brand === 'Google') {
    return (
      <g>
        <rect className="phone-preview__block" x="6" y="38" width="108" height="28" rx="14" />
        <rect className="phone-preview__lens" x="26" y="45" width="34" height="14" rx="7" />
        <circle className="phone-preview__lens" cx="76" cy="52" r="7" />
        <circle className="phone-preview__flash" cx="94" cy="52" r="3" />
      </g>
    )
  }

  if (brand === 'HONOR') {
    return (
      <g>
        <circle className="phone-preview__block" cx="60" cy="52" r="34" />
        <circle className="phone-preview__lens" cx="60" cy="34" r="9" />
        <circle className="phone-preview__lens" cx="44" cy="60" r="9" />
        <circle className="phone-preview__lens" cx="76" cy="60" r="9" />
        <circle className="phone-preview__flash" cx="60" cy="62" r="3" />
      </g>
    )
  }

  if (brand === 'Xiaomi') {
    return (
      <g>
        <rect className="phone-preview__block" x="14" y="14" width="58" height="58" rx="16" />
        <circle className="phone-preview__lens" cx="31" cy="31" r="9" />
        <circle className="phone-preview__lens" cx="55" cy="31" r="9" />
        <circle className="phone-preview__lens" cx="31" cy="55" r="9" />
        <circle className="phone-preview__flash" cx="55" cy="55" r="3" />
      </g>
    )
  }

  // Остальные марки: вертикальная «таблетка» с двумя камерами
  return (
    <g>
      <rect className="phone-preview__block" x="14" y="14" width="32" height="74" rx="16" />
      <circle className="phone-preview__lens" cx="30" cy="32" r="10" />
      <circle className="phone-preview__lens" cx="30" cy="58" r="10" />
      <circle className="phone-preview__flash" cx="30" cy="78" r="3" />
    </g>
  )
}

// Векторный рисунок телефона в выбранном цвете.
// view: both — лицевая и задняя стороны, back — только задняя (для карточек и корзины).
function PhonePreview({ brand, os, color, title, view = 'both' }) {
  // id градиента должен быть уникальным на странице: телефонов может быть несколько
  const gradientId = `screen-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
  const isBoth = view === 'both'
  // Задняя панель сдвинута вправо, если рядом нарисована лицевая сторона
  const backX = isBoth ? 140 : 0

  return (
    <svg
      className="phone-preview"
      viewBox={isBoth ? '0 0 260 240' : '0 0 120 240'}
      role="img"
      aria-label={`${title}, цвет корпуса ${color}`}
      data-color={color}
    >
      {isBoth && (
        <g>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop className="phone-preview__stop-start" offset="0" />
              <stop className="phone-preview__stop-end" offset="1" />
            </linearGradient>
          </defs>
          <rect
            className="phone-preview__body"
            x="2"
            y="2"
            width="116"
            height="236"
            rx="22"
            fill={color}
          />
          <rect x="9" y="9" width="102" height="222" rx="16" fill={`url(#${gradientId})`} />
          {/* На iPhone вырез «островок», на Android — круглая фронтальная камера */}
          {os === 'ios' ? (
            <rect className="phone-preview__notch" x="44" y="18" width="32" height="10" rx="5" />
          ) : (
            <circle className="phone-preview__notch" cx="60" cy="23" r="5" />
          )}
          <text className="phone-preview__time" x="60" y="80">
            12:30
          </text>
          <rect className="phone-preview__widget" x="22" y="150" width="34" height="34" rx="9" />
          <rect className="phone-preview__widget" x="64" y="150" width="34" height="34" rx="9" />
          <rect className="phone-preview__widget" x="22" y="192" width="76" height="22" rx="9" />
        </g>
      )}

      <g transform={`translate(${backX} 0)`}>
        <rect
          className="phone-preview__body"
          x="2"
          y="2"
          width="116"
          height="236"
          rx="22"
          fill={color}
        />
        <CameraBlock brand={brand} />
        <text className="phone-preview__brand" x="60" y="200">
          {brand}
        </text>
      </g>
    </svg>
  )
}

export default PhonePreview
