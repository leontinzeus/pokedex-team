import { useState } from 'react'
import { Box, ButtonBase, IconButton, Popover, Tooltip, Typography } from '@mui/material'
import { ballForMember, ballsFor } from '../data/balls'
import { useTeam } from '../context/TeamContext'
import { formatName } from '../utils/format'
import PokeBallIcon from './PokeBallIcon'
import { retro } from './retroStyles'

// The ball in the corner of a team card. Click it to choose another ball.
function BallPicker({ member }) {
  const { setBall } = useTeam()
  const [anchor, setAnchor] = useState(null)
  const current = ballForMember(member)
  const options = ballsFor(member.name)
  const name = formatName(member.name)

  return (
    <>
      <Tooltip title={`${current.label} (click to change)`}>
        <IconButton
          aria-label={`${name} is in a ${current.label}. Change ball`}
          onClick={(event) => setAnchor(event.currentTarget)}
          sx={{ p: 0, transition: 'transform 0.2s', '&:hover': { transform: 'rotate(-20deg) scale(1.1)' } }}
        >
          <PokeBallIcon ball={current} size={44} />
        </IconButton>
      </Tooltip>
      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Box sx={{ p: 1.5, maxWidth: 300 }}>
          <Typography sx={{ ...retro.pixelText, fontSize: 9, mb: 1 }}>CHOOSE A BALL</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0.5 }}>
            {options.map((ball) => {
              const selected = ball.id === current.id
              return (
                <Tooltip key={ball.id} title={ball.only ? `${ball.label} (only for ${name}'s family)` : ball.label}>
                  <ButtonBase
                    aria-label={ball.label}
                    aria-pressed={selected}
                    onClick={() => {
                      setBall(member.uid, ball.id)
                      setAnchor(null)
                    }}
                    sx={{
                      p: 0.5,
                      borderRadius: 2,
                      border: 2,
                      borderColor: selected ? 'primary.main' : ball.only ? '#F8C030' : 'transparent',
                      bgcolor: ball.only ? 'rgba(248,192,48,0.15)' : 'transparent',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <PokeBallIcon ball={ball} size={40} />
                  </ButtonBase>
                </Tooltip>
              )
            })}
          </Box>
          {options[0].only && (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
              The gold-framed ball is exclusive to this Pokémon.
            </Typography>
          )}
        </Box>
      </Popover>
    </>
  )
}

export default BallPicker
