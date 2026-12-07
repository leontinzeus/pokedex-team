import { Box, Stack, Typography } from '@mui/material'

// Page title shown in a game-style text box, with optional buttons on the right.
function PageHeader({ title, subtitle, actions }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      sx={(theme) => ({
        justifyContent: 'space-between',
        alignItems: { sm: 'center' },
        gap: 2,
        p: { xs: 2, md: 2.5 },
        bgcolor: 'background.paper',
        border: `4px solid ${theme.vars.palette.retro.ink}`,
        borderRadius: 2,
        boxShadow: `inset 0 0 0 3px ${theme.vars.palette.retro.inset}, 4px 4px 0 rgba(0,0,0,0.35)`,
      })}
    >
      <Box>
        <Typography variant="h4" component="h1" sx={{ mb: 1 }}>
          {title}
        </Typography>
        {subtitle && <Typography color="text.secondary">{subtitle}</Typography>}
      </Box>
      {actions}
    </Stack>
  )
}

export default PageHeader
