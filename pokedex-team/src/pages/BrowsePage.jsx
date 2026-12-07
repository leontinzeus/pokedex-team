import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import {
  Alert, Box, FormControl, FormControlLabel, Grid, InputAdornment, InputLabel, MenuItem,
  Pagination, Select, Skeleton, Stack, Switch, TextField, Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { getAllPokemon, getNamesByType } from '../api/pokeapi'
import { useAsync } from '../hooks/useAsync'
import { ALL_TYPES } from '../data/types'
import { formatName } from '../utils/format'
import PokemonCard from '../components/PokemonCard'
import PageHeader from '../components/PageHeader'

const PAGE_SIZE = 24
const FIRST_FORM_ID = 10000 // ids above this are alternate forms (Mega, Alolan, Gigantamax...)

function BrowsePage() {
  // Search, filters and page live in the URL, so "Back" from a profile
  // returns to the same page of results.
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const type = params.get('type') ?? ''
  const showForms = params.get('forms') === '1'
  const page = Number(params.get('page') ?? 1)

  const updateParams = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      if (value === '' || value === null || value === false) next.delete(key)
      else next.set(key, String(value))
    })
    setParams(next, { replace: true })
  }

  const all = useAsync(getAllPokemon, [])
  const typeNames = useAsync(() => (type ? getNamesByType(type) : Promise.resolve(null)), [type])

  const filtered = useMemo(() => {
    if (!all.data) return []
    const q = query.trim().toLowerCase().replace(/^#/, '')
    return all.data.filter((p) => {
      if (!showForms && p.id > FIRST_FORM_ID) return false
      if (typeNames.data && !typeNames.data.has(p.name)) return false
      if (!q) return true
      return p.name.includes(q.replace(/\s+/g, '-')) || String(p.id) === q.replace(/^0+/, '')
    })
  }, [all.data, query, showForms, typeNames.data])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <Stack spacing={3}>
      <PageHeader title="POKéDEX" subtitle="Browse every Pokémon, open a profile, and add up to six to your team." />

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ alignItems: { md: 'center' } }}>
        <TextField
          label="Search by name or number"
          value={query}
          onChange={(event) => updateParams({ q: event.target.value, page: '' })}
          sx={{ flexGrow: 1 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel id="type-filter-label">Type</InputLabel>
          <Select
            labelId="type-filter-label"
            label="Type"
            value={type}
            onChange={(event) => updateParams({ type: event.target.value, page: '' })}
          >
            <MenuItem value="">All types</MenuItem>
            {ALL_TYPES.map((t) => (
              <MenuItem key={t} value={t}>
                {formatName(t)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControlLabel
          control={
            <Switch checked={showForms} onChange={(event) => updateParams({ forms: event.target.checked ? '1' : '', page: '' })} />
          }
          label="Show alternate forms"
        />
      </Stack>

      {(all.error || typeNames.error) && (
        <Alert severity="error">
          Could not reach PokéAPI. Check your internet connection and reload the page.
        </Alert>
      )}

      {all.loading ? (
        <Grid container spacing={2}>
          {Array.from({ length: 12 }, (_, i) => (
            <Grid key={i} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
              <Skeleton variant="rounded" height={260} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <>
          <Typography variant="subtitle2" aria-live="polite" sx={{ color: '#F8F8F8', textShadow: '2px 2px 0 rgba(0,0,0,0.5)' }}>
            {filtered.length} Pokémon found
          </Typography>
          {filtered.length === 0 && !typeNames.loading && (
            <Alert severity="info">No Pokémon match “{query}”. Try another name or number.</Alert>
          )}
          <Grid container spacing={2}>
            {visible.map((p) => (
              <Grid key={p.name} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
                <PokemonCard name={p.name} id={p.id} />
              </Grid>
            ))}
          </Grid>
          {pageCount > 1 && (
            <Pagination
              count={pageCount}
              page={currentPage}
              onChange={(_, value) => {
                updateParams({ page: value === 1 ? '' : value })
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              color="primary"
              sx={{ alignSelf: 'center' }}
              siblingCount={1}
            />
          )}
        </>
      )}
    </Stack>
  )
}

export default BrowsePage
