import type { ReactNode } from 'react'

export type ArtName = 'coding' | 'cycle' | 'denial' | 'credential' | 'notes' | 'review' | 'arches' | 'talk'

const ink = '#0e2f2b'
const green = '#17564c'
const red = '#c8371f'
const line = '#e3a698'
const tint = '#fbe8e3'
const mint = '#c4ddd2'

const label = (x: number, y: number, text: string, fill = ink, size = 22) => (
  <text x={x} y={y} fill={fill} fontSize={size} fontWeight={680} textAnchor="middle" style={{ fontStretch: '84%' }}>{text}</text>
)
const rows = (x: number, y: number, widths: number[], colour = mint, gap = 20) =>
  widths.map((width, index) => <rect key={index} x={x} y={y + index * gap} width={width} height={7} rx={3.5} fill={colour} />)

const scenes: Record<ArtName, { ground: string; art: ReactNode }> = {
  // A note on the left becomes codes on the right.
  coding: {
    ground: '#e3a698',
    art: <>
      <g transform="rotate(-5 250 200)"><rect x="170" y="92" width="150" height="206" fill="#fff" />{rows(190, 118, [84, 110, 98, 110, 60])}<rect x="184" y="222" width="116" height="24" fill={tint} />{rows(190, 230, [100, 70], red, 28)}</g>
      <path d="M306 232C340 232 330 164 356 164M306 232C340 232 330 238 356 238" fill="none" stroke={ink} strokeWidth="4" />
      <rect x="352" y="138" width="96" height="50" rx="4" fill={ink} />{label(400, 171, 'E11.9', '#fff')}
      <rect x="352" y="214" width="96" height="50" rx="4" fill={red} />{label(400, 247, '99214', '#fff')}
    </>,
  },
  // Visit, claim, payment: one loop.
  cycle: {
    ground: green,
    art: <g transform="translate(36 40) scale(.88)">
      <circle cx="300" cy="200" r="104" fill="none" stroke="#7fae9e" strokeWidth="10" strokeDasharray="170 48" strokeDashoffset="-24" />
      <g transform="translate(300 96)"><circle r="40" fill="#fff" /><path d="M-6-20H6V-6H20V6H6V20H-6V6H-20V-6H-6Z" fill={red} /></g>
      <g transform="translate(210 252)"><circle r="40" fill="#fff" /><rect x="-15" y="-21" width="30" height="42" fill={tint} stroke={red} strokeWidth="3" />{rows(-9, -12, [18, 18, 11], red, 10)}</g>
      <g transform="translate(390 252)"><circle r="40" fill="#fff" />{label(0, 13, '$', ink, 38)}</g>
    </g>,
  },
  // A returned slip with its reason code, and the correction.
  denial: {
    ground: red,
    art: <>
      <g transform="rotate(4 300 200)"><rect x="200" y="84" width="200" height="232" fill="#8f2310" opacity=".45" /></g>
      <g transform="rotate(-3 300 200)"><rect x="200" y="84" width="200" height="232" fill="#fff" />{rows(222, 108, [110, 156])}<rect x="222" y="152" width="156" height="58" fill={tint} />{label(300, 194, 'CO-16', red, 38)}{rows(222, 232, [156, 128, 90])}</g>
      <circle cx="394" cy="296" r="38" fill={ink} /><path d="M377 297l12 13 24-27" fill="none" stroke="#fff" strokeWidth="8" />
    </>,
  },
  // An ID badge on its clip.
  credential: {
    ground: mint,
    art: <>
      <path d="M262 0L292 92H308L338 0" fill="none" stroke={red} strokeWidth="14" />
      <rect x="282" y="84" width="36" height="26" rx="4" fill={ink} />
      <rect x="212" y="106" width="176" height="224" rx="12" fill="#fff" /><rect x="276" y="118" width="48" height="8" rx="4" fill={mint} />
      <circle cx="300" cy="180" r="24" fill={green} /><path d="M254 248c0-52 92-52 92 0Z" fill={green} /><path d="M286 210l14 20 14-20" fill="#fff" />
      {rows(244, 268, [112, 80], '#9fc3b5', 22)}
      <circle cx="384" cy="314" r="32" fill={red} /><path d="M370 315l10 11 20-23" fill="none" stroke="#fff" strokeWidth="7" />
    </>,
  },
  // A clipboard with one line marked for the provider.
  notes: {
    ground: '#8db8a9',
    art: <>
      <g transform="rotate(-4 300 200)"><rect x="196" y="78" width="208" height="256" rx="10" fill={ink} /><rect x="212" y="102" width="176" height="216" fill="#fff" /><rect x="260" y="66" width="80" height="32" rx="6" fill={red} />
        {rows(232, 128, [110, 136, 124])}<rect x="224" y="188" width="152" height="30" fill="#f7d6cd" />{rows(232, 200, [96], red)}{rows(232, 236, [136, 116, 70])}</g>
      <g transform="translate(372 226) rotate(38)"><rect x="-9" y="-112" width="18" height="100" rx="3" fill="#fff" /><path d="M-9-12H9L0 14Z" fill={red} /></g>
    </>,
  },
  // A magnifier over one line of a claim.
  review: {
    ground: ink,
    art: <>
      <rect x="190" y="76" width="190" height="250" fill="#fff" />
      {[0, 1, 2, 3, 4].map((row) => <g key={row}><path d={`M206 ${132 + row * 38}H364`} stroke={line} strokeWidth="2" />{rows(214, 110 + row * 38, [60 + (row % 3) * 22])}</g>)}
      <path d="M396 266l52 56" stroke={red} strokeWidth="22" strokeLinecap="round" />
      <circle cx="350" cy="214" r="66" fill={tint} stroke={red} strokeWidth="12" /><path d="M322 216l20 21 38-44" fill="none" stroke={green} strokeWidth="12" />
    </>,
  },
  // The arch from the logo, repeated as a bridge.
  arches: {
    ground: green,
    art: <>
      <rect y="150" width="600" height="250" fill="#6fa392" /><rect y="136" width="600" height="14" fill="#c4ddd2" />
      {[-60, 120, 300, 480, 660].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-58 400V262a58 58 0 0 1 116 0V400Z" fill={ink} />
          <path d="M-58.0 260.8L-88.0 260.2A88 88 0 0 1 -83.8 235.1L-55.2 244.3A58 58 0 0 0 -58.0 260.8ZM-54.4 242.0L-82.6 231.6A88 88 0 0 1 -70.5 209.3L-46.4 227.3A58 58 0 0 0 -54.4 242.0ZM-44.9 225.3L-68.2 206.4A88 88 0 0 1 -49.5 189.2L-32.6 214.0A58 58 0 0 0 -44.9 225.3ZM-30.6 212.7L-46.4 187.2A88 88 0 0 1 -21.6 176.7L-14.2 205.8A58 58 0 0 0 -30.6 212.7ZM55.2 244.3L83.8 235.1A88 88 0 0 1 88.0 260.2L58.0 260.8A58 58 0 0 0 55.2 244.3ZM46.4 227.3L70.5 209.3A88 88 0 0 1 82.6 231.6L54.4 242.0A58 58 0 0 0 46.4 227.3ZM32.6 214.0L49.5 189.2A88 88 0 0 1 68.2 206.4L44.9 225.3A58 58 0 0 0 32.6 214.0ZM14.2 205.8L21.6 176.7A88 88 0 0 1 46.4 187.2L30.6 212.7A58 58 0 0 0 14.2 205.8Z" fill="#c4ddd2" />
          <path d="M-88 265h29v40h-29ZM-88 308h29v40h-29ZM-88 351h29v49h-29ZM59 265h29v40H59ZM59 308h29v40H59ZM59 351h29v49H59Z" fill="#a5c9bb" />
          <path d="M-10.4 211.0L-19.9 164.0A100 100 0 0 1 19.9 164.0L10.4 211.0A52 52 0 0 0 -10.4 211.0Z" fill="#f0654a" />
        </g>
      ))}
    </>,
  },
  // Two sides of a desk, one conversation.
  talk: {
    ground: mint,
    art: <>
      <path d="M150 90h176v104H220l-34 34v-34h-36Z" fill={ink} />{rows(172, 118, [130, 104, 60], '#8db8a9', 22)}
      <path d="M450 168H290v104h104l34 34v-34h22Z" fill={red} />{rows(312, 196, [114, 114, 70], '#fff', 22)}
    </>,
  },
}

/** Drawn stand-in, shown only where a photo cannot load. */
export default function PhotoArt({ name }: { name: ArtName }) {
  const { ground, art } = scenes[name]
  return (
    <svg className="photo-art" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" style={{ background: ground }} aria-hidden="true">{art}</svg>
  )
}
