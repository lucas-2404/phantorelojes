import React from "react";
import "./index.css"; // 👈 usamos index.css para estilos globales

function ProductoCard({ producto, onComprar }) {
  return (
    <div className="card h-100 shadow-sm">
      {/* Imagen del producto */}
      <img
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
        className="card-img-top"
        alt={producto.nombre}
      />

      {/* Contenido de la card */}
      <div className="card-body text-center">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text fw-bold">💲 {producto.precio}</p>
        <p className="card-text">📦 {producto.categoria}</p>
        <button className="btn btn-warning w-100" onClick={onComprar}>
          Añadir al Carrito
        </button>
      </div>
    </div>
  );
}

export default ProductoCard;
