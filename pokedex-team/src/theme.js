import { createTheme } from '@mui/material/styles'

// Retro handheld-game look for the whole site.
// Headings, names, buttons and labels use the blocky "Press Start 2P" font;
// longer text uses "VT323", a pixel font that stays easy to read.
// Official artwork is never pixelated: only the small in-game sprites are.
export const PIXEL_FONT = '"Press Start 2P", monospace'
export const READING_FONT = '"VT323", monospace'

const INK = '#2A2A2A' // the dark outline used on every box
const pixel = { fontFamily: PIXEL_FONT, fontWeight: 400, letterSpacing: 0, textTransform: 'none' }
const hardShadow = '4px 4px 0 rgba(0,0,0,0.35)'

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#E3350D' },
        secondary: { main: '#30A7D7' },
        background: { default: '#2F7F7B', paper: '#F8F8F8' },
        text: { primary: '#383838', secondary: '#686868' },
        divider: '#C8C8C0',
        retro: { ink: INK, inset: '#D0D0C8', page: 'linear-gradient(180deg, #2F7F7B 0%, #1E5E8A 100%)' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#FF5A36' },
        secondary: { main: '#5BC2EA' },
        background: { default: '#141C2E', paper: '#262C40' },
        text: { primary: '#F0F0E8', secondary: '#B0B4C4' },
        divider: '#454B63',
        retro: { ink: '#0A0D16', inset: '#3A4058', page: 'linear-gradient(180deg, #1B2440 0%, #0E1424 100%)' },
      },
    },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: READING_FONT,
    fontSize: 18, // VT323 is small, so the base size is larger than usual
    h1: { ...pixel, fontSize: '2rem', lineHeight: 1.4 },
    h2: { ...pixel, fontSize: '1.6rem', lineHeight: 1.4 },
    h3: { ...pixel, fontSize: '1.4rem', lineHeight: 1.5 },
    h4: { ...pixel, fontSize: '1.2rem', lineHeight: 1.5 },
    h5: { ...pixel, fontSize: '0.9rem', lineHeight: 1.6 },
    h6: { ...pixel, fontSize: '0.75rem', lineHeight: 1.6 },
    subtitle1: { ...pixel, fontSize: '0.65rem', lineHeight: 1.8 },
    subtitle2: { ...pixel, fontSize: '0.6rem', lineHeight: 1.8 },
    button: { ...pixel, fontSize: '0.6rem', lineHeight: 1.8 },
    overline: { ...pixel, fontSize: '0.55rem' },
    body1: { fontSize: '1.25rem', lineHeight: 1.3 },
    body2: { fontSize: '1.1rem', lineHeight: 1.3 },
    caption: { fontSize: '1rem', lineHeight: 1.3 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        body: {
          backgroundImage: theme.vars.palette.retro.page,
          backgroundColor: theme.vars.palette.background.default,
          minHeight: '100vh',
        },
        // keep sprites crisp everywhere they appear in their original small size
        '.pixelated': { imageRendering: 'pixelated' },
      }),
    },
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }) => ({ backgroundImage: 'none', color: theme.vars.palette.text.primary }),
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({
          border: `3px solid ${theme.vars.palette.retro.ink}`,
          borderRadius: 8,
          boxShadow: `inset 0 0 0 2px ${theme.vars.palette.retro.inset}, ${hardShadow}`,
          transition: 'transform 0.1s',
        }),
      },
    },
    MuiCardActionArea: {
      styleOverrides: { root: { '&:hover': { transform: 'translate(-1px,-1px)' } } },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({ borderBottom: `4px solid ${theme.vars.palette.retro.ink}`, boxShadow: '0 4px 0 rgba(0,0,0,0.25)' }),
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 6, padding: '8px 14px' },
        sizeSmall: { fontSize: '0.5rem', padding: '6px 8px' },
        sizeLarge: { fontSize: '0.75rem', padding: '12px 18px' },
        contained: ({ theme }) => ({
          border: `3px solid ${theme.vars.palette.retro.ink}`,
          boxShadow: '3px 3px 0 rgba(0,0,0,0.35)',
          '&:active': { transform: 'translate(2px,2px)', boxShadow: '1px 1px 0 rgba(0,0,0,0.35)' },
        }),
        outlined: ({ theme }) => ({
          border: `3px solid ${theme.vars.palette.retro.ink}`,
          backgroundColor: theme.vars.palette.background.paper,
          boxShadow: '3px 3px 0 rgba(0,0,0,0.35)',
          '&:hover': { borderWidth: 3 },
          '&:active': { transform: 'translate(2px,2px)', boxShadow: '1px 1px 0 rgba(0,0,0,0.35)' },
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { ...pixel, fontSize: '0.55rem', borderRadius: 4, height: 24 },
        label: { paddingTop: 2 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.vars.palette.background.paper,
          fontSize: '1.3rem',
          boxShadow: '3px 3px 0 rgba(0,0,0,0.35)',
          '& .MuiOutlinedInput-notchedOutline': { borderWidth: 3, borderColor: theme.vars.palette.retro.ink },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: theme.vars.palette.retro.ink },
          // the gap in the border must match the pixel-font label
          // the label sits on its own little tab, so the border needs no gap
          '& .MuiOutlinedInput-notchedOutline legend': { maxWidth: 0 },
        }),
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { ...pixel, fontSize: '0.6rem', lineHeight: 1.4 },
        outlined: ({ theme }) => ({
          transform: 'translate(14px, 22px)',
          '&.MuiInputLabel-shrink': {
            transform: 'translate(10px, -10px)',
            fontSize: '0.5rem',
            padding: '2px 6px',
            backgroundColor: theme.vars.palette.background.paper,
            border: `2px solid ${theme.vars.palette.retro.ink}`,
            borderRadius: 4,
            color: theme.vars.palette.text.primary,
          },
          '&.MuiInputLabel-shrink.Mui-focused': { color: theme.vars.palette.primary.main },
        }),
      },
    },
    MuiFormControlLabel: {
      styleOverrides: { label: { ...pixel, fontSize: '0.6rem', color: '#F8F8F8', textShadow: '2px 2px 0 rgba(0,0,0,0.5)' } },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 10, borderRadius: 2, backgroundColor: '#484848', border: '2px solid #484848' },
        bar: { borderRadius: 1 },
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...pixel,
          fontSize: '0.6rem',
          backgroundColor: theme.vars.palette.background.paper,
          border: `3px solid ${theme.vars.palette.retro.ink}`,
          borderRadius: 6,
          boxShadow: '2px 2px 0 rgba(0,0,0,0.35)',
          '&.Mui-selected': { color: '#fff' },
        }),
        ellipsis: { border: 0, boxShadow: 'none', backgroundColor: 'transparent', color: '#F8F8F8' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }) => ({
          border: `4px solid ${theme.vars.palette.retro.ink}`,
          boxShadow: `inset 0 0 0 3px ${theme.vars.palette.retro.inset}, 6px 6px 0 rgba(0,0,0,0.4)`,
        }),
      },
    },
    MuiDialogTitle: { styleOverrides: { root: { ...pixel, fontSize: '0.8rem', lineHeight: 1.8 } } },
    MuiPopover: {
      styleOverrides: {
        paper: ({ theme }) => ({ border: `3px solid ${theme.vars.palette.retro.ink}`, boxShadow: hardShadow }),
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: ({ theme }) => ({ border: `3px solid ${theme.vars.palette.retro.ink}`, boxShadow: hardShadow }),
      },
    },
    MuiMenuItem: { styleOverrides: { root: { fontSize: '1.25rem' } } },
    MuiDrawer: {
      styleOverrides: { paper: ({ theme }) => ({ borderRight: `4px solid ${theme.vars.palette.retro.ink}` }) },
    },
    MuiListItemText: { styleOverrides: { primary: { ...pixel, fontSize: '0.65rem', lineHeight: 1.8 } } },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          border: `3px solid ${theme.vars.palette.retro.ink}`,
          boxShadow: hardShadow,
          fontSize: '1.2rem',
          alignItems: 'center',
        }),
      },
    },
    MuiTooltip: {
      styleOverrides: { tooltip: { ...pixel, fontSize: '0.5rem', lineHeight: 1.8, backgroundColor: '#383838', border: '2px solid #F8F8F8' } },
    },
    MuiToggleButton: { styleOverrides: { root: { ...pixel, fontSize: '0.55rem' } } },
    MuiSkeleton: { styleOverrides: { root: { backgroundColor: 'rgba(255,255,255,0.25)' } } },
    MuiTableCell: { styleOverrides: { root: { fontSize: '1.1rem' } } },
  },
})

export default theme
