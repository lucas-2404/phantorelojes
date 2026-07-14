import React from "react";

function ProductoForm({ nuevoProducto, setNuevoProducto, agregarProducto }) {
  return (
    <form className="p-3 border rounded bg-light" onSubmit={agregarProducto}>
      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input
          type="text"
          className="form-control"
          value={nuevoProducto.nombre}
          onChange={e => setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Precio</label>
        <input
          type="number"
          className="form-control"
          value={nuevoProducto.precio}
          onChange={e => setNuevoProducto({ ...nuevoProducto, precio: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Categoría</label>
        <input
          type="text"
          className="form-control"
          value={nuevoProducto.categoria}
          onChange={e => setNuevoProducto({ ...nuevoProducto, categoria: e.target.value })}
        />
      </div>
      <button type="submit" className="btn btn-primary">Agregar</button>
    </form>
  );
}

export default ProductoForm;
