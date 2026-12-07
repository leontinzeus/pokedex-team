import { Box } from '@mui/material'
import { hpColor, retro } from './retroStyles'

// The classic "HP" label with a green / yellow / red bar.
function HpBar({ value, max, label = 'HP' }) {
  const ratio = max > 0 ? value / max : 0
  return (
    <Box
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      sx={{ display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: '#484848', borderRadius: 1, p: '2px 3px' }}
    >
      <Box component="span" sx={{ ...retro.pixelText, fontSize: 8, color: '#F8B030', px: 0.5 }}>
        {label}
      </Box>
      <Box sx={{ flexGrow: 1, height: 8, bgcolor: '#F8F8F8', borderRadius: 0.5, overflow: 'hidden' }}>
        <Box sx={{ width: `${Math.min(100, ratio * 100)}%`, height: '100%', bgcolor: hpColor(ratio), transition: 'width 0.4s' }} />
      </Box>
    </Box>
  )
}

export default HpBar
