import React from "react";

function ProductosList({ productos, editarProducto, eliminarProducto }) {
  return (
    <table className="table table-striped table-bordered mt-4">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Categoría</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {productos.map(p => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.nombre}</td>
            <td>${p.precio}</td>
            <td>{p.categoria}</td>
            <td>
              <button className="btn btn-warning btn-sm me-2" onClick={() => editarProducto(p.id)}>Editar</button>
              <button className="btn btn-danger btn-sm" onClick={() => eliminarProducto(p.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductosList;
