import React from 'react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

// Estilos definidos como objetos JavaScript
const styles = {
  page: {
    minHeight: '60vh',
  },
  // Hero Section a pantalla completa
  heroSection: {
    position: 'relative',
    width: '100%',
    height: '100vh',
    backgroundImage: 'url(https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1920&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(123, 43, 40, 0.7) 0%, rgba(160, 57, 52, 0.6) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  heroContent: {
    position: 'relative',
    zIndex: 1,
    textAlign: 'center',
    color: 'white',
    padding: '2rem',
    maxWidth: '900px',
  },
  heroTitle: {
    fontSize: '4rem',
    fontWeight: 700,
    marginBottom: '1.5rem',
    textShadow: '3px 3px 6px rgba(0, 0, 0, 0.5)',
    animation: 'fadeInUp 1s ease',
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    fontWeight: 400,
    marginBottom: '2rem',
    lineHeight: 1.6,
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
    animation: 'fadeInUp 1.2s ease',
  },
  heroButton: {
    background: 'white',
    color: '#7b2b28',
    padding: '1rem 2.5rem',
    fontSize: '1.2rem',
    fontWeight: 600,
    borderRadius: '50px',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    transition: 'all 0.3s',
    textDecoration: 'none',
    display: 'inline-block',
    animation: 'fadeInUp 1.4s ease',
  },
  scrollIndicator: {
    position: 'absolute',
    bottom: '2rem',
    left: '50%',
    transform: 'translateX(-50%)',
    color: 'white',
    fontSize: '2rem',
    animation: 'bounce 2s infinite',
    cursor: 'pointer',
    zIndex: 2,
  },
  section: {
    padding: '4rem 0',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
  },
  introSection: {
    textAlign: 'center',
    maxWidth: '800px',
    margin: '0 auto 3rem',
  },
  introTitle: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#7b2b28',
  },
  lead: {
    fontSize: '1.2rem',
    lineHeight: 1.8,
    color: '#555',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    margin: '3rem 0',
  },
  serviceCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    transition: 'all 0.3s',
    cursor: 'pointer',
  },
  serviceIcon: {
    fontSize: '3.5rem',
    marginBottom: '1rem',
  },
  serviceTitle: {
    color: '#7b2b28',
    marginBottom: '1rem',
    fontSize: '1.5rem',
  },
  serviceDescription: {
    color: '#666',
    lineHeight: 1.6,
    marginBottom: '1rem',
  },
  btnLink: {
    display: 'inline-block',
    marginTop: '1rem',
    color: '#7b2b28',
    textDecoration: 'none',
    fontWeight: 600,
    transition: 'transform 0.3s',
  },
  ctaSection: {
    textAlign: 'center',
    background: 'linear-gradient(135deg, #FFEDE6 0%, #FFD1BF 100%)',
    padding: '4rem 2rem',
    borderRadius: '20px',
    marginTop: '4rem',
  },
  ctaTitle: {
    fontSize: '2.5rem',
    color: '#7b2b28',
    marginBottom: '1rem',
  },
  ctaDescription: {
    fontSize: '1.1rem',
    color: '#555',
    marginBottom: '1.5rem',
  },
  btn: {
    display: 'inline-block',
    padding: '1rem 3rem',
    fontSize: '1.2rem',
    backgroundColor: '#7b2b28',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '10px',
    fontWeight: 600,
    transition: 'all 0.3s',
    border: 'none',
    cursor: 'pointer',
  },
}

// Componente ServiceCard con hover effect
const ServiceCard = ({ icon, title, description, link }) => {
  const [isHovered, setIsHovered] = React.useState(false)

  const cardStyle = {
    ...styles.serviceCard,
    transform: isHovered ? 'translateY(-10px)' : 'translateY(0)',
    boxShadow: isHovered 
      ? '0 8px 25px rgba(123, 43, 40, 0.2)' 
      : '0 4px 15px rgba(0, 0, 0, 0.1)',
  }

  const linkStyle = {
    ...styles.btnLink,
    transform: isHovered ? 'translateX(5px)' : 'translateX(0)',
  }

  return (
    <div 
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.serviceIcon}>{icon}</div>
      <h3 style={styles.serviceTitle}>{title}</h3>
      <p style={styles.serviceDescription}>{description}</p>
      <Link to={link} style={linkStyle}>Cotizar →</Link>
    </div>
  )
}

// Componente CTAButton con hover effect
const CTAButton = ({ children, to }) => {
  const [isHovered, setIsHovered] = React.useState(false)

  const buttonStyle = {
    ...styles.btn,
    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
    boxShadow: isHovered 
      ? '0 6px 20px rgba(123, 43, 40, 0.3)' 
      : '0 4px 15px rgba(0, 0, 0, 0.1)',
  }

  return (
    <Link 
      to={to} 
      style={buttonStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </Link>
  )
}

// Componente HeroButton con hover effect
const HeroButton = ({ children, onClick }) => {
  const [isHovered, setIsHovered] = useState(false)

  const buttonStyle = {
    ...styles.heroButton,
    transform: isHovered ? 'scale(1.05) translateY(-2px)' : 'scale(1)',
    boxShadow: isHovered 
      ? '0 8px 30px rgba(0, 0, 0, 0.4)' 
      : '0 4px 20px rgba(0, 0, 0, 0.3)',
  }

  return (
    <button
      style={buttonStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

// Componente principal Home
function Home() {
  const scrollToContent = () => {
    const contentSection = document.getElementById('main-content')
    if (contentSection) {
      contentSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <main>
      {/* Hero Section a pantalla completa */}
      <section style={styles.heroSection}>
        <div style={styles.heroOverlay}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Asegúrate hoy</h1>
            <p style={styles.heroSubtitle}>
              Felices De Ayudarte, Mira Cómo Lo Hacemos
            </p>
            <HeroButton onClick={scrollToContent}>
              Descubre Más
            </HeroButton>
          </div>
          <div style={styles.scrollIndicator} onClick={scrollToContent}>
            ↓
          </div>
        </div>
      </section>

      {/* Contenido principal de la página */}
      <div id="main-content" style={styles.page}>
        <section style={styles.section}>
          <div style={styles.container}>
            <div style={styles.introSection}>
              <h2 style={styles.introTitle}>Felices de Ayudarte, Mira Cómo Lo Hacemos</h2>
              <p style={styles.lead}>
                Sabemos que buscar un seguro puede ser confuso: precios, coberturas, 
                condiciones... Por eso, nuestro propósito es que contratar un seguro 
                sea simple, transparente y pensado en las personas.
              </p>
            </div>

            {/* Grid de características principales */}
            <div style={styles.servicesGrid}>
              <ServiceCard
                icon="📋"
                title="CUÉNTANOS QUÉ ESTÁS BUSCANDO"
                description="Dinos qué tipo de seguro necesitas y tus preferencias."
                link="/cotiza-tu-seguro"
              />

              <ServiceCard
                icon="🎯"
                title="COTIZAMOS POR TI: BUSCAMOS LAS MEJORES OPCIONES"
                description="Comparamos múltiples opciones para encontrar la mejor para ti."
                link="/cotiza-tu-seguro"
              />

              <ServiceCard
                icon="✅"
                title="TÚ DECIDES: CON INFORMACIÓN CLARA Y SIMPLE"
                description="Te presentamos las opciones de forma clara para que tomes la mejor decisión."
                link="/cotiza-tu-seguro"
              />
            </div>

            {/* Sección de servicios */}
            <div style={styles.introSection}>
              <h2 style={styles.introTitle}>Nuestros Servicios</h2>
            </div>

            <div style={styles.servicesGrid}>
              <ServiceCard
                icon="🚗"
                title="Seguros de Auto"
                description="Protección completa para tu vehículo con las mejores coberturas del mercado."
                link="/cotiza-tu-seguro"
              />

              <ServiceCard
                icon="❤️"
                title="Seguros de Vida"
                description="Asegura el futuro de tu familia con nuestros planes de vida personalizados."
                link="/cotiza-tu-seguro"
              />

              <ServiceCard
                icon="🏠"
                title="Seguros de Hogar"
                description="Protege tu patrimonio y tu hogar ante cualquier eventualidad."
                link="/cotiza-tu-seguro"
              />

              <ServiceCard
                icon="🏥"
                title="Seguros de Salud"
                description="Cuida de tu salud y la de los tuyos con los mejores planes de salud."
                link="/cotiza-tu-seguro"
              />
            </div>

            <div style={styles.ctaSection}>
              <h2 style={styles.ctaTitle}>¿Listo para proteger tu futuro?</h2>
              <p style={styles.ctaDescription}>Obtén una cotización personalizada en menos de 2 minutos</p>
              <CTAButton to="/cotiza-tu-seguro">Cotizar Ahora</CTAButton>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          40% {
            transform: translateX(-50%) translateY(-10px);
          }
          60% {
            transform: translateX(-50%) translateY(-5px);
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem !important;
          }
          .hero-subtitle {
            font-size: 1.2rem !important;
          }
        }
      `}</style>
    </main>
  )
}

export default Home
