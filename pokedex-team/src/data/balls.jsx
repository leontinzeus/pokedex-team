// Poké Ball designs, drawn as SVG on a 100x100 canvas.
// The top half of the ball is filled with `top`, then `deco` draws the pattern on it.
// Regular balls can be used by any Pokémon. Exclusive balls belong only to the
// Pokémon listed in `only` (any form or evolution in that list).

const bolt = (fill, x = 0, y = 0, s = 1) => (
  <path
    d={`M${50 + x} ${6 + y} l${-14 * s} ${22 * s} h${10 * s} l${-6 * s} ${18 * s} l${20 * s} ${-26 * s} h${-11 * s} l${7 * s} ${-14 * s}z`}
    fill={fill}
    stroke="#222"
    strokeWidth="2"
    strokeLinejoin="round"
  />
)

export const REGULAR_BALLS = [
  { id: 'poke', label: 'Poké Ball', top: '#E3350D' },
  {
    id: 'great', label: 'Great Ball', top: '#2F6FD6',
    deco: (
      <>
        <path d="M14 30 Q26 10 44 8 L40 20 Q28 22 22 36Z" fill="#E3350D" />
        <path d="M86 30 Q74 10 56 8 L60 20 Q72 22 78 36Z" fill="#E3350D" />
      </>
    ),
  },
  {
    id: 'ultra', label: 'Ultra Ball', top: '#2B2B2B',
    deco: (
      <>
        <rect x="22" y="0" width="12" height="44" fill="#F7D02C" />
        <rect x="66" y="0" width="12" height="44" fill="#F7D02C" />
      </>
    ),
  },
  {
    id: 'master', label: 'Master Ball', top: '#7B3FA0',
    deco: (
      <>
        <circle cx="22" cy="30" r="8" fill="#F06BB0" />
        <circle cx="78" cy="30" r="8" fill="#F06BB0" />
        <path d="M37 32 V14 L50 26 L63 14 V32" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
      </>
    ),
  },
  { id: 'premier', label: 'Premier Ball', top: '#F4F4F4', band: '#E3350D' },
  {
    id: 'luxury', label: 'Luxury Ball', top: '#2B2B2B', band: '#2B2B2B',
    deco: (
      <>
        <path d="M6 38 Q50 22 94 38" fill="none" stroke="#E3350D" strokeWidth="4" />
        <path d="M8 31 Q50 14 92 31" fill="none" stroke="#F7D02C" strokeWidth="4" />
      </>
    ),
  },
  {
    id: 'dusk', label: 'Dusk Ball', top: '#2F5A33',
    deco: (
      <>
        <path d="M4 32 Q50 10 96 32" fill="none" stroke="#1A1A1A" strokeWidth="6" />
        <path d="M30 4 Q50 22 70 4" fill="none" stroke="#F08030" strokeWidth="4" />
      </>
    ),
  },
  {
    id: 'net', label: 'Net Ball', top: '#2BB0A5',
    deco: (
      <g stroke="#1A1A1A" strokeWidth="3.5" fill="none">
        <path d="M10 10 L50 44 L90 10" />
        <path d="M30 0 L30 44 M70 0 L70 44 M0 24 H100" />
      </g>
    ),
  },
  {
    id: 'dive', label: 'Dive Ball', top: '#2A6FCF',
    deco: <path d="M0 0 H100 V18 Q88 30 78 18 Q66 30 56 16 Q46 30 36 18 Q24 30 14 18 Q6 26 0 20Z" fill="#E8F4FF" />,
  },
  { id: 'heal', label: 'Heal Ball', top: '#F7A8CC', band: '#F06BB0' },
  {
    id: 'quick', label: 'Quick Ball', top: '#2560B0',
    deco: (
      <g fill="#F7D02C" stroke="#222" strokeWidth="1.5">
        <path d="M50 4 L58 22 L50 40 L42 22Z" />
        <path d="M10 26 L28 18 L44 30 L26 36Z" />
        <path d="M90 26 L72 18 L56 30 L74 36Z" />
      </g>
    ),
  },
  {
    id: 'timer', label: 'Timer Ball', top: '#F4F4F4',
    deco: (
      <g fill="#E3350D">
        <rect x="0" y="0" width="100" height="10" />
        <rect x="42" y="10" width="16" height="34" />
        <rect x="0" y="22" width="100" height="5" />
      </g>
    ),
  },
  {
    id: 'love', label: 'Love Ball', top: '#F2559B',
    deco: <path d="M50 40 C30 28 30 10 42 10 C47 10 50 14 50 17 C50 14 53 10 58 10 C70 10 70 28 50 40Z" fill="#FFD6E8" stroke="#222" strokeWidth="1.5" />,
  },
  {
    id: 'moon', label: 'Moon Ball', top: '#26365C',
    deco: (
      <>
        <path d="M30 8 A18 18 0 1 0 54 32 A14 14 0 1 1 30 8Z" fill="#F7D02C" />
        <circle cx="72" cy="22" r="5" fill="#9CC3F0" />
      </>
    ),
  },
  {
    id: 'friend', label: 'Friend Ball', top: '#3FA34D',
    deco: (
      <g fill="#E3350D" stroke="#222" strokeWidth="1.5">
        <ellipse cx="50" cy="16" rx="9" ry="6" />
        <ellipse cx="24" cy="30" rx="8" ry="5" transform="rotate(-25 24 30)" />
        <ellipse cx="76" cy="30" rx="8" ry="5" transform="rotate(25 76 30)" />
      </g>
    ),
  },
  {
    id: 'safari', label: 'Safari Ball', top: '#7CA65A',
    deco: (
      <g fill="#C9A24A">
        <path d="M8 26 Q14 12 28 16 Q30 30 16 34Z" />
        <path d="M44 6 Q60 4 62 16 Q50 24 40 16Z" />
        <path d="M70 30 Q78 18 92 26 Q86 40 74 40Z" />
      </g>
    ),
  },
]

export const EXCLUSIVE_BALLS = [
  {
    id: 'pikachu', label: 'Pikachu Ball', top: '#F7D02C',
    only: ['pichu', 'pikachu', 'raichu'],
    deco: (
      <>
        <path d="M6 30 L16 6 L26 26Z" fill="#2B2B2B" />
        <path d="M94 30 L84 6 L74 26Z" fill="#2B2B2B" />
        {bolt('#E3350D')}
      </>
    ),
  },
  {
    id: 'charizard', label: 'Charizard Ball', top: '#F08030',
    only: ['charmander', 'charmeleon', 'charizard'],
    deco: (
      <>
        <path d="M2 34 L22 8 L30 30 L40 14 L44 44 H0Z" fill="#2F6F7A" />
        <path d="M50 44 C34 36 40 20 48 4 C52 16 60 18 62 10 C70 24 66 40 50 44Z" fill="#E3350D" stroke="#222" strokeWidth="1.5" />
        <path d="M51 42 C44 36 46 28 50 22 C54 30 58 30 58 26 C60 34 58 40 51 42Z" fill="#F7D02C" />
      </>
    ),
  },
  {
    id: 'bulbasaur', label: 'Bulbasaur Ball', top: '#61C2A0',
    only: ['bulbasaur', 'ivysaur', 'venusaur'],
    deco: (
      <>
        <circle cx="22" cy="30" r="6" fill="#3B8C70" />
        <circle cx="78" cy="24" r="5" fill="#3B8C70" />
        <path d="M50 40 C34 30 36 12 50 4 C64 12 66 30 50 40Z" fill="#3FA34D" stroke="#222" strokeWidth="1.5" />
        <path d="M50 38 V10" stroke="#1F6B2E" strokeWidth="2" />
      </>
    ),
  },
  {
    id: 'squirtle', label: 'Squirtle Ball', top: '#6AB7E8',
    only: ['squirtle', 'wartortle', 'blastoise'],
    deco: (
      <>
        <path d="M18 44 Q50 20 82 44" fill="#B8742E" stroke="#5A3A1A" strokeWidth="2" />
        <path d="M50 4 C58 16 62 22 62 28 A12 12 0 0 1 38 28 C38 22 42 16 50 4Z" fill="#E8F4FF" stroke="#222" strokeWidth="1.5" />
      </>
    ),
  },
  {
    id: 'eevee', label: 'Eevee Ball', top: '#B07A44',
    only: ['eevee'],
    deco: (
      <>
        <path d="M0 44 L10 30 L18 40 L26 28 L34 40 L42 28 L50 40 L58 28 L66 40 L74 28 L82 40 L90 30 L100 44Z" fill="#F4E2BC" />
        <path d="M10 20 L20 2 L30 20Z M70 20 L80 2 L90 20Z" fill="#5A3A1A" />
      </>
    ),
  },
  {
    id: 'gengar', label: 'Gengar Ball', top: '#6A4C9C',
    only: ['gastly', 'haunter', 'gengar'],
    deco: (
      <>
        <path d="M30 22 L44 28 L30 32Z" fill="#E3350D" stroke="#fff" strokeWidth="1.5" />
        <path d="M70 22 L56 28 L70 32Z" fill="#E3350D" stroke="#fff" strokeWidth="1.5" />
        <path d="M28 38 Q50 50 72 38 L66 38 L62 42 L58 38 L54 42 L50 38 L46 42 L42 38 L38 42 L34 38Z" fill="#fff" />
      </>
    ),
  },
  {
    id: 'snorlax', label: 'Snorlax Ball', top: '#2F6070',
    only: ['munchlax', 'snorlax'],
    deco: (
      <>
        <ellipse cx="50" cy="38" rx="32" ry="20" fill="#F4E2BC" />
        <path d="M34 32 H44 M56 32 H66" stroke="#222" strokeWidth="3" strokeLinecap="round" />
        <path d="M44 42 Q50 46 56 42" stroke="#222" strokeWidth="2" fill="none" />
      </>
    ),
  },
  {
    id: 'mew', label: 'Mew Ball', top: '#F7B5D0',
    only: ['mew', 'mewtwo'],
    deco: <path d="M20 34 Q20 10 44 12 Q62 14 58 28 Q54 38 44 30 Q40 24 48 22" fill="none" stroke="#9C4DCC" strokeWidth="5" strokeLinecap="round" />,
  },
]

const ALL_BALLS = [...REGULAR_BALLS, ...EXCLUSIVE_BALLS]

// "charizard-mega-x" -> "charizard"
const baseName = (name) => name.split('-')[0]

export const exclusiveBallFor = (name) => EXCLUSIVE_BALLS.find((b) => b.only.includes(baseName(name)))

// The balls a Pokémon can use: its own exclusive ball (if it has one) plus all regular balls.
export function ballsFor(name) {
  const exclusive = exclusiveBallFor(name)
  return exclusive ? [exclusive, ...REGULAR_BALLS] : REGULAR_BALLS
}

// The ball a team member shows: the one picked for it, if it is still allowed
// (an evolution can lose an exclusive ball), else its exclusive ball, else a
// regular ball chosen from its number so it stays the same every time.
export function ballForMember(member) {
  const allowed = ballsFor(member.name)
  const picked = allowed.find((b) => b.id === member.ball)
  if (picked) return picked
  return exclusiveBallFor(member.name) ?? REGULAR_BALLS[member.id % REGULAR_BALLS.length]
}

export const getBall = (id) => ALL_BALLS.find((b) => b.id === id) ?? REGULAR_BALLS[0]
