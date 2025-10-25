import React from 'react';

export default function SobreNosotros() {

  // Datos del equipo extraídos de la imagen
  const teamMembers = [
    { name: "José Castellano B.", title: "Corredor Oficial de Seguros", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=J.C." },
    { name: "M. Loreto Ibáñez Fuentes", title: "Administración y Vencimientos", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=M.L.I." },
    { name: "Fernanda Castellano Ibáñez", title: "Ejecutiva Comercial", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=F.C.I." },
    { name: "Nestor Vidal Bascuñán", title: "Administración y Finanzas", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=N.V.B." },
    { name: "Diana Mendez Collazos", title: "Ejecutiva Comercial", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=D.M.C." },
    { name: "Sebastian Rimmelin", title: "Ejecutivo Comercial", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=S.R." },
    { name: "Pamela Muñoz Vicencio", title: "Ejecutiva | Suscripción | Siniestro", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=P.M.V." },
    { name: "Catalina Martinez V.", title: "Ejecutiva | Suscripción", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=C.M.V." },
    { name: "Angelica Moscoso Garcia", title: "Asistente | Suscripción", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=A.M.G." },
    { name: "Maricarmen Ibáñez Fuentes", title: "Cobranzas | Cuentas Corrientes", image: "https://placehold.co/400x400/9e2f2c/ffffff?text=M.I.F." },
  ];

  // Datos de la línea de tiempo para el nuevo diseño
  const timelineEvents = [
    { year: 1979, description: "Nace la corredora con foco en seguros generales para empresas." },
    { year: 1995, description: "Se consolidan alianzas con las principales aseguradoras del país." },
    { year: 2008, description: "Expansión a seguros de salud, vida y garantías." },
    { year: 2020, description: "Digitalización de procesos para atención rápida y cercana." },
    { year: 'Hoy', description: "Más de 45 años protegiendo a miles de personas y negocios en todo Chile." },
  ];

  // Datos de los testimonios
  const testimonials = [
    { name: "Carolina G.", product: "Seguro de Casco Marítimo", rating: 5, quote: "Contraté el seguro con ellos y me explicaron todo de manera muy clara. Me sentí respaldado durante todo el proceso.", icon: '⚓' },
    { name: "Daniel T.", product: "Seguro Multiriesgo Empresarial", rating: 5, quote: "Tengo mi pyme asegurada con ellos hace 3 años. Siempre atentos y dispuestos. Me han ayudado con la expansión de mi negocio.", icon: '🏢' },
    { name: "María José R.", product: "Seguro Automotriz", rating: 5, quote: "Tuve un choque y no sabía qué hacer. Los llamé y me guiaron en todo. El seguro de auto lo terminé usando, y fue clave.", icon: '🚗' },
  ];


  return (
    <>
      {/* Estilos CSS nativos para todas las secciones */}
      <style>
        {`
          :root {
            --bg: #f7f7fb;
            --card: #fff;
            --text: #111827;
            --muted: #6b7280;
            --line: #e5e7eb;
            --brand: #7b2b28; /* Tono rojizo principal */
            --brand-light: rgba(123, 43, 40, 0.05);
            --brand-secondary: #ffc107;
            --header-text: #ffffff;
            --rating-star: #ffc107; /* Color de las estrellas */
          }

          /* Base */
          * { box-sizing: border-box; }
          body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; }
          .about-page { min-height: 100vh; display: flex; flex-direction: column; background: var(--bg); }
          .wrap { max-width: 1120px; margin: 0 auto; padding: 0 16px; }
          .text-muted { color: var(--muted); line-height: 1.6; }
          .about-section { margin: 64px 0; }

          /* ----------------------------------- */
          /* HERO SECTION */
          /* ----------------------------------- */
          .about-hero {
            background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://castellanoseguros.cl/wp-content/uploads/2023/11/bg-contacto.jpg') no-repeat center center;
            background-size: cover;
            padding: 120px 0 120px;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 400px;
          }
          .about-hero-inner h1 {
            font-size: clamp(36px, 8vw, 64px);
            margin: 0;
            color: var(--header-text);
            font-weight: 800;
            text-align: center;
            text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
          }

          /* ----------------------------------- */
          /* INTRO SECTION */
          /* ----------------------------------- */
          .about-intro-content {
            padding: 80px 0;
            background: #fdfdfd;
          }
          .about-intro-content .wrap {
            max-width: 960px;
            text-align: center;
          }
          .about-intro-content h3 {
            font-size: 16px;
            font-weight: 600;
            color: var(--brand);
            margin-bottom: 8px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          .about-intro-content h2 {
            font-size: clamp(28px, 5vw, 40px);
            font-weight: 800;
            color: var(--text);
            margin-top: 0;
            margin-bottom: 32px;
          }
          .about-intro-content p.intro-main-paragraph {
            max-width: 780px;
            margin: 0 auto 48px auto;
            color: var(--muted);
            line-height: 1.7;
            font-size: 17px;
          }

          .about-intro-visuals {
            display: grid;
            grid-template-columns: 1fr;
            gap: 40px;
            align-items: center;
            margin-top: 60px;
          }
          @media (min-width: 900px) {
            .about-intro-visuals {
              grid-template-columns: 1fr 1fr;
              text-align: left;
            }
          }

          .about-intro-text-block {
            padding: 20px;
          }
          .about-intro-text-block p {
            font-size: 17px;
            line-height: 1.7;
            color: var(--muted);
            margin-bottom: 0;
          }

          .about-intro-image-container {
            position: relative;
            padding: 20px;
          }
          .about-intro-image-container .image-box {
            width: 100%;
            height: 350px;
            background: url('https://castellanoseguros.cl/wp-content/uploads/2023/11/santiago.jpeg') no-repeat center center;
            background-size: cover;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
            overflow: hidden;
          }
          
          /* ----------------------------------- */
          /* CORREDOR SECTION */
          /* ----------------------------------- */
          .about-corredor {
            padding: 80px 0;
            background-color: var(--bg);
            text-align: center;
          }
          .about-corredor h2 {
            font-size: clamp(24px, 5vw, 36px);
            font-weight: 700;
            color: var(--text);
            margin-bottom: 40px;
          }
          .corredor-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
            max-width: 900px;
            margin: 0 auto;
          }
          @media (min-width: 768px) {
            .corredor-card {
              flex-direction: row;
              text-align: left;
            }
          }

          .corredor-image {
            width: 100%;
            max-width: 300px;
            min-width: 250px;
            height: 350px;
            overflow: hidden;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
            flex-shrink: 0;
          }
          .corredor-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .corredor-quote-box {
            background-color: var(--card);
            border: 1px solid var(--line);
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            position: relative;
            text-align: left;
          }
          .corredor-quote-box .quote-icon {
            font-size: 40px;
            color: var(--muted);
            line-height: 1;
            position: absolute;
            top: 10px;
            left: 20px;
            font-family: serif;
          }
          .corredor-quote-box p {
            margin: 0;
            font-size: clamp(16px, 2vw, 18px);
            line-height: 1.7;
            color: var(--text);
            padding-top: 15px;
          }
          .corredor-quote-box p strong {
            color: var(--brand);
            font-weight: 700;
          }
          
          /* ----------------------------------- */
          /* TEAM SECTION */
          /* ----------------------------------- */
          .about-team {
            padding: 80px 0;
            background-color: var(--card);
            text-align: center;
          }
          .about-team .team-header {
            margin-bottom: 40px;
          }
          .about-team h2 {
            font-size: clamp(28px, 5vw, 40px);
            font-weight: 800;
            color: var(--text);
            margin: 0 0 10px;
          }
          .about-team .team-subheader {
            color: var(--muted);
            font-size: 18px;
            max-width: 600px;
            margin: 0 auto;
          }
          .team-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 30px 20px;
            margin-top: 40px;
            padding: 0 10px;
          }

          /* Tablet y Desktop - 5 personas por fila */
          @media (min-width: 640px) {
            .team-grid {
              grid-template-columns: repeat(5, 1fr);
              gap: 40px 20px;
            }
          }

          .team-member {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .team-member-image {
            width: 100%;
            max-width: 130px;
            aspect-ratio: 1/1;
            overflow: hidden;
            border-radius: 50%;
            border: 5px solid var(--line);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            margin-bottom: 12px;
          }
          .team-member-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .team-member h4 {
            margin: 0;
            font-size: 16px;
            font-weight: 700;
            color: var(--text);
          }
          .team-member p {
            margin: 4px 0 0;
            font-size: 13px;
            color: var(--muted);
            line-height: 1.3;
          }

          /* ----------------------------------- */
          /* TIMELINE SECTION (Diseño Moderno) */
          /* ----------------------------------- */
          .about-timeline {
            padding: 80px 0;
            background-color: var(--bg);
            text-align: center;
          }
          .about-timeline h2 {
            font-size: clamp(28px, 5vw, 40px);
            font-weight: 800;
            color: var(--text);
            margin: 0 0 10px;
          }
          .timeline-container {
            display: flex;
            justify-content: space-between;
            position: relative;
            padding: 40px 0;
            max-width: 900px;
            margin: 40px auto 0;
          }

          .timeline-container::before {
            content: '';
            position: absolute;
            width: 100%;
            height: 4px;
            background: var(--line);
            top: 50%;
            transform: translateY(-50%);
            left: 0;
            z-index: 1;
          }

          .timeline-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            position: relative;
            width: 20%; /* 5 elementos */
            z-index: 2;
          }

          .timeline-dot {
            width: 16px;
            height: 16px;
            background: var(--brand);
            border: 3px solid var(--card);
            border-radius: 50%;
            margin-bottom: 15px;
            position: relative;
            z-index: 3;
            box-shadow: 0 0 0 3px var(--line);
          }
          .timeline-item:nth-child(5) .timeline-dot {
              background: var(--brand-secondary); /* Destacar el "Hoy" */
          }

          .timeline-year {
            font-size: 20px;
            font-weight: 700;
            color: var(--text);
            margin-bottom: 10px;
          }
          .timeline-description {
            background: var(--card);
            padding: 15px;
            border-radius: 8px;
            border: 1px solid var(--line);
            font-size: 14px;
            color: var(--muted);
            line-height: 1.4;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            min-height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          /* Adaptación móvil - apilamiento */
          @media (max-width: 768px) {
            .timeline-container {
              flex-direction: column;
              align-items: flex-start;
              padding: 0;
              margin: 40px auto;
            }
            .timeline-container::before {
              width: 4px;
              height: 100%;
              top: 0;
              left: 20px;
              transform: none;
            }
            .timeline-item {
              flex-direction: row;
              width: 100%;
              padding: 15px 0;
              text-align: left;
              gap: 20px;
            }
            .timeline-dot {
              margin: 0;
              flex-shrink: 0;
              top: 5px;
              left: 20px;
            }
            .timeline-content {
              padding-left: 45px;
            }
            .timeline-description {
                min-height: 0;
            }
          }


          /* ----------------------------------- */
          /* TESTIMONIALS SECTION */
          /* ----------------------------------- */
          .about-testimonials {
            padding: 80px 0;
            background-color: #fdfdfd;
            text-align: center;
          }
          .testimonials-grid {
            display: grid;
            grid-template-columns: repeat(1, 1fr);
            gap: 20px;
            margin-top: 40px;
          }
          @media (min-width: 768px) {
            .testimonials-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }
          .testimonial-card {
            background: var(--card);
            border: 1px solid var(--line);
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            text-align: left;
            min-height: 220px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
          .star-rating {
            color: var(--rating-star);
            font-size: 20px;
            margin-bottom: 10px;
            letter-spacing: 2px;
          }
          .testimonial-quote {
            font-style: italic;
            color: var(--text);
            margin-bottom: 15px;
            line-height: 1.6;
          }
          .testimonial-footer {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: auto;
            font-size: 14px;
            color: var(--muted);
          }
          .testimonial-icon {
            font-size: 20px;
            color: var(--brand);
          }
          .testimonial-name {
            font-weight: 700;
            color: var(--brand);
          }
          .testimonial-product {
            font-size: 12px;
          }


          /* Botones flotantes (simulados) */
          .contact-buttons-fixed {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 1000;
            display: flex;
            flex-direction: column;
            gap: 10px;
            align-items: flex-end;
          }
          .contact-buttons-fixed button {
            background-color: white;
            color: var(--text);
            border: 1px solid var(--line);
            padding: 10px 15px;
            border-radius: 20px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            cursor: pointer;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .contact-buttons-fixed button.chat-button {
            background-color: #6c5ce7;
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            justify-content: center;
            font-size: 24px;
            padding: 0;
          }

          /* Ajuste para compensar el header fijo */
          @media (min-width: 900px) {
            .about-hero { padding-top: 160px; }
          }
        `}
      </style>

      <div className="about-page">
        {/* HEADER HERO - IMAGEN 1 */}
        <header className="about-hero">
          <div className="about-hero-inner wrap">
            <h1>Sobre Nosotros</h1>
          </div>
        </header>

        <main className="about-main">

          {/* SECCIÓN INTRODUCTORIA - IMAGEN 2 */}
          <section className="about-intro-content">
            <div className="wrap">
              <h3>Experiencia En El Rubro</h3>
              <h2>Protegiendo Lo Que Más Importa</h2>
              <p className="intro-main-paragraph">
                En la Corredora José Castellano, te ayudamos a elegir el seguro que realmente necesitas. Trabajamos contigo, no para
                una aseguradora. Cotizamos con las mejores compañías, comparamos beneficios y precios, y te acompañamos en todo el
                proceso. Porque estar bien asegurado no es un lujo, es una decisión inteligente.
              </p>

              <div className="about-intro-visuals">
                <div className="about-intro-text-block">
                  <p>
                    Desde 1978, hemos protegido lo que más te importa. Clientes de personas y empresas han confiado en
                    nosotros para cuidar su salud, sus bienes y su tranquilidad. Nuestra confianza viene de cómo hacemos las
                    cosas: con empatía, experiencia y vocación de servicio.
                  </p>
                </div>
                <div className="about-intro-image-container">
                  <div className="image-box">
                    {/* Placeholder de imagen */}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECCIÓN: CORREDOR OFICIAL */}
          <section className="about-corredor">
            <div className="wrap">
              <h2>Conoce A Nuestro Corredor Oficial De Seguros</h2>
              <div className="corredor-card">
                <div className="corredor-image">
                  {/* Placeholder de imagen del Corredor - Usamos una imagen de stock para simular */}
                  <img src="https://placehold.co/400x400/7b2b28/ffffff?text=Corredor+Oficial" alt="Corredor Oficial de Seguros" />
                </div>
                <div className="corredor-quote-box">
                  <span className="quote-icon">❝</span>
                  <p>
                    En mis <strong>años en el rubro</strong>, la <strong>confianza de cada cliente</strong> y el <strong>compromiso incansable
                    de mi equipo</strong> son los pilares que nos han permitido ser tu <strong>respaldo continuo</strong> y la
                    mejor asesoría en seguros.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECCIÓN: NUESTRO EQUIPO */}
          <section className="about-team">
            <div className="wrap">
              <div className="team-header">
                <h2>Nuestro Equipo</h2>
                <p className="team-subheader">
                  Un equipo humano que entiende tus necesidades y te acompaña en cada paso.
                </p>
              </div>
              <div className="team-grid">
                {teamMembers.map((member, index) => (
                  <div key={index} className="team-member">
                    <div className="team-member-image">
                      {/* Usamos el placeholder específico para cada persona con sus iniciales */}
                      <img src={member.image} alt={member.name} />
                    </div>
                    <h4>{member.name}</h4>
                    <p>{member.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* NUEVA SECCIÓN: LÍNEA DE TIEMPO (Diseño Moderno y más visual) */}
          <section className="about-timeline">
            <div className="wrap">
              <h2>Nuestra Trayectoria</h2>
              <div className="timeline-container">
                {timelineEvents.map((event, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                        <div className="timeline-year">{event.year}</div>
                        <div className="timeline-description">
                            {event.description}
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* NUEVA SECCIÓN: TESTIMONIOS (Opiniones) */}
          <section className="about-testimonials">
            <div className="wrap">
              <h2>Lo Que Dicen Nuestros Clientes</h2>
              <div className="testimonials-grid">
                {testimonials.map((test, index) => (
                  <div key={index} className="testimonial-card">
                    <div>
                      <div className="star-rating">{'★'.repeat(test.rating) + '☆'.repeat(5 - test.rating)}</div>
                      <p className="testimonial-quote">"{test.quote}"</p>
                    </div>
                    <div className="testimonial-footer">
                      <span className="testimonial-icon">{test.icon}</span>
                      <div>
                          <p className="testimonial-name">{test.name}</p>
                          <p className="testimonial-product">{test.product}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        
        </main>

        {/* Botones flotantes simulados */}
        <div className="contact-buttons-fixed">
          <button>Contactanos</button>
          <button className="chat-button">💬</button>
        </div>

      </div>
    </>
  );
}