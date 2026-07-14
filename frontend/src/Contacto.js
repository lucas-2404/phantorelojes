import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Contacto() {
  return (
    <div className="container mt-5">
      {/* Encabezado elegante */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-white bg-dark py-3 rounded">Contáctanos</h1>
        <h5 className="text-warning">Estamos aquí para ayudarte</h5>
      </div>

      <div className="row">
        {/* Información de contacto */}
        <div className="col-md-6 bg-dark text-white p-4 rounded shadow">
          <h4 className="mb-4 text-warning">Información de Contacto</h4>
          <p><FaMapMarkerAlt className="me-2 text-warning" /> Av. Ingeniero Lostri, Trancas-Tucuman, Argentina</p>
          <p><FaEnvelope className="me-2 text-warning" /> info@phantorelojes.com</p>
          <p><FaPhone className="me-2 text-warning" /> +54 9 386 260 3017</p>

          <div className="mt-4">
            <a href="https://facebook.com" className="text-white me-3">
              <FaFacebook size={25} className="me-1 text-primary" /> Facebook
            </a>
            <a href="https://instagram.com" className="text-white me-3">
              <FaInstagram size={25} className="me-1 text-danger" /> Instagram
            </a>
            <a href="https://wa.me/5493811234567" className="text-white">
              <FaWhatsapp size={25} className="me-1 text-success" /> WhatsApp
            </a>
          </div>
        </div>

        {/* Formulario de contacto */}
        <div className="col-md-6 bg-light p-4 rounded shadow">
          <h4 className="mb-4 text-dark">Envíanos un Mensaje</h4>
          <form>
            <div className="mb-3">
              <label className="form-label">Tu Nombre</label>
              <input type="text" className="form-control" placeholder="Escribe tu nombre" />
            </div>
            <div className="mb-3">
              <label className="form-label">Tu Email</label>
              <input type="email" className="form-control" placeholder="ejemplo@correo.com" />
            </div>
            <div className="mb-3">
              <label className="form-label">Asunto</label>
              <input type="text" className="form-control" placeholder="Motivo del mensaje" />
            </div>
            <div className="mb-3">
              <label className="form-label">Tu Mensaje</label>
              <textarea className="form-control" rows="4" placeholder="Escribe tu mensaje aquí"></textarea>
            </div>
            <button type="submit" className="btn btn-warning w-100 fw-bold">Enviar Mensaje</button>
          </form>
        </div>
      </div>

      {/* Mapa y horario */}
      <div className="row mt-5">
        <div className="col-md-6">
          <h5 className="text-warning">Encuéntranos en el mapa:</h5>
          <iframe
            title="Ubicación Phanto Relojes"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.123456!2d-65.2823758!3d-26.2333592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94188ffbdef869d3%3A0x734a131f95e48170!2sIng.%20Lostri%2C%20T4124%20Trancas%2C%20Tucum%C3%A1n!5e0!3m2!1ses!2sar!4v1620000000000"
            height="250"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        <div className="col-md-6 bg-dark text-white p-4 rounded shadow">
          <h5 className="text-warning">Horario de Atención</h5>
          <p>Lunes a Viernes: 9:00 AM - 6:00 PM</p>
          <p>Sábado: 10:00 AM - 2:00 PM</p>
          <p>Domingo: Cerrado</p>
        </div>
      </div>

      {/* Logo inferior */}
      <div className="text-center mt-4 text-warning fw-bold">
        PHANTO RELOJES
      </div>
    </div>
  );
}

export default Contacto;
