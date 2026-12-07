import { Link as RouterLink } from 'react-router'
import { Box, ButtonBase, Stack, Typography } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { formatName } from '../utils/format'
import PokemonImage from './PokemonImage'

function EvolutionChain({ stages, currentSpecies }) {
  if (stages.length === 1) {
    return <Typography color="text.secondary">This Pokémon does not evolve.</Typography>
  }
  return (
    <Stack direction="row" sx={{ alignItems: 'center', overflowX: 'auto', pb: 1 }} spacing={1}>
      {stages.map((stage, index) => (
        <Stack key={index} direction="row" sx={{ alignItems: 'center' }} spacing={1}>
          {index > 0 && <ArrowForwardIcon color="action" aria-hidden />}
          <Stack spacing={1}>
            {stage.map((p) => (
              <ButtonBase
                key={p.name}
                component={RouterLink}
                to={`/pokemon/${p.id}`}
                aria-label={`View ${formatName(p.name)}`}
                sx={{
                  flexDirection: 'column',
                  p: 1,
                  borderRadius: 2,
                  minWidth: 110,
                  border: 2,
                  borderColor: p.name === currentSpecies ? 'primary.main' : 'transparent',
                  bgcolor: p.name === currentSpecies ? 'action.selected' : 'transparent',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <PokemonImage id={p.id} alt={formatName(p.name)} size={stage.length > 2 ? 56 : 90} />
                <Typography variant="body2" >
                  {formatName(p.name)}
                </Typography>
                {p.how && (
                  <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                    {p.how}
                  </Typography>
                )}
              </ButtonBase>
            ))}
          </Stack>
        </Stack>
      ))}
    </Stack>
  )
}

export default EvolutionChain
