//importacion de librerias
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

// Importamos Mercado Pago 
const { MercadoPagoConfig, Preference } = require('mercadopago');

//configuracion inicial del servidor
const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',   // si tenés contraseña en MySQL ponela acá
  database: 'phanto-relojes'
});

db.connect(err => {
  if (err) {
    console.error('Error al conectar con MySQL:', err);
    return;
  }
  console.log('Conexión a MySQL exitosa');
});

// Configuración de Mercado Pago (nuevo cliente)
const client = new MercadoPagoConfig({
  accessToken: "TU_ACCESS_TOKEN" // 👈 reemplazá con tu token real
});
const preference = new Preference(client);

// ==================== RUTAS CRUD ====================

// Obtener productos
app.get('/productos', (req, res) => {
  db.query('SELECT * FROM productos', (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result);
    }
  });
});

// Crear producto
app.post('/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;
  const sql = 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)';
  db.query(sql, [nombre, precio, categoria], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ id: result.insertId, nombre, precio, categoria });
    }
  });
});

// Actualizar producto
app.put('/productos/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, precio, categoria } = req.body;
  const sql = 'UPDATE productos SET nombre=?, precio=?, categoria=? WHERE id=?';
  db.query(sql, [nombre, precio, categoria, id], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ mensaje: 'Producto actualizado correctamente' });
    }
  });
});

// Eliminar producto
app.delete('/productos/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM productos WHERE id=?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ mensaje: 'Producto eliminado correctamente' });
    }
  });
});

// ==================== MERCADO PAGO ====================

// Crear preferencia de pago
app.post('/crear-preferencia', async (req, res) => {
  try {
    const { carrito } = req.body;

    const items = carrito.map(p => ({
      title: p.nombre,
      unit_price: Number(p.precio),
      quantity: 1
    }));

    const response = await preference.create({
      body: {
        items,
        back_urls: {
          success: "http://localhost:3000/success",
          failure: "http://localhost:3000/failure",
          pending: "http://localhost:3000/pending"
        },
        auto_return: "approved"
      }
    });

    res.json({ id: response.id, init_point: response.init_point });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creando preferencia" });
  }
});

// ==================== SERVIDOR ====================
app.listen(3001, () => {
  console.log('Servidor backend corriendo en http://localhost:3001');
});
