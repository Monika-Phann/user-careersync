import { Link, useLocation } from 'react-router-dom'
import { MdNotificationsNone } from 'react-icons/md'
import { StyledAppBar, StyledToolbar, BrandLink, NavLinks, NavLink, NavActions, FlagButton, CircleIconButton } from './Navbar.styles'
import Button from '../UI/Button/Button'
import Logo from '../UI/Logo/Logo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/programs', label: 'Shadowing Program' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/register', label: 'Become Mentor' },
]

function Navbar() {
  const location = useLocation()

  return (
    <StyledAppBar position="static">
      <StyledToolbar>
        <BrandLink to="/" aria-label="CareerSync home">
          <Logo style={{ color: '#dce7ff' }} />
        </BrandLink>

        <NavLinks component="nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              active={location.pathname === link.to ? 'true' : undefined}
            >
              {link.label}
            </NavLink>
          ))}
        </NavLinks>

        <NavActions>
          <FlagButton title="United States" size="small">
            🇺🇸
          </FlagButton>
          <CircleIconButton title="Notifications" size="small">
            <MdNotificationsNone />
          </CircleIconButton>
          <Button to="/signin" variant="secondary">
            Sign In
          </Button>
        </NavActions>
      </StyledToolbar>
    </StyledAppBar>
  )
}

export default Navbar

