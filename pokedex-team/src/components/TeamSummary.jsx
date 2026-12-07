import { Box, Grid, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'
import { ALL_TYPES, coverage, effectiveness } from '../data/types'
import { STAT_KEYS, STAT_LABELS, baseStatTotal, formatName, statAtLevel } from '../utils/format'
import TypeChip from './TypeChip'
import HpBar from './HpBar'
import { retro } from './retroStyles'

const cellSx = { ...retro.pixelText, fontSize: 9, color: '#383838', borderColor: '#C8C8C0', py: 0.75, px: 1 }

function Panel({ title, children }) {
  return (
    <Box sx={{ ...retro.box, p: 1.5, height: '100%' }}>
      <Typography component="h3" sx={{ ...retro.pixelText, fontSize: 11, mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  )
}

function TeamSummary({ team }) {
  const size = team.length
  const average = (values) => Math.round(values.reduce((a, b) => a + b, 0) / size)

  // Type counts
  const typeCounts = {}
  team.forEach((m) => m.types.forEach((t) => (typeCounts[t] = (typeCounts[t] || 0) + 1)))
  const sortedTypes = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])

  // Stats: totals and averages of base stats and of stats at each member's level
  const statRows = STAT_KEYS.map((key) => {
    const base = team.map((m) => m.stats[key])
    const atLevel = team.map((m) => statAtLevel(key, m.stats[key], m.level))
    return {
      key,
      baseTotal: base.reduce((a, b) => a + b, 0),
      baseAvg: average(base),
      levelTotal: atLevel.reduce((a, b) => a + b, 0),
      levelAvg: average(atLevel),
    }
  })
  const avgBst = average(team.map((m) => baseStatTotal(m.stats)))
  const avgLevel = average(team.map((m) => m.level))
  const totalHp = statRows[0].levelTotal

  // Strengths and weaknesses
  const defense = ALL_TYPES.map((attack) => {
    const values = team.map((m) => effectiveness(attack, m.types))
    return {
      type: attack,
      weak: values.filter((x) => x > 1).length,
      resist: values.filter((x) => x < 1).length,
    }
  })
  const bigWeaknesses = defense.filter((d) => d.weak - d.resist >= 2).sort((a, b) => b.weak - a.weak)
  const teamTypes = Object.keys(typeCounts)
  const hitsHard = coverage(teamTypes)
  const notCovered = ALL_TYPES.filter((t) => !hitsHard.includes(t))

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 5 }}>
        <Stack spacing={2} sx={{ height: '100%' }}>
          <Panel title="TEAM">
            <Stack spacing={1}>
              <Typography sx={{ ...retro.pixelText, fontSize: 9 }}>
                MEMBERS {size}/6 · AVG Lv{avgLevel}
              </Typography>
              <Typography sx={{ ...retro.pixelText, fontSize: 9 }}>AVG BASE TOTAL {avgBst}</Typography>
              <Box>
                <Typography sx={{ ...retro.pixelText, fontSize: 9, mb: 0.5 }}>TEAM HP {totalHp}</Typography>
                <HpBar value={totalHp} max={totalHp} />
              </Box>
            </Stack>
          </Panel>
          <Panel title="TYPES">
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75 }}>
              {sortedTypes.map(([type, count]) => (
                <TypeChip key={type} type={type} label={`${formatName(type)} ×${count}`} />
              ))}
            </Stack>
          </Panel>
        </Stack>
      </Grid>

      <Grid size={{ xs: 12, md: 7 }}>
        <Panel title="STATS">
          <Box sx={{ overflowX: 'auto' }}>
            <Table size="small" aria-label="Team stats">
              <TableHead>
                <TableRow>
                  <TableCell sx={cellSx}>STAT</TableCell>
                  <TableCell sx={cellSx} align="right">BASE AVG</TableCell>
                  <TableCell sx={cellSx} align="right">BASE SUM</TableCell>
                  <TableCell sx={cellSx} align="right">AT Lv AVG</TableCell>
                  <TableCell sx={cellSx} align="right">AT Lv SUM</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {statRows.map((row) => (
                  <TableRow key={row.key}>
                    <TableCell sx={cellSx}>{STAT_LABELS[row.key].toUpperCase()}</TableCell>
                    <TableCell sx={cellSx} align="right">{row.baseAvg}</TableCell>
                    <TableCell sx={cellSx} align="right">{row.baseTotal}</TableCell>
                    <TableCell sx={cellSx} align="right">{row.levelAvg}</TableCell>
                    <TableCell sx={cellSx} align="right">{row.levelTotal}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
          <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#686868' }}>
            “At Lv” uses the game formula with perfect IVs, no EVs and a neutral nature.
          </Typography>
        </Panel>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Panel title="STRENGTHS & WEAKNESSES">
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={{ ...retro.pixelText, fontSize: 9, mb: 1 }}>SUPER EFFECTIVE AGAINST</Typography>
              <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.5 }}>
                {hitsHard.map((t) => <TypeChip key={t} type={t} />)}
              </Stack>
              {notCovered.length > 0 && (
                <>
                  <Typography sx={{ ...retro.pixelText, fontSize: 9, mt: 2, mb: 1 }}>NO SUPER EFFECTIVE TYPE FOR</Typography>
                  <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.5 }}>
                    {notCovered.map((t) => <TypeChip key={t} type={t} sx={{ opacity: 0.7 }} />)}
                  </Stack>
                </>
              )}
              <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#686868' }}>
                Based on the team's own types (same-type attacks), not on actual moves.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={{ ...retro.pixelText, fontSize: 9, mb: 1 }}>WATCH OUT FOR</Typography>
              {bigWeaknesses.length === 0 ? (
                <Typography variant="body2">No shared weakness. Nicely balanced!</Typography>
              ) : (
                <Stack spacing={0.75}>
                  {bigWeaknesses.map((d) => (
                    <Stack key={d.type} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <TypeChip type={d.type} sx={{ minWidth: 80 }} />
                      <Typography variant="body2">
                        {d.weak} weak, {d.resist} resist
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              )}
            </Grid>
          </Grid>
        </Panel>
      </Grid>
    </Grid>
  )
}

export default TeamSummary
