import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { Alert, Snackbar } from '@mui/material'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { formatName } from '../utils/format'

export const MAX_TEAM_SIZE = 6
const DEFAULT_LEVEL = 50 // guess: a common "standard" level; can be changed per member

const TeamContext = createContext(null)

const newUid = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`

// Only the fields the team screens need are stored (and saved to localStorage).
const toMember = (pokemon, extra = {}) => ({
  uid: newUid(),
  id: pokemon.id,
  name: pokemon.name,
  types: pokemon.types,
  stats: pokemon.stats,
  sprite: pokemon.sprite,
  artwork: pokemon.artwork,
  speciesUrl: pokemon.speciesUrl,
  level: DEFAULT_LEVEL,
  ...extra,
})

export function TeamProvider({ children }) {
  const [team, setTeam] = useLocalStorage('pokedex-team', [])
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' })

  const notify = useCallback((message, severity = 'success') => {
    setToast({ open: true, message, severity })
  }, [])

  const addMember = useCallback(
    (pokemon) => {
      if (team.length >= MAX_TEAM_SIZE) {
        notify(`Your team is full (${MAX_TEAM_SIZE}/${MAX_TEAM_SIZE}). Remove a Pokémon first.`, 'warning')
        return false
      }
      setTeam((current) => [...current, toMember(pokemon)])
      notify(`${formatName(pokemon.name)} joined your team!`)
      return true
    },
    [team.length, setTeam, notify],
  )

  const removeMember = useCallback(
    (uid) => {
      const member = team.find((m) => m.uid === uid)
      setTeam((current) => current.filter((m) => m.uid !== uid))
      if (member) notify(`${formatName(member.name)} left your team.`, 'info')
    },
    [team, setTeam, notify],
  )

  // Replace a member with its evolved form, keeping its place and level.
  const evolveMember = useCallback(
    (uid, evolvedPokemon) => {
      const member = team.find((m) => m.uid === uid)
      setTeam((current) =>
        current.map((m) => (m.uid === uid ? toMember(evolvedPokemon, { uid: m.uid, level: m.level, ball: m.ball }) : m)),
      )
      if (member) notify(`${formatName(member.name)} evolved into ${formatName(evolvedPokemon.name)}!`)
    },
    [team, setTeam, notify],
  )

  const setLevel = useCallback(
    (uid, level) => {
      const safeLevel = Math.min(100, Math.max(1, level))
      setTeam((current) => current.map((m) => (m.uid === uid ? { ...m, level: safeLevel } : m)))
    },
    [setTeam],
  )

  const setBall = useCallback(
    (uid, ball) => {
      setTeam((current) => current.map((m) => (m.uid === uid ? { ...m, ball } : m)))
    },
    [setTeam],
  )

  const clearTeam = useCallback(() => {
    setTeam([])
    notify('Your team was cleared.', 'info')
  }, [setTeam, notify])

  const value = useMemo(
    () => ({
      team,
      isFull: team.length >= MAX_TEAM_SIZE,
      addMember,
      removeMember,
      evolveMember,
      setLevel,
      setBall,
      clearTeam,
      notify,
    }),
    [team, addMember, removeMember, evolveMember, setLevel, setBall, clearTeam, notify],
  )

  return (
    <TeamContext.Provider value={value}>
      {children}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={(_, reason) => reason !== 'clickaway' && setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          sx={{ width: '100%' }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </TeamContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTeam() {
  const context = useContext(TeamContext)
  if (!context) throw new Error('useTeam must be used inside <TeamProvider>')
  return context
}
