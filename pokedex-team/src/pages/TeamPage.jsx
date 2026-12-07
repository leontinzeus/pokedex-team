import { useState } from 'react'
import { Link as RouterLink } from 'react-router'
import {
  Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Grid, Stack,
  Typography,
} from '@mui/material'
import CatchingPokemonIcon from '@mui/icons-material/CatchingPokemon'
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep'
import { MAX_TEAM_SIZE, useTeam } from '../context/TeamContext'
import RetroPartySlot, { EmptySlot } from '../components/RetroPartySlot'
import TeamSummary from '../components/TeamSummary'
import { retro } from '../components/retroStyles'
import PageHeader from '../components/PageHeader'

function TeamPage() {
  const { team, clearTeam } = useTeam()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const emptySlots = MAX_TEAM_SIZE - team.length

  return (
    <Stack spacing={3}>
      <PageHeader
        title="MY TEAM"
        subtitle={`${team.length}/${MAX_TEAM_SIZE} Pokémon. Click a ball to change it, ✨ to evolve, and +/− to change the level.`}
        actions={
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Button variant="contained" startIcon={<CatchingPokemonIcon />} component={RouterLink} to="/">
            Find Pokémon
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteSweepIcon />}
            disabled={team.length === 0}
            onClick={() => setConfirmOpen(true)}
          >
            Clear team
          </Button>
        </Stack>
        }
      />

      <Box sx={retro.screen}>
        <Typography component="h2" sx={{ ...retro.pixelText, color: '#F8F8F8', fontSize: 12, mb: 2, textShadow: '2px 2px 0 #1B2A3A' }}>
          POKéMON PARTY
        </Typography>
        <Grid container columnSpacing={1.5} rowSpacing={3} sx={{ pt: 1 }}>
          {team.map((member, index) => (
            <Grid key={member.uid} size={{ xs: 12, sm: 6, md: 4 }}>
              <RetroPartySlot member={member} index={index} />
            </Grid>
          ))}
          {Array.from({ length: emptySlots }, (_, i) => (
            <Grid key={`empty-${i}`} size={{ xs: 12, sm: 6, md: 4 }}>
              <EmptySlot />
            </Grid>
          ))}
        </Grid>
      </Box>

      {team.length > 0 ? (
        <Box sx={retro.screen}>
          <Typography component="h2" sx={{ ...retro.pixelText, color: '#F8F8F8', fontSize: 12, mb: 2, textShadow: '2px 2px 0 #1B2A3A' }}>
            TEAM SUMMARY
          </Typography>
          <TeamSummary team={team} />
        </Box>
      ) : (
        <Typography sx={{ textAlign: 'center', color: '#F8F8F8', textShadow: '2px 2px 0 rgba(0,0,0,0.5)' }}>
          Your team is empty. Add Pokémon from the Pokédex to see the team summary.
        </Typography>
      )}

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Clear your team?</DialogTitle>
        <DialogContent>
          <DialogContentText>All {team.length} Pokémon will be removed from your team.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              clearTeam()
              setConfirmOpen(false)
            }}
          >
            Clear team
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}

export default TeamPage
