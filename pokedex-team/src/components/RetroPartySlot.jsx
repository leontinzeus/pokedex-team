import { useState } from 'react'
import { Link as RouterLink } from 'react-router'
import {
  Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, List, ListItemButton,
  ListItemIcon, ListItemText, Stack, Tooltip, Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import DeleteIcon from '@mui/icons-material/Delete'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import { getPokemon } from '../api/pokeapi'
import { getEvolutionInfo } from '../api/evolution'
import { useTeam } from '../context/TeamContext'
import { formatName, statAtLevel } from '../utils/format'
import PokemonImage from './PokemonImage'
import TypeChip from './TypeChip'
import HpBar from './HpBar'
import { retro } from './retroStyles'
import BallPicker from './BallPicker'

function RetroPartySlot({ member, index }) {
  const { removeMember, evolveMember, setLevel, notify } = useTeam()
  const [choices, setChoices] = useState(null) // evolution options when there is more than one
  const [busy, setBusy] = useState(false)
  const maxHp = statAtLevel('hp', member.stats.hp, member.level)

  const evolveTo = async (option) => {
    setBusy(true)
    try {
      const evolved = await getPokemon(option.id)
      evolveMember(member.uid, evolved)
    } catch {
      notify('Evolution failed. Please try again.', 'error')
    } finally {
      setBusy(false)
      setChoices(null)
    }
  }

  const handleEvolve = async () => {
    setBusy(true)
    try {
      const { next } = await getEvolutionInfo(member.speciesUrl)
      if (next.length === 0) {
        notify(`${formatName(member.name)} is already at its final form.`, 'info')
        setBusy(false)
      } else if (next.length === 1) {
        await evolveTo(next[0])
      } else {
        setChoices(next)
        setBusy(false)
      }
    } catch {
      notify('Could not load evolution data.', 'error')
      setBusy(false)
    }
  }

  return (
    <Box sx={{ ...retro.box, ...(index === 0 ? retro.activeBox : {}), position: 'relative', p: 1.25, pt: 2, height: '100%' }}>
      <Box sx={{ position: 'absolute', top: -18, left: -14, zIndex: 1 }}>
        <BallPicker member={member} />
      </Box>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Box sx={{ width: 72, height: 72, flexShrink: 0, display: 'grid', placeItems: 'center' }}>
          <PokemonImage id={member.id} src={member.sprite} alt={formatName(member.name)} size={72} pixelated />
        </Box>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography sx={{ ...retro.pixelText, fontSize: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {formatName(member.name).toUpperCase()}
          </Typography>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', my: 0.5 }}>
            <Typography sx={{ ...retro.pixelText, fontSize: 9 }}>Lv{member.level}</Typography>
            <Stack direction="row">
              <IconButton
                size="small"
                aria-label={`Lower ${formatName(member.name)}'s level`}
                onClick={() => setLevel(member.uid, member.level - 1)}
                disabled={member.level <= 1}
                sx={{ color: '#383838', p: 0.25 }}
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                aria-label={`Raise ${formatName(member.name)}'s level`}
                onClick={() => setLevel(member.uid, member.level + 1)}
                disabled={member.level >= 100}
                sx={{ color: '#383838', p: 0.25 }}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>
          <HpBar value={maxHp} max={maxHp} />
          <Typography sx={{ ...retro.pixelText, fontSize: 9, textAlign: 'right', mt: 0.5 }}>
            {maxHp}/{maxHp}
          </Typography>
        </Box>
      </Stack>
      <Stack direction="row" sx={{ mt: 1, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 0.5 }}>
        <Stack direction="row" spacing={0.5}>
          {member.types.map((t) => (
            <TypeChip key={t} type={t} sx={{ height: 22 }} />
          ))}
        </Stack>
        <Stack direction="row">
          <Tooltip title="Evolve">
            <span>
              <IconButton
                size="small"
                aria-label={`Evolve ${formatName(member.name)}`}
                onClick={handleEvolve}
                disabled={busy}
                sx={{ color: '#B8860B' }}
              >
                <AutoAwesomeIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="View profile">
            <IconButton
              size="small"
              aria-label={`View ${formatName(member.name)}'s profile`}
              component={RouterLink}
              to={`/pokemon/${member.name}`}
              sx={{ color: '#30608C' }}
            >
              <InfoOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Remove from team">
            <IconButton
              size="small"
              aria-label={`Remove ${formatName(member.name)} from team`}
              onClick={() => removeMember(member.uid)}
              sx={{ color: '#C03028' }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      <Dialog open={Boolean(choices)} onClose={() => setChoices(null)}>
        <DialogTitle>What should {formatName(member.name)} evolve into?</DialogTitle>
        <DialogContent>
          <List>
            {choices?.map((option) => (
              <ListItemButton key={option.name} onClick={() => evolveTo(option)} disabled={busy}>
                <ListItemIcon>
                  <PokemonImage id={option.id} alt="" size={48} />
                </ListItemIcon>
                <ListItemText primary={formatName(option.name)} secondary={option.how} sx={{ ml: 1 }} />
              </ListItemButton>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setChoices(null)}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export function EmptySlot() {
  return (
    <Box
      sx={{
        ...retro.box,
        bgcolor: 'rgba(248,248,248,0.25)',
        borderStyle: 'dashed',
        boxShadow: 'none',
        height: '100%',
        minHeight: 140,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <Typography sx={{ ...retro.pixelText, fontSize: 10, color: '#F8F8F8' }}>- EMPTY -</Typography>
    </Box>
  )
}

export default RetroPartySlot
