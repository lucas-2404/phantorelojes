import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 p-4">
      <div className="container">
        <div className="row">
          {/* Columna 1: Sobre Nosotros */}
          <div className="col-md-4">
            <h5>Phanto Relojes</h5>
            <p>Tu tienda online de lujo: relojes, zapatillas y billeteras.</p>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div className="col-md-4">
            <h5>Enlaces Rápidos</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-white text-decoration-none">Inicio</Link></li>
              <li><Link to="/productos" className="text-white text-decoration-none">Productos</Link></li>
              <li><Link to="/carrito" className="text-white text-decoration-none">Carrito</Link></li>
              <li><Link to="/contacto" className="text-white text-decoration-none">Contacto</Link></li>
            </ul>
          </div>

          {/* Columna 3: Redes sociales con íconos */}
          <div className="col-md-4">
            <h5>Síguenos</h5>
            <p>
              <a href="https://facebook.com" className="text-white me-3">
                <FaFacebook size={20} className="me-1" /> Facebook
              </a>
              <a href="https://instagram.com" className="text-white me-3">
                <FaInstagram size={20} className="me-1" /> Instagram
              </a>
              <a href="https://wa.me/5493811234567" className="text-white">
                <FaWhatsapp size={20} className="me-1" /> WhatsApp
              </a>
            </p>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="text-center mt-3">
          © 2026 Phanto Relojes - Todos los derechos reservados
        </div>
      </div>
    </footer>
  );
}

export default Footer;
