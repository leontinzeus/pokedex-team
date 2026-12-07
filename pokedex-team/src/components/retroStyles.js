import { PIXEL_FONT } from '../theme'

// Colours inspired by the party screen of the handheld games.
export const retro = {
  screen: {
    background: 'linear-gradient(180deg, #3A6EA5 0%, #26467A 100%)',
    borderRadius: 3,
    border: '4px solid #1B2A3A',
    boxShadow: 'inset 0 0 0 3px #7FD3E0',
    p: { xs: 1.5, md: 2 },
  },
  box: {
    bgcolor: '#F8F8F8',
    color: '#383838',
    border: '3px solid #484848',
    borderRadius: 2,
    boxShadow: 'inset 0 0 0 2px #D0D0C8, 3px 3px 0 rgba(0,0,0,0.35)',
  },
  activeBox: {
    bgcolor: '#FFF8D0',
    borderColor: '#E86030',
  },
  pixelText: {
    fontFamily: PIXEL_FONT,
    lineHeight: 1.6,
    letterSpacing: 0,
  },
}

export const hpColor = (ratio) => (ratio > 0.5 ? '#38D068' : ratio > 0.2 ? '#F8C030' : '#F04838')
