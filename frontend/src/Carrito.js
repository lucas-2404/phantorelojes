import React from "react";

function Carrito({ carrito, eliminarDelCarrito }) {
  const finalizarCompra = async () => {
    try {
      const res = await fetch("http://localhost:3001/crear-preferencia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ carrito })
      });
      const data = await res.json();
      window.location.href = data.init_point; // 👈 redirige al checkout de Mercado Pago
    } catch (error) {
      console.error("Error al iniciar pago:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">🛒 Carrito de Compras</h1>

      {carrito.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <ul className="list-group">
          {carrito.map((p, index) => (
            <li 
              key={index} 
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{p.nombre}</strong> - ${p.precio}  
                <span className="badge bg-secondary ms-2">{p.categoria}</span>
              </div>
              <button 
                className="btn btn-danger btn-sm" 
                onClick={() => eliminarDelCarrito(index)}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}

      {carrito.length > 0 && (
        <div className="mt-3 text-center">
          <button className="btn btn-primary btn-lg" onClick={finalizarCompra}>
            Finalizar Compra
          </button>
        </div>
      )}
    </div>
  );
}

export default Carrito;
