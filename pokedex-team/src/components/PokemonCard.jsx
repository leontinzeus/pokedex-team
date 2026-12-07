import { Link as RouterLink } from 'react-router'
import {
  Box, Button, Card, CardActionArea, CardActions, CardContent, Skeleton, Stack, Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { getPokemon } from '../api/pokeapi'
import { useAsync } from '../hooks/useAsync'
import { useTeam } from '../context/TeamContext'
import { formatId, formatName } from '../utils/format'
import { TYPE_COLORS } from '../data/types'
import PokemonImage from './PokemonImage'
import TypeChip from './TypeChip'

// Each card loads its own details, so only the cards on screen cause requests.
function PokemonCard({ name, id }) {
  const { data: pokemon, error } = useAsync(() => getPokemon(name), [name])
  const { addMember, isFull } = useTeam()
  const mainColor = pokemon ? TYPE_COLORS[pokemon.types[0]] : undefined

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea component={RouterLink} to={`/pokemon/${name}`} sx={{ flexGrow: 1 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            py: 1,
            background: mainColor
              ? `radial-gradient(circle, ${mainColor}55 0%, transparent 70%)`
              : 'transparent',
          }}
        >
          <PokemonImage id={id} alt={`Official artwork of ${formatName(name)}`} size={140} />
        </Box>
        <CardContent sx={{ pt: 1 }}>
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', lineHeight: 2 }}>
            {formatId(id)}
          </Typography>
          <Typography variant="h6" component="h2" sx={{ fontSize: '0.65rem', lineHeight: 1.6, mb: 1, minHeight: '2.1em', wordBreak: 'break-word' }}>
            {formatName(name)}
          </Typography>
          <Stack direction="row" sx={{ minHeight: 24, flexWrap: 'wrap', gap: 0.5 }}>
            {pokemon && pokemon.types.map((type) => <TypeChip key={type} type={type} />)}
            {!pokemon && !error && <Skeleton variant="rounded" width={110} height={24} />}
            {error && (
              <Typography variant="caption" color="error">
                Could not load types
              </Typography>
            )}
          </Stack>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button
          size="small"
          startIcon={<AddIcon />}
          disabled={!pokemon}
          onClick={() => addMember(pokemon)}
          aria-label={`Add ${formatName(name)} to your team`}
          color={isFull ? 'inherit' : 'primary'}
        >
          Add to team
        </Button>
      </CardActions>
    </Card>
  )
}

export default PokemonCard
