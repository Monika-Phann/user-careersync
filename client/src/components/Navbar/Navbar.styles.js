import { styled } from '@mui/material/styles'
import { AppBar, Toolbar, Box, IconButton } from '@mui/material'
import { Link } from 'react-router-dom'

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: theme.palette.primary.main,
  color: '#fff',
  padding: '12px 0',
  boxShadow: 'none',
}))

export const StyledToolbar = styled(Toolbar)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '14px',
  maxWidth: 1200,
  width: '100%',
  margin: '0 auto',
  padding: '0 20px',
  flexWrap: 'wrap',
  '@media (max-width: 900px)': {
    justifyContent: 'center',
  },
})

export const BrandLink = styled(Link)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontWeight: 800,
  letterSpacing: '0.5px',
  textDecoration: 'none',
  color: 'inherit',
})

export const NavLinks = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '18px',
  '@media (max-width: 900px)': {
    order: 3,
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
  },
})

export const NavLink = styled(Link)(({ active }) => ({
  color: active === 'true' ? '#fff' : '#dce7ff',
  fontWeight: 600,
  textDecoration: 'none',
  fontSize: '14px',
  transition: 'color 0.2s',
  '&:hover': {
    color: '#fff',
  },
}))

export const NavActions = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
})

export const CircleIconButton = styled(IconButton)(({ theme }) => ({
  height: 36,
  width: 36,
  borderRadius: '50%',
  background: theme.palette.primary.light,
  border: '1px solid rgba(255, 255, 255, 0.15)',
  color: '#fff',
  '&:hover': {
    background: '#1e3a5f',
  },
  fontSize: '18px',
}))

export const FlagButton = styled(CircleIconButton)({
  fontSize: '18px',
  '& .MuiSvgIcon-root': {
    filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2))',
  },
})

