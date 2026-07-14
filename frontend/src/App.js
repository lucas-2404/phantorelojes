import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import ProductoForm from './ProductoForm';
import ProductoCard from './ProductoCard';
import ProductosList from './ProductosList'; // 👈 Importamos la tabla CRUD
import Footer from './Footer';
import Banner from './Banner';
import Carrito from './Carrito';
import Contacto from './Contacto';

// 👉 Importamos las páginas de Mercado Pago
import Success from './Success';
import Failure from './Failure';
import Pending from './Pending';

function App() {
  const [productos, setProductos] = useState([]);
  const [nuevoProducto, setNuevoProducto] = useState({ nombre: '', precio: '', categoria: '' });
  const [carrito, setCarrito] = useState([]);

  // ==================== LISTAR ====================
  useEffect(() => {
    fetch('http://localhost:3001/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error(err));
  }, []);

  // ==================== AGREGAR ====================
  const agregarProducto = (e) => {
    e.preventDefault();
    fetch('http://localhost:3001/productos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoProducto)
    })
      .then(res => res.json())
      .then(data => {
        setProductos([...productos, data]);
        setNuevoProducto({ nombre: '', precio: '', categoria: '' });
        alert("Producto agregado correctamente");
      })
      .catch(err => console.error(err));
  };

  // ==================== EDITAR ====================
  const editarProducto = (id) => {
    const nuevoNombre = prompt("Nuevo nombre:");
    const nuevoPrecio = prompt("Nuevo precio:");
    const nuevaCategoria = prompt("Nueva categoría:");

    fetch(`http://localhost:3001/productos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: nuevoNombre, precio: nuevoPrecio, categoria: nuevaCategoria })
    })
      .then(() => {
        setProductos(productos.map(p =>
          p.id === id ? { ...p, nombre: nuevoNombre, precio: nuevoPrecio, categoria: nuevaCategoria } : p
        ));
        alert("Producto actualizado correctamente");
      })
      .catch(err => console.error(err));
  };

  // ==================== ELIMINAR ====================
  const eliminarProducto = (id) => {
    fetch(`http://localhost:3001/productos/${id}`, {
      method: 'DELETE'
    })
      .then(() => {
        setProductos(productos.filter(p => p.id !== id));
        alert("Producto eliminado correctamente");
      })
      .catch(err => console.error(err));
  };

  // ==================== CARRITO ====================
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarDelCarrito = (index) => {
    const nuevoCarrito = [...carrito];
    nuevoCarrito.splice(index, 1);
    setCarrito(nuevoCarrito);
  };

  // ==================== RENDER ====================
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <Routes>
              {/* Página de inicio */}
              <Route path="/" element={<Banner />} />

              {/* Página de productos */}
              <Route path="/productos" element={
                <>
                  <h1 className="mb-4 text-center text-warning">Nuestros Productos</h1>
                  
                  {/* Formulario CRUD estilizado */}
                  <div className="card p-4 mb-4 shadow">
                    <h4 className="mb-3">Añadir Nuevo Producto</h4>
                    <ProductoForm 
                      nuevoProducto={nuevoProducto} 
                      setNuevoProducto={setNuevoProducto} 
                      agregarProducto={agregarProducto} 
                    />
                  </div>

                  {/* Tabla CRUD completa */}
                  <ProductosList 
                    productos={productos} 
                    editarProducto={editarProducto} 
                    eliminarProducto={eliminarProducto} 
                  />

                  {/* Cards para comprar */}
                  <div className="row mt-4">
                    {productos.map(p => (
                      <div key={p.id} className="col-md-3 mb-4">
                        <ProductoCard 
                          producto={p} 
                          onComprar={() => agregarAlCarrito(p)} 
                        />
                      </div>
                    ))}
                  </div>
                </>
              } />

              {/* Página de carrito */}
              <Route path="/carrito" element={
                <Carrito carrito={carrito} eliminarDelCarrito={eliminarDelCarrito} />
              } />

              {/* Página de contacto */}
              <Route path="/contacto" element={<Contacto />} />

              {/* Rutas de Mercado Pago */}
              <Route path="/success" element={<Success />} />
              <Route path="/failure" element={<Failure />} />
              <Route path="/pending" element={<Pending />} />
            </Routes>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;
