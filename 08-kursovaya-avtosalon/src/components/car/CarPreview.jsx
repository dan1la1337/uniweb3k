import { useId } from 'react'
import './CarPreview.css'

// Рисунок автомобиля в формате SVG. Меняется вместе с выбранными опциями тюнинга.
// preview: { color, wheels, lowering, spoiler, kit, tint, rails }

const WHEEL_Y = 120
const TIRE_RADIUS = 26

// Контуры кузова для каждого типа: кузов, стёкла, положение колёс и навесных деталей
const SHAPES = {
  sedan: {
    body: 'M22 122 L22 100 Q24 88 46 84 L112 76 L152 48 Q160 42 174 42 L256 42 Q270 42 282 51 L318 78 L366 86 Q380 90 380 102 L380 122 Z',
    windows: [
      'M126 76 L158 53 Q163 49 173 49 L202 49 L202 76 Z',
      'M210 49 L253 49 Q264 49 273 56 L300 76 L210 76 Z',
    ],
    wheels: [98, 306],
    spoiler: 'M340 68 L380 68 L380 73 L361 73 L359 86 L353 85 L355 73 L340 73 Z',
    kit: [18, 384],
    headlight: [26, 98],
    taillight: [374, 94],
  },
  hatchback: {
    body: 'M32 122 L32 98 Q34 86 56 82 L116 74 L152 46 Q160 40 174 40 L292 40 Q306 40 316 52 L344 84 Q362 88 362 102 L362 122 Z',
    windows: [
      'M130 74 L158 51 Q163 47 173 47 L206 47 L206 74 Z',
      'M214 47 L288 47 Q298 47 305 56 L319 74 L214 74 Z',
    ],
    wheels: [104, 296],
    spoiler: 'M284 35 L330 35 L333 41 L288 41 Z',
    rails: { from: 176, to: 288, y: 40 },
    kit: [28, 366],
    headlight: [36, 96],
    taillight: [356, 92],
  },
  suv: {
    body: 'M22 122 L22 86 Q24 74 44 72 L104 66 L138 36 Q146 30 160 30 L322 30 Q336 30 340 44 L350 72 Q380 78 380 96 L380 122 Z',
    windows: [
      'M116 66 L146 40 Q150 37 160 37 L198 37 L198 66 Z',
      'M206 37 L262 37 L262 66 L206 66 Z',
      'M270 37 L318 37 Q328 37 331 46 L337 66 L270 66 Z',
    ],
    wheels: [100, 304],
    spoiler: 'M318 25 L346 25 L348 31 L320 31 Z',
    rails: { from: 166, to: 318, y: 30 },
    kit: [18, 384],
    headlight: [26, 86],
    taillight: [374, 84],
  },
  coupe: {
    body: 'M16 122 L16 104 Q18 94 40 90 L122 82 L166 56 Q176 50 190 50 L246 50 Q262 50 280 60 L326 86 L370 92 Q384 96 384 106 L384 122 Z',
    windows: [
      'M138 82 L172 61 Q178 57 189 57 L216 57 L216 82 Z',
      'M224 57 L244 57 Q257 57 270 64 L302 82 L224 82 Z',
    ],
    wheels: [96, 312],
    spoiler: 'M346 74 L384 74 L384 79 L366 79 L364 92 L358 91 L360 79 L346 79 Z',
    kit: [12, 388],
    headlight: [20, 102],
    taillight: [378, 99],
  },
}

// Вид дисков: радиус, цвет диска и цвет спиц
const WHEEL_STYLES = {
  stock: { radius: 13, fill: '#9ca3af', spokes: '#4b5563' },
  alloy: { radius: 15, fill: '#e5e7eb', spokes: '#6b7280' },
  sport: { radius: 17, fill: '#111827', spokes: '#ef4444' },
  forged: { radius: 19, fill: '#eab308', spokes: '#854d0e' },
}

const SPOKE_ANGLES = [0, 72, 144, 216, 288]

function Wheel({ x, style }) {
  return (
    <g>
      <circle cx={x} cy={WHEEL_Y} r={TIRE_RADIUS} fill="#1f2937" />
      <circle cx={x} cy={WHEEL_Y} r={style.radius} fill={style.fill} />
      {SPOKE_ANGLES.map((angle) => (
        <line
          key={angle}
          x1={x}
          y1={WHEEL_Y}
          x2={x}
          y2={WHEEL_Y - style.radius}
          stroke={style.spokes}
          strokeWidth="3"
          transform={`rotate(${angle} ${x} ${WHEEL_Y})`}
        />
      ))}
      <circle cx={x} cy={WHEEL_Y} r="4" fill={style.spokes} />
    </g>
  )
}

function CarPreview({ bodyType, preview, title }) {
  // id маски должен быть уникальным, потому что на странице каталога рисунков много
  const maskId = useId()
  const shape = SHAPES[bodyType] ?? SHAPES.sedan
  const wheelStyle = WHEEL_STYLES[preview.wheels] ?? WHEEL_STYLES.stock
  const [frontWheel, rearWheel] = shape.wheels
  const [headlightX, headlightY] = shape.headlight
  const [taillightX, taillightY] = shape.taillight
  const [kitFrom, kitTo] = shape.kit

  return (
    <svg className="car-preview" viewBox="0 0 400 160" role="img" aria-label={title}>
      <defs>
        {/* Маска вырезает в кузове колёсные арки */}
        <mask id={maskId}>
          <rect width="400" height="160" fill="#fff" />
          {shape.wheels.map((x) => (
            <circle key={x} cx={x} cy={WHEEL_Y} r={TIRE_RADIUS + 5} fill="#000" />
          ))}
        </mask>
      </defs>

      <ellipse className="car-preview__shadow" cx="200" cy="147" rx="180" ry="6" />

      {/* Кузов опускается вниз при заниженной подвеске, колёса остаются на месте */}
      <g transform={`translate(0 ${preview.lowering ?? 0})`}>
        <g mask={`url(#${maskId})`}>
          <path d={shape.body} fill={preview.color} stroke="#111827" strokeWidth="1.5" />
          {preview.kit && (
            <rect x={kitFrom} y="115" width={kitTo - kitFrom} height="8" rx="3" fill="#111827" />
          )}
        </g>

        {shape.windows.map((path, index) => (
          <path
            key={path}
            d={path}
            // Тонируются все стёкла, кроме переднего
            className={
              preview.tint && index > 0
                ? 'car-preview__window car-preview__window--tinted'
                : 'car-preview__window'
            }
          />
        ))}

        <ellipse cx={headlightX} cy={headlightY} rx="4" ry="5" fill="#fde68a" stroke="#111827" />
        <rect x={taillightX} y={taillightY} width="6" height="9" rx="2" fill="#ef4444" />

        {preview.spoiler && <path d={shape.spoiler} fill="#111827" />}

        {preview.rails && shape.rails && (
          <g>
            <path
              d={`M${shape.rails.from} ${shape.rails.y} v-6 H${shape.rails.to} v6`}
              fill="none"
              stroke="#111827"
              strokeWidth="3"
            />
            <rect
              x={shape.rails.from + 16}
              y={shape.rails.y - 20}
              width={shape.rails.to - shape.rails.from - 32}
              height="13"
              rx="6"
              fill="#374151"
            />
          </g>
        )}
      </g>

      <Wheel x={frontWheel} style={wheelStyle} />
      <Wheel x={rearWheel} style={wheelStyle} />
    </svg>
  )
}

export default CarPreview
