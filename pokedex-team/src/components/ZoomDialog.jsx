import { useState } from 'react'
import {
  Box, Dialog, DialogContent, DialogTitle, IconButton, Slider, Stack, ToggleButton,
  ToggleButtonGroup, Typography, useMediaQuery,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import CloseIcon from '@mui/icons-material/Close'
import { formatName } from '../utils/format'

// Big view of a Pokémon with a zoom slider and a choice of sprites.
function ZoomDialog({ open, onClose, pokemon }) {
  const theme = useTheme()
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'))
  const [zoom, setZoom] = useState(1)
  const [view, setView] = useState('artwork')

  const views = {
    artwork: { src: pokemon.artwork, label: 'Artwork' },
    shiny: { src: pokemon.artworkShiny, label: 'Shiny' },
    front: { src: pokemon.sprites.front, label: 'Game sprite', pixel: true },
    back: { src: pokemon.sprites.back, label: 'Back sprite', pixel: true },
  }
  const available = Object.entries(views).filter(([, v]) => v.src)
  const current = views[view]?.src ? views[view] : views.artwork

  return (
    <Dialog open={open} onClose={onClose} fullScreen={fullScreen} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pr: 6 }}>
        {formatName(pokemon.name)}
        <IconButton aria-label="Close zoom view" onClick={onClose} sx={{ position: 'absolute', right: 8, top: 8 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ alignItems: 'center' }}>
          <ToggleButtonGroup
            size="small"
            exclusive
            value={view}
            onChange={(_, value) => value && setView(value)}
            aria-label="Choose image"
          >
            {available.map(([key, v]) => (
              <ToggleButton key={key} value={key}>
                {v.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <Box sx={{ width: '100%', height: { xs: 360, md: 460 }, overflow: 'auto', display: 'grid', placeItems: 'center' }}>
            <Box
              component="img"
              src={current.src}
              alt={`${current.label} of ${formatName(pokemon.name)}`}
              sx={{
                width: (current.pixel ? 192 : 300) * zoom,
                imageRendering: current.pixel ? 'pixelated' : 'auto',
                transition: 'width 0.2s',
              }}
            />
          </Box>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', width: '100%', maxWidth: 360 }}>
            <Typography variant="body2" id="zoom-label">
              Zoom
            </Typography>
            <Slider
              value={zoom}
              min={0.5}
              max={3}
              step={0.25}
              onChange={(_, value) => setZoom(value)}
              valueLabelDisplay="auto"
              valueLabelFormat={(v) => `${v}x`}
              aria-labelledby="zoom-label"
            />
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  )
}

export default ZoomDialog
