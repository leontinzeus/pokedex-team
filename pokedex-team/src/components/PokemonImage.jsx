import { useState } from 'react'
import { Box } from '@mui/material'
import { artworkUrl, spriteUrl } from '../api/pokeapi'

// Shows official artwork, falls back to the small sprite, then to a Poké Ball.
function PokemonImage({ id, src, alt, size = 160, pixelated = false, sx }) {
  const sources = [src, artworkUrl(id), spriteUrl(id), '/pokeball.svg'].filter(Boolean)
  const [index, setIndex] = useState(0)
  return (
    <Box
      component="img"
      src={sources[index]}
      alt={alt}
      loading="lazy"
      onError={() => setIndex((i) => Math.min(i + 1, sources.length - 1))}
      sx={{
        width: size,
        height: size,
        objectFit: 'contain',
        imageRendering: pixelated ? 'pixelated' : 'auto',
        ...sx,
      }}
    />
  )
}

export default PokemonImage
