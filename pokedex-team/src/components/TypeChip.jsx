import { Chip } from '@mui/material'
import { TYPE_COLORS } from '../data/types'
import { formatName } from '../utils/format'

function TypeChip({ type, label, size = 'small', sx }) {
  const color = TYPE_COLORS[type] || '#777'
  return (
    <Chip
      size={size}
      label={label ?? formatName(type)}
      sx={{ bgcolor: color, color: '#fff', textShadow: '1px 1px 0 rgba(0,0,0,0.45)', border: '2px solid rgba(0,0,0,0.3)', ...sx }}
    />
  )
}

export default TypeChip
