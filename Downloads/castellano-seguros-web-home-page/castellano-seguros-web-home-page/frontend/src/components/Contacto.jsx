import { useState } from "react";
import "./Contacto.css"; // importa los estilos

export default function Contacto({
  onSubmitEndpoint = "/api/contacto",
  correoEmpresa = "clientes@castellanoseguros.cl",
  telefonoEmpresa = "+56 2 3275 9300",
  direccion = "Galvarino Gallardo 1710 – Providencia, Santiago",
  mostrarMapa = true,
}) {
  const [status, setStatus] = useState(null); // "ok" | "error" | null

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch(onSubmitEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Solicitud fallida");
      setStatus("ok");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <div className="ctn-page">
      {/* HEADER */}
      <header className="ctn-header">
        <div className="ctn-wrap">
          <a className="ctn-brand" href="/">Castellano Seguros</a>
          <nav className="ctn-nav" aria-label="principal">
            <a href="/">Inicio</a>
            <a href="/about">Nosotros</a>
            <span className="is-active" aria-current="page">Contacto</span>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="ctn-hero">
        <div className="ctn-wrap">
          <h1>Contáctanos</h1>
          <p>Estamos aquí para orientarte de forma clara y sin compromisos.</p>
          <div className="ctn-hero-badges">
            <a href={`mailto:${correoEmpresa}`}>📧 {correoEmpresa}</a>
            <a href={`tel:${telefonoEmpresa.replace(/[^+\d]/g, "")}`}>📞 {telefonoEmpresa}</a>
            <span>📍 {direccion}</span>
          </div>
        </div>
      </section>

      {/* GRID: info + formulario */}
      <main className="ctn-wrap ctn-grid">
        {/* Columna izquierda: info */}
        <section className="ctn-card">
          <h2>Tipos de seguros</h2>
          <p>Protegemos lo que más te importa. Vive con tranquilidad.</p>
          <ul className="ctn-list-two">
            <li>🏠 Hogar</li>
            <li>🚗 Auto</li>
            <li>🧑‍⚕️ Salud</li>
            <li>✈️ Viaje</li>
          </ul>

          <div className="ctn-card" style={{ marginTop: "1rem" }}>
            <h3>Horario de atención</h3>
            <p>Lun a Jue 9:30–18:30 / Vie 9:30–17:00</p>
          </div>

          {mostrarMapa && (
            <div className="ctn-map">
              <iframe
                title="Ubicación"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3331.316625!2d-70.612!3d-33.426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0000000000000000%3AGalvarino%20Gallardo%201710!5e0!3m2!1ses!2scl!4v0000000000"
              />
            </div>
          )}
        </section>

        {/* Columna derecha: formulario */}
        <section className="ctn-card">
          <h2>Escríbenos</h2>
          <form className="ctn-form" onSubmit={handleSubmit} noValidate>
            <label>
              <span>Nombre</span>
              <input name="nombre" type="text" required placeholder="Tu nombre" />
            </label>

            <div className="ctn-form-row">
              <label>
                <span>Email</span>
                <input name="email" type="email" required placeholder="nombre@correo.com" />
              </label>
              <label>
                <span>Teléfono</span>
                <input name="telefono" type="tel" placeholder="+56 9 1234 5678" />
              </label>
            </div>

            <label>
              <span>Mensaje</span>
              <textarea name="mensaje" rows="5" required placeholder="Cuéntanos qué necesitas" />
            </label>

            <button type="submit" className="ctn-btn">Enviar mensaje</button>

            {status === "ok" && (
              <p className="ctn-msg ok">¡Gracias! Te contactaremos pronto.</p>
            )}
            {status === "error" && (
              <p className="ctn-msg error">Ocurrió un error al enviar. Inténtalo nuevamente.</p>
            )}
          </form>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="ctn-footer">
        <div className="ctn-wrap ctn-footer-inner">
          <nav className="ctn-footer-nav">
            <a href="/">Inicio</a>
            <a href="/about">Nosotros</a>
            <span className="is-active">Contacto</span>
          </nav>
          <p>© {new Date().getFullYear()} Castellano Seguros — Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  );
}
