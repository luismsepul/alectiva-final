require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const { v4: uuidv4 } = require('uuid');

// Configuración de conexión a MySQL
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = Number(process.env.DB_PORT || 3306);
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_DATABASE = process.env.DB_DATABASE || 'sistema_microservicios';

let pool;
(async () => {
  pool = await mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
  console.log('[DB] Pool conectado a MySQL');
  // Log rápido para verificar usuario/puerto de conexión
  try {
    const [info] = await pool.query('SELECT CURRENT_USER() AS user, @@port AS port');
    const row = Array.isArray(info) && info[0] ? info[0] : {};
    console.log(`[DB] Conectado como ${row.user} en puerto ${row.port}`);
  } catch (e) {
    console.error('[DB] No se pudo obtener info de conexión:', e);
  }
  await ensureUsuarioTable();
})().catch((err) => {
  console.error('[DB] Error conectando a MySQL:', err);
  process.exit(1);
});

// Crear tabla usuario si no existe (inicialización simple)
async function ensureUsuarioTable() {
  try {
    if (!pool) return;
    await pool.query(`
      CREATE TABLE IF NOT EXISTS usuario (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(100),
        email VARCHAR(150) NOT NULL UNIQUE,
        password VARCHAR(200) NOT NULL,
        rol ENUM('ADMIN','USER') DEFAULT 'USER'
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('[DB] Tabla usuario verificada');
  } catch (err) {
    console.error('[DB] Error verificando tabla usuario:', err);
  }
}
// Nota: asegurar la tabla después de crear el pool

// Utilidad: transformar fila de producto a formato de frontend
function mapProductRow(row) {
  const id = String(row.id);
  const name = row.nombre;
  const price = Number(row.precio);
  const discount = row.descuento != null ? Number(row.descuento) : undefined;
  const originalPrice = discount ? Number((price / (1 - discount / 100)).toFixed(2)) : undefined;
  const savingsAmount = originalPrice ? Math.max(originalPrice - price, 0) : undefined;
  const image = 'https://images.unsplash.com/photo-1565058650109-849d383455ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';
  const category = 'sala';
  return {
    id,
    name,
    price,
    originalPrice,
    savingsAmount,
    discount,
    image,
    category,
    reference: undefined,
    description: undefined,
  };
}

// =========================
// App 1: Catálogo (puerto 8000)
// =========================
const appCatalog = express();
appCatalog.use(cors());
appCatalog.use(express.json());

// Listar productos
appCatalog.get('/catalogo', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, nombre, precio, descuento, disponible FROM producto');
    const items = rows.map(mapProductRow);
    res.json(items);
  } catch (err) {
    console.error('[catalogo][GET] Error:', err);
    res.status(500).json({ error: 'Error al listar productos' });
  }
});

// Obtener producto por nombre
appCatalog.get('/catalogo/:nombre', async (req, res) => {
  try {
    const nombre = req.params.nombre;
    const [rows] = await pool.query('SELECT id, nombre, precio, descuento, disponible FROM producto WHERE nombre = ?', [nombre]);
    if (!rows.length) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(mapProductRow(rows[0]));
  } catch (err) {
    console.error('[catalogo][GET/:nombre] Error:', err);
    res.status(500).json({ error: 'Error al obtener producto' });
  }
});

// Crear producto
appCatalog.post('/catalogo', async (req, res) => {
  try {
    const { name, price, discount, disponible } = req.body || {};
    const nombre = String(name || 'Producto');
    const precio = Number(price || 0);
    const desc = discount != null ? Number(discount) : null;
    const disp = disponible != null ? !!disponible : true;

    await pool.query(
      'INSERT INTO producto (nombre, precio, descuento, disponible) VALUES (?, ?, ?, ?)',
      [nombre, precio, desc, disp]
    );

    const [rows] = await pool.query('SELECT id, nombre, precio, descuento, disponible FROM producto WHERE nombre = ?', [nombre]);
    const product = rows.length ? mapProductRow(rows[0]) : { name: nombre, price: precio, discount: desc };
    res.status(201).json(product);
  } catch (err) {
    console.error('[catalogo][POST] Error:', err);
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

appCatalog.listen(8000, () => {
  console.log('[catalog] Servicio catálogo activo en http://localhost:8000/catalogo');
});

// =========================
// App 2: Órdenes/Carrito (puerto 8082)
// =========================
const appOrder = express();
appOrder.use(cors());
appOrder.use(express.json());

// Carrito simple en memoria (best-effort)
let CART = [];

appOrder.post('/cart/items', (req, res) => {
  const { productId, quantity } = req.body || {};
  if (!productId || !quantity) return res.status(400).json({ error: 'Campos faltantes' });
  const existing = CART.find((i) => i.productId === productId);
  if (existing) existing.quantity += Number(quantity);
  else CART.push({ productId, quantity: Number(quantity) });
  res.json({ ok: true, cart: CART });
});

appOrder.patch('/cart/items/:id', (req, res) => {
  const id = req.params.id;
  const { quantity } = req.body || {};
  CART = CART.map((i) => (i.productId === id ? { ...i, quantity: Number(quantity || 0) } : i)).filter((i) => i.quantity > 0);
  res.json({ ok: true, cart: CART });
});

appOrder.delete('/cart/items/:id', (req, res) => {
  const id = req.params.id;
  CART = CART.filter((i) => i.productId !== id);
  res.json({ ok: true, cart: CART });
});

appOrder.delete('/cart', (req, res) => {
  CART = [];
  res.json({ ok: true });
});

// Checkout: crea pedidos y pagos asociados en BD
appOrder.post('/checkout', async (req, res) => {
  try {
    const { items, customer } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items faltantes' });
    }
    const pedidos = [];
    for (const it of items) {
      const pid = String(it.id || '').trim();
      const qty = Number(it.quantity || 1);
      let productoNombre = pid;
      let precio = 0;

      // Resolver producto por id numérico o por nombre
      if (/^\d+$/.test(pid)) {
        const [rows] = await pool.query('SELECT nombre, precio FROM producto WHERE id = ?', [Number(pid)]);
        if (rows.length) {
          productoNombre = rows[0].nombre;
          precio = Number(rows[0].precio);
        }
      } else {
        const [rows] = await pool.query('SELECT nombre, precio FROM producto WHERE nombre = ?', [pid]);
        if (rows.length) {
          productoNombre = rows[0].nombre;
          precio = Number(rows[0].precio);
        }
      }

      const valor = Number((precio * qty).toFixed(2));
      const codigo = uuidv4();
      const fechaEntrega = new Date();
      fechaEntrega.setDate(fechaEntrega.getDate() + 5);
      const fechaEntregaStr = fechaEntrega.toISOString().split('T')[0];

      await pool.query(
        'INSERT INTO pedido (codigo, producto, valor, color_tela, fecha_entrega) VALUES (?, ?, ?, ?, ?)',
        [codigo, productoNombre, valor, null, fechaEntregaStr]
      );

      const pagoId = uuidv4();
      await pool.query(
        'INSERT INTO pago (id, pedido_id, valor_pedido, estado) VALUES (?, ?, ?, ?)',
        [pagoId, codigo, valor, 'PENDIENTE']
      );

      pedidos.push({ codigo, producto: productoNombre, valor, pagoId });
    }

    CART = [];
    res.json({ ok: true, pedidos, customer });
  } catch (err) {
    console.error('[order][checkout] Error:', err);
    res.status(500).json({ error: 'Error al procesar el checkout' });
  }
});

appOrder.listen(8082, () => {
  console.log('[order] Servicio órdenes activo en http://localhost:8082');
});

// =========================
// App 3: Autenticación (puerto 8080)
// =========================
const appAuth = express();
appAuth.use(cors());
appAuth.use(express.json());

// Registro de usuario
appAuth.post('/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};
    const nombre = String(name || '').trim();
    const correo = String(email || '').trim().toLowerCase();
    const pass = String(password || '').trim();
    const rol = String(role || '').trim().toUpperCase();

    if (!correo || !pass) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    const rolFinal = rol === 'ADMIN' ? 'ADMIN' : 'USER';

    await pool.query(
      'INSERT INTO usuario (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      [nombre || null, correo, pass, rolFinal]
    );

    const [rows] = await pool.query('SELECT id, nombre, email, rol FROM usuario WHERE email = ?', [correo]);
    const u = rows && rows[0] ? rows[0] : { nombre, email: correo, rol: rolFinal };
    return res.status(201).json({ user: { id: String(u.id || ''), name: u.nombre, email: u.email, role: u.rol }, token: 'demo-token' });
  } catch (err) {
    console.error('[auth][register] Error:', err);
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email ya registrado' });
    }
    return res.status(500).json({ error: 'Error al registrar usuario' });
  }
});

// Login de usuario
appAuth.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const correo = String(email || '').trim().toLowerCase();
    const pass = String(password || '').trim();
    if (!correo || !pass) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    const [rows] = await pool.query('SELECT id, nombre, email, rol, password FROM usuario WHERE email = ?', [correo]);
    if (!rows.length) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const user = rows[0];
    if (String(user.password) !== pass) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    return res.json({ user: { id: String(user.id), name: user.nombre, email: user.email, role: user.rol }, token: 'demo-token' });
  } catch (err) {
    console.error('[auth][login] Error:', err);
    return res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

appAuth.listen(8080, () => {
  console.log('[auth] Servicio auth activo en http://localhost:8080');
});