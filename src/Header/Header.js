import { Link, NavLink } from 'react-router'

const Header = () => {
  return ( 
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Studio Sunday home">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>Studio Sunday</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink end to="/" className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}>Home</NavLink>
        <NavLink to="/work" className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}>Work</NavLink>
        <NavLink to="/services" className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}>Services</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}>About</NavLink>
      </nav>
    </header>
  )
}

export default Header