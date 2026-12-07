import { Link as RouterLink } from 'react-router'
import { Button, Stack, Typography } from '@mui/material'

function NotFoundPage() {
  return (
    <Stack spacing={2} sx={{ alignItems: 'center', py: 8 }}>
      <Typography variant="h4" component="h1" sx={{ color: '#F8F8F8', textShadow: '3px 3px 0 rgba(0,0,0,0.5)', textAlign: 'center' }}>
        A wild 404 appeared!
      </Typography>
      <Typography sx={{ color: '#F8F8F8' }}>This page does not exist.</Typography>
      <Button variant="contained" component={RouterLink} to="/">
        Back to the Pokédex
      </Button>
    </Stack>
  )
}

export default NotFoundPage
