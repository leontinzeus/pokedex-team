import { useState } from 'react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router'
import {
  Alert, Box, Button, Card, CardContent, Chip, CircularProgress, Grid, Skeleton, Stack, Tooltip,
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import ZoomInIcon from '@mui/icons-material/ZoomIn'
import { getPokemon, idFromUrl } from '../api/pokeapi'
import { getEvolutionInfo } from '../api/evolution'
import { useAsync } from '../hooks/useAsync'
import { useTeam } from '../context/TeamContext'
import { matchups, TYPE_COLORS } from '../data/types'
import { formatId, formatName } from '../utils/format'
import TypeChip from '../components/TypeChip'
import StatBars from '../components/StatBars'
import EvolutionChain from '../components/EvolutionChain'
import ZoomDialog from '../components/ZoomDialog'
import PokemonImage from '../components/PokemonImage'

function englishEntry(entries = [], field) {
  const entry = entries.find((e) => e.language.name === 'en')
  return entry ? entry[field].replace(/[\f\n\r]/g, ' ') : ''
}

function DetailPage() {
  const { name } = useParams()
  const navigate = useNavigate()
  const { addMember } = useTeam()
  const [zoomOpen, setZoomOpen] = useState(false)

  const { data: pokemon, loading, error } = useAsync(() => getPokemon(name), [name])
  const evo = useAsync(
    () => (pokemon ? getEvolutionInfo(pokemon.speciesUrl) : Promise.resolve(null)),
    [pokemon?.speciesUrl],
  )

  if (error) {
    return (
      <Stack spacing={2}>
        <Alert severity="error">Could not find a Pokémon called “{name}”.</Alert>
        <Button variant="outlined" component={RouterLink} to="/" startIcon={<ArrowBackIcon />} sx={{ alignSelf: 'start' }}>
          Back to the Pokédex
        </Button>
      </Stack>
    )
  }

  if (loading || !pokemon) {
    return (
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Skeleton variant="rounded" height={400} />
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Skeleton variant="rounded" height={400} />
        </Grid>
      </Grid>
    )
  }

  const species = evo.data?.species
  const flavor = englishEntry(species?.flavor_text_entries, 'flavor_text')
  const genus = englishEntry(species?.genera, 'genus')
  const varieties = species?.varieties ?? []
  const { weak, resist, immune } = matchups(pokemon.types)
  const mainColor = TYPE_COLORS[pokemon.types[0]]
  const speciesId = idFromUrl(pokemon.speciesUrl)

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>
          Back
        </Button>
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            startIcon={<ChevronLeftIcon />}
            disabled={speciesId <= 1}
            component={RouterLink}
            to={`/pokemon/${speciesId - 1}`}
          >
            {formatId(speciesId - 1)}
          </Button>
          <Button variant="outlined" endIcon={<ChevronRightIcon />} component={RouterLink} to={`/pokemon/${speciesId + 1}`}>
            {formatId(speciesId + 1)}
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                p: 2,
                background: `radial-gradient(circle, ${mainColor}88 0%, ${mainColor}11 70%)`,
              }}
            >
              <Tooltip title="Click to zoom">
                <Box
                  component="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label={`Zoom in on ${formatName(pokemon.name)}`}
                  sx={{ border: 0, background: 'none', cursor: 'zoom-in', p: 0 }}
                >
                  <PokemonImage
                    id={pokemon.id}
                    src={pokemon.artwork}
                    alt={`Official artwork of ${formatName(pokemon.name)}`}
                    size={{ xs: 240, sm: 320 }}
                  />
                </Box>
              </Tooltip>
            </Box>
            <CardContent>
              <Stack spacing={2}>
                <Button variant="outlined" startIcon={<ZoomInIcon />} onClick={() => setZoomOpen(true)}>
                  Zoom and sprites
                </Button>
                <Button variant="contained" size="large" startIcon={<AddIcon />} onClick={() => addMember(pokemon)}>
                  Add to team
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={2}>
                <Box>
                  <Typography color="text.secondary">{formatId(pokemon.id)}</Typography>
                  <Typography variant="h3" component="h1" >
                    {formatName(pokemon.name)}
                  </Typography>
                  {genus && <Typography color="text.secondary">{genus}</Typography>}
                </Box>
                <Stack direction="row" spacing={1}>
                  {pokemon.types.map((t) => (
                    <TypeChip key={t} type={t} size="medium" />
                  ))}
                </Stack>
                {flavor && (
                  <Box sx={{ border: 2, borderColor: 'divider', borderRadius: 1, p: 1.5, bgcolor: 'action.hover' }}>
                    <Typography sx={{ fontSize: '1.35rem' }}>{flavor}</Typography>
                  </Box>
                )}
                <Stack direction="row" spacing={4}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Height</Typography>
                    <Typography >{(pokemon.height / 10).toFixed(1)} m</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Weight</Typography>
                    <Typography >{(pokemon.weight / 10).toFixed(1)} kg</Typography>
                  </Box>
                </Stack>
                <Box>
                  <Typography variant="h6" component="h2" gutterBottom>Abilities</Typography>
                  <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {pokemon.abilities.map((a) => (
                      <Chip
                        key={a.name}
                        label={`${formatName(a.name)}${a.hidden ? ' (hidden)' : ''}`}
                        variant={a.hidden ? 'outlined' : 'filled'}
                      />
                    ))}
                  </Stack>
                </Box>
                <Box>
                  <Typography variant="h6" component="h2" gutterBottom>Base stats</Typography>
                  <StatBars stats={pokemon.stats} />
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>Type matchups (when defending)</Typography>
              <Stack spacing={1.5}>
                <MatchupRow label="Weak to" items={weak} />
                <MatchupRow label="Resists" items={resist} />
                <MatchupRow label="Immune to" items={immune} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>Evolution</Typography>
              {evo.loading && <CircularProgress size={28} />}
              {evo.error && <Alert severity="warning">Evolution data could not be loaded.</Alert>}
              {evo.data && <EvolutionChain stages={evo.data.stages} currentSpecies={species.name} />}
              {varieties.length > 1 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>Forms</Typography>
                  <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {varieties.map((v) => (
                      <Chip
                        key={v.pokemon.name}
                        label={formatName(v.pokemon.name)}
                        component={RouterLink}
                        to={`/pokemon/${v.pokemon.name}`}
                        clickable
                        color={v.pokemon.name === pokemon.name ? 'primary' : 'default'}
                      />
                    ))}
                  </Stack>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {zoomOpen && <ZoomDialog open={zoomOpen} onClose={() => setZoomOpen(false)} pokemon={pokemon} />}
    </Stack>
  )
}

function MatchupRow({ label, items }) {
  return (
    <Box>
      <Typography variant="subtitle2" color="text.secondary">{label}</Typography>
      {items.length === 0 ? (
        <Typography variant="body2">None</Typography>
      ) : (
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.5, mt: 0.5 }}>
          {items.map(({ type, x }) => (
            <TypeChip key={type} type={type} label={`${formatName(type)} ×${x}`} />
          ))}
        </Stack>
      )}
    </Box>
  )
}

export default DetailPage
