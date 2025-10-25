import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

// Estilos del Footer
const styles = {
  footer: {
    background: 'linear-gradient(135deg, #2c1a1a 0%, #3A3A3A 100%)',
    color: 'white',
    marginTop: 'auto',
  },
  footerContent: {
    padding: '3rem 0 2rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
  },
  footerGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  },
  footerColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
  columnTitle: {
    color: 'white',
    fontSize: '1.5rem',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  columnSubtitle: {
    color: '#FFD1BF',
    fontSize: '1.2rem',
    marginBottom: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  logoIcon: {
    fontSize: '2rem',
  },
  description: {
    lineHeight: 1.8,
    color: '#ddd',
    marginBottom: '1.5rem',
  },
  footerList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  footerListItem: {
    marginBottom: '0.7rem',
  },
  footerLink: {
    color: '#ddd',
    textDecoration: 'none',
    transition: 'all 0.3s',
    display: 'inline-block',
  },
  contactList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  contactItem: {
    display: 'flex',
    gap: '0.7rem',
    alignItems: 'flex-start',
    color: '#ddd',
    marginBottom: '0.7rem',
  },
  contactIcon: {
    fontSize: '1.2rem',
    flexShrink: 0,
  },
  socialLinks: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem',
  },
  socialLink: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '50%',
    fontSize: '1.3rem',
    transition: 'all 0.3s',
    textDecoration: 'none',
  },
  footerBottom: {
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '1.5rem 0',
    background: 'rgba(0, 0, 0, 0.2)',
  },
  footerBottomContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  copyright: {
    color: '#ddd',
    margin: 0,
  },
  footerLinks: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  footerBottomLink: {
    color: '#ddd',
    textDecoration: 'none',
    transition: 'color 0.3s',
  },
  separator: {
    color: '#666',
  },
}

// Componente FooterLink con hover
const FooterLink = ({ to, children, external = false }) => {
  const [isHovered, setIsHovered] = useState(false)

  const linkStyle = {
    ...styles.footerLink,
    color: isHovered ? '#FFD1BF' : '#ddd',
    transform: isHovered ? 'translateX(5px)' : 'translateX(0)',
  }

  if (external) {
    return (
      <a 
        href={to}
        style={linkStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {children}
      </a>
    )
  }

  return (
    <Link 
      to={to}
      style={linkStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </Link>
  )
}

// Componente SocialLink con hover
const SocialLink = ({ href, label, children }) => {
  const [isHovered, setIsHovered] = useState(false)

  const linkStyle = {
    ...styles.socialLink,
    background: isHovered ? '#7b2b28' : 'rgba(255, 255, 255, 0.1)',
    transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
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

// Componente FooterBottomLink con hover
const FooterBottomLink = ({ href, children }) => {
  const [isHovered, setIsHovered] = useState(false)

  const linkStyle = {
    ...styles.footerBottomLink,
    color: isHovered ? '#FFD1BF' : '#ddd',
  }

  return (
    <a 
      href={href}
      style={linkStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </a>
  )
}

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div style={styles.container}>
          <div style={styles.footerGrid}>
            {/* Columna 1: Información de la empresa */}
            <div style={styles.footerColumn}>
              <h3 style={styles.columnTitle}>
                <span style={styles.logoIcon}>🛡️</span>
                Seguros Premium
              </h3>
              <p style={styles.description}>
                Protegiendo tu futuro con los mejores seguros del mercado. 
                Más de 15 años de experiencia respaldándonos.
              </p>
              <div style={styles.socialLinks}>
                <SocialLink href="#" label="Facebook">📘</SocialLink>
                <SocialLink href="#" label="Instagram">📷</SocialLink>
                <SocialLink href="#" label="LinkedIn">💼</SocialLink>
                <SocialLink href="#" label="WhatsApp">💬</SocialLink>
              </div>
            </div>

            {/* Columna 2: Enlaces Rápidos */}
            <div style={styles.footerColumn}>
              <h4 style={styles.columnSubtitle}>Enlaces Rápidos</h4>
              <ul style={styles.footerList}>
                <li style={styles.footerListItem}>
                  <FooterLink to="/">Inicio</FooterLink>
                </li>
                <li style={styles.footerListItem}>
                  <FooterLink to="/sobre-nosotros">Sobre Nosotros</FooterLink>
                </li>
                <li style={styles.footerListItem}>
                  <FooterLink to="/contacto">Contacto</FooterLink>
                </li>
                <li style={styles.footerListItem}>
                  <FooterLink to="/cotiza-tu-seguro">Cotiza tu Seguro</FooterLink>
                </li>
              </ul>
            </div>

            {/* Columna 3: Servicios */}
            <div style={styles.footerColumn}>
              <h4 style={styles.columnSubtitle}>Servicios</h4>
              <ul style={styles.footerList}>
                <li style={styles.footerListItem}>
                  <FooterLink to="#" external>Seguros de Auto</FooterLink>
                </li>
                <li style={styles.footerListItem}>
                  <FooterLink to="#" external>Seguros de Vida</FooterLink>
                </li>
                <li style={styles.footerListItem}>
                  <FooterLink to="#" external>Seguros de Hogar</FooterLink>
                </li>
                <li style={styles.footerListItem}>
                  <FooterLink to="#" external>Seguros de Salud</FooterLink>
                </li>
              </ul>
            </div>

            {/* Columna 4: Contacto */}
            <div style={styles.footerColumn}>
              <h4 style={styles.columnSubtitle}>Contacto</h4>
              <ul style={styles.contactList}>
                <li style={styles.contactItem}>
                  <span style={styles.contactIcon}>📍</span>
                  <span>Av. Principal 1234, Santiago, Chile</span>
                </li>
                <li style={styles.contactItem}>
                  <span style={styles.contactIcon}>📞</span>
                  <span>+56 9 1234 5678</span>
                </li>
                <li style={styles.contactItem}>
                  <span style={styles.contactIcon}>✉️</span>
                  <span>contacto@seguros.cl</span>
                </li>
                <li style={styles.contactItem}>
                  <span style={styles.contactIcon}>🕒</span>
                  <span>Lun - Vie: 9:00 - 18:00</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div style={styles.footerBottom}>
        <div style={styles.container}>
          <div style={styles.footerBottomContent}>
            <p style={styles.copyright}>
              &copy; {currentYear} Seguros Premium. Todos los derechos reservados.
            </p>
            <div style={styles.footerLinks}>
              <FooterBottomLink href="#">Política de Privacidad</FooterBottomLink>
              <span style={styles.separator}>•</span>
              <FooterBottomLink href="#">Términos y Condiciones</FooterBottomLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
