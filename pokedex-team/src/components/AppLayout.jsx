import { useState } from 'react'
import { NavLink, Outlet, Link as RouterLink } from 'react-router'
import {
  AppBar, Badge, Box, Button, Container, Drawer, IconButton, List, ListItem,
  ListItemButton, ListItemIcon, ListItemText, Toolbar, Tooltip, Typography,
} from '@mui/material'
import { useColorScheme } from '@mui/material/styles'
import MenuIcon from '@mui/icons-material/Menu'
import CatchingPokemonIcon from '@mui/icons-material/CatchingPokemon'
import GroupsIcon from '@mui/icons-material/Groups'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { useTeam, MAX_TEAM_SIZE } from '../context/TeamContext'

function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { team } = useTeam()
  const { mode, systemMode, setMode } = useColorScheme()
  const currentMode = mode === 'system' ? systemMode : mode
  const isDark = currentMode === 'dark'

  const navItems = [
    { to: '/', label: 'Pokédex', icon: <CatchingPokemonIcon />, end: true },
    {
      to: '/team',
      label: `My team (${team.length}/${MAX_TEAM_SIZE})`,
      icon: (
        <Badge badgeContent={team.length} color="secondary">
          <GroupsIcon />
        </Badge>
      ),
    },
  ]

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky">
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Open navigation menu"
            onClick={() => setDrawerOpen(true)}
            sx={{ mr: 1, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <CatchingPokemonIcon sx={{ mr: 1 }} />
          <Typography
            variant="h6"
            component={RouterLink}
            noWrap
            to="/"
            sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none', fontSize: { xs: '0.6rem', sm: '0.8rem' }, textShadow: '2px 2px 0 rgba(0,0,0,0.35)' }}
          >
            POKéDEX TEAM BUILDER
          </Typography>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, mr: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.end}
                color="inherit"
                startIcon={item.icon}
                sx={{ border: '3px solid transparent', '&.active': { bgcolor: 'rgba(0,0,0,0.2)', borderColor: 'rgba(0,0,0,0.35)' } }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
          <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
            <IconButton
              color="inherit"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => setMode(isDark ? 'light' : 'dark')}
            >
              {isDark ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260 }} role="presentation">
          <Typography variant="h6" sx={{ p: 2 }}>
            Menu
          </Typography>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.to} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.to}
                  end={item.end}
                  onClick={() => setDrawerOpen(false)}
                  sx={{ '&.active': { bgcolor: 'action.selected' } }}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Container component="main" maxWidth="lg" sx={{ py: { xs: 2, md: 4 }, flexGrow: 1 }}>
        <Outlet />
      </Container>

      <Box component="footer" sx={{ py: 2, textAlign: 'center', color: '#E8F0F0', textShadow: '1px 1px 0 rgba(0,0,0,0.5)' }}>
        <Typography variant="caption">
          Data from PokéAPI (pokeapi.co). Pokémon and Pokémon names are trademarks of Nintendo.
        </Typography>
      </Box>
    </Box>
  )
}

export default AppLayout
