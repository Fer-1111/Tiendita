import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

// Estilos del Header
const styles = {
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: 'rgba(255, 255, 255, 0.75)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.08)',
  },
  topBar: {
    background: 'linear-gradient(135deg, #7b2b28 0%, #a03934 100%)',
    color: 'white',
    padding: '0.5rem 0',
    fontSize: '0.9rem',
  },
  topBarContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
  },
  contactInfo: {
    display: 'flex',
    gap: '2rem',
  },
  contactSpan: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  socialLinks: {
    display: 'flex',
    gap: '1rem',
  },
  socialLink: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1.2rem',
    transition: 'transform 0.3s',
  },
  navbar: {
    padding: '1rem 0',
    background: 'transparent',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
  },
  navWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#7b2b28',
  },
  logoIcon: {
    fontSize: '2rem',
  },
  menuToggle: {
    display: 'none',
    flexDirection: 'column',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '0.5rem',
  },
  menuToggleBar: {
    width: '25px',
    height: '3px',
    margin: '3px 0',
    background: '#7b2b28',
    transition: 'all 0.3s',
    borderRadius: '2px',
  },
  navMenu: {
    display: 'flex',
    listStyle: 'none',
    gap: '2rem',
    alignItems: 'center',
    margin: 0,
    padding: 0,
  },
  navLink: {
    color: '#3A3A3A',
    textDecoration: 'none',
    fontWeight: 500,
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    transition: 'all 0.3s',
    position: 'relative',
    display: 'inline-block',
  },
  navLinkActive: {
    color: '#7b2b28',
    fontWeight: 600,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: '-5px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '30px',
    height: '3px',
    background: '#7b2b28',
    borderRadius: '2px',
  },
  ctaButton: {
    background: 'linear-gradient(135deg, #7b2b28 0%, #a03934 100%)',
    color: 'white',
    padding: '0.7rem 1.5rem',
    borderRadius: '50px',
    fontWeight: 600,
    boxShadow: '0 4px 15px rgba(123, 43, 40, 0.3)',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'all 0.3s',
  },
}

// Media queries para móvil
const mobileStyles = {
  navMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    flexDirection: 'column',
    background: 'white',
    padding: '1rem 0',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    maxHeight: '0',
    overflow: 'hidden',
    transition: 'max-height 0.3s ease',
  },
  navMenuActive: {
    maxHeight: '400px',
  },
  navLink: {
    width: '100%',
    textAlign: 'center',
    padding: '1rem',
  },
}

// Componente SocialLink con hover
const SocialLink = ({ href, label, children }) => {
  const [isHovered, setIsHovered] = useState(false)

  const linkStyle = {
    ...styles.socialLink,
    transform: isHovered ? 'scale(1.2)' : 'scale(1)',
  }

  return (
    <a 
      href={href} 
      aria-label={label}
      style={linkStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </a>
  )
}

// Componente NavLink con hover y active state
const NavLink = ({ to, children, onClick, isActive, isCTA = false }) => {
  const [isHovered, setIsHovered] = useState(false)

  const linkStyle = {
    ...(isCTA ? styles.ctaButton : styles.navLink),
    ...(isActive && !isCTA ? styles.navLinkActive : {}),
    ...(isHovered && !isCTA ? { color: '#7b2b28' } : {}),
    ...(isHovered && isCTA ? { 
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 20px rgba(123, 43, 40, 0.4)'
    } : {}),
  }

  return (
    <Link 
      to={to}
      style={linkStyle}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      {isActive && !isCTA && <span style={styles.activeIndicator}></span>}
    </Link>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const location = useLocation()

  // Detectar cambios de tamaño de ventana
  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
      if (window.innerWidth > 768) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isActive = (path) => location.pathname === path

  const menuToggleStyle = {
    ...styles.menuToggle,
    display: isMobile ? 'flex' : 'none',
  }

  const navMenuStyle = {
    ...styles.navMenu,
    ...(isMobile ? mobileStyles.navMenu : {}),
    ...(isMobile && menuOpen ? mobileStyles.navMenuActive : {}),
  }

  const topBarStyle = {
    ...styles.topBar,
    display: isMobile ? 'none' : 'block',
  }

  const getToggleBarStyle = (index) => {
    const baseStyle = styles.menuToggleBar
    
    if (!menuOpen) return baseStyle

    if (index === 0) {
      return { ...baseStyle, transform: 'rotate(45deg) translate(7px, 7px)' }
    } else if (index === 1) {
      return { ...baseStyle, opacity: 0 }
    } else {
      return { ...baseStyle, transform: 'rotate(-45deg) translate(7px, -7px)' }
    }
  }

  return (
    <header style={styles.header}>
      <div style={topBarStyle}>
        <div style={styles.topBarContent}>
          <div style={styles.contactInfo}>
            <span style={styles.contactSpan}>📞 +56 9 1234 5678</span>
            <span style={styles.contactSpan}>✉️ contacto@seguros.cl</span>
          </div>
          <div style={styles.socialLinks}>
            <SocialLink href="#" label="Facebook">📘</SocialLink>
            <SocialLink href="#" label="Instagram">📷</SocialLink>
            <SocialLink href="#" label="LinkedIn">💼</SocialLink>
          </div>
        </div>
      </div>

      <nav style={styles.navbar}>
        <div style={styles.container}>
          <div style={styles.navWrapper}>
            <Link to="/" style={styles.logo}>
              <span style={styles.logoIcon}>🛡️</span>
              <span>Seguros Premium</span>
            </Link>

            <button 
              style={menuToggleStyle}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span style={getToggleBarStyle(0)}></span>
              <span style={getToggleBarStyle(1)}></span>
              <span style={getToggleBarStyle(2)}></span>
            </button>

            <ul style={navMenuStyle}>
              <li>
                <NavLink 
                  to="/" 
                  isActive={isActive('/')}
                  onClick={() => setMenuOpen(false)}
                >
                  Inicio
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/sobre-nosotros" 
                  isActive={isActive('/sobre-nosotros')}
                  onClick={() => setMenuOpen(false)}
                >
                  Sobre Nosotros
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/contacto" 
                  isActive={isActive('/contacto')}
                  onClick={() => setMenuOpen(false)}
                >
                  Contacto
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/cotiza-tu-seguro" 
                  isCTA={true}
                  onClick={() => setMenuOpen(false)}
                >
                  Cotiza tu Seguro
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
