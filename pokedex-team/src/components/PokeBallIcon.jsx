import { useId } from 'react'
import { Box } from '@mui/material'

// Draws one ball from src/data/balls.jsx.
function PokeBallIcon({ ball, size = 40, title }) {
  const clipId = useId()
  return (
    <Box
      component="svg"
      viewBox="0 0 100 100"
      role="img"
      aria-label={title ?? ball.label}
      sx={{ width: size, height: size, display: 'block', filter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.35))' }}
    >
      <title>{title ?? ball.label}</title>
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="46" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="100" height="50" fill={ball.top} />
        <rect x="0" y="50" width="100" height="50" fill={ball.bottom ?? '#F4F4F4'} />
        <g transform="translate(0 2)">{ball.deco}</g>
        <ellipse cx="34" cy="20" rx="12" ry="7" fill="#fff" opacity="0.35" transform="rotate(-30 34 20)" />
        <rect x="0" y="45" width="100" height="10" fill={ball.band ?? '#222'} />
      </g>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#222" strokeWidth="5" />
      <circle cx="50" cy="50" r="13" fill="#F4F4F4" stroke="#222" strokeWidth="5" />
      <circle cx="50" cy="50" r="6" fill="#fff" stroke="#BBB" strokeWidth="1.5" />
    </Box>
  )
}

export default PokeBallIcon
