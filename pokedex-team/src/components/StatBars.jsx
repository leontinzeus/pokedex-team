import { Box, LinearProgress, Stack, Typography } from '@mui/material'
import { STAT_KEYS, STAT_LABELS, baseStatTotal } from '../utils/format'

const MAX_BASE_STAT = 255 // highest possible base stat in the games

const statColor = (value) => {
  if (value < 50) return '#F34444'
  if (value < 80) return '#FF7F0F'
  if (value < 100) return '#FFDD57'
  if (value < 130) return '#A0E515'
  return '#23CD5E'
}

function StatBars({ stats }) {
  return (
    <Stack spacing={1}>
      {STAT_KEYS.map((key) => (
        <Box key={key} sx={{ display: 'grid', gridTemplateColumns: '72px 40px 1fr', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {STAT_LABELS[key]}
          </Typography>
          <Typography variant="body2" sx={{ textAlign: 'right' }}>
            {stats[key]}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={Math.min(100, (stats[key] / MAX_BASE_STAT) * 100)}
            aria-label={`${STAT_LABELS[key]} ${stats[key]}`}
            sx={{
              height: 10,
              borderRadius: 5,
              '& .MuiLinearProgress-bar': { bgcolor: statColor(stats[key]), borderRadius: 5 },
            }}
          />
        </Box>
      ))}
      <Box sx={{ display: 'grid', gridTemplateColumns: '72px 40px 1fr', gap: 1 }}>
        <Typography variant="body2" >
          Total
        </Typography>
        <Typography variant="body2" sx={{ textAlign: 'right' }}>
          {baseStatTotal(stats)}
        </Typography>
      </Box>
    </Stack>
  )
}

export default StatBars
