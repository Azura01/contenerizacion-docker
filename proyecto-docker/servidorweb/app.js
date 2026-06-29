const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const db = mysql.createConnection({
  host: 'mysql-db',
  user: 'root',
  password: 'rootpass',
  database: 'tienda'
});

db.connect(err => {
  if (err) { console.error('Error conectando a MySQL:', err.message); }
  else { console.log('Conectado a MySQL'); }
});

app.get('/', (req, res) => {
  res.send(`
    <h1>Servidor Web en Docker</h1>
    <img src="/logo.png" width="300">
    <h3>Clientes</h3>
    <p><a href="/formulario">Ingresar cliente</a></p>
    <p><a href="/datos">Ver clientes guardados</a></p>
    <h3>Pedidos</h3>
    <p><a href="/formulario-pedido">Ingresar pedido</a></p>
    <p><a href="/pedidos">Ver pedidos guardados</a></p>
  `);
});

app.get('/formulario', (req, res) => {
  res.send(`
    <h2>Registrar cliente</h2>
    <form method="POST" action="/guardar">
      Nombre: <input name="nombre"><br><br>
      Correo: <input name="correo"><br><br>
      Edad: <input name="edad" type="number"><br><br>
      Activo: <input name="activo" type="checkbox" value="1"><br><br>
      Saldo: <input name="saldo" type="number" step="0.01"><br><br>
      Fecha registro: <input name="fecha_registro" type="date"><br><br>
      <button type="submit">Guardar</button>
    </form>
  `);
});

app.post('/guardar', (req, res) => {
  const { nombre, correo, edad, activo, saldo, fecha_registro } = req.body;
  const sql = 'INSERT INTO clientes (nombre, correo, edad, activo, saldo, fecha_registro) VALUES (?,?,?,?,?,?)';
  db.query(sql, [nombre, correo, edad, activo ? 1 : 0, saldo, fecha_registro], (err) => {
    if (err) return res.send('Error: ' + err.message);
    res.send('Dato guardado. <a href="/formulario">Ingresar otro</a> | <a href="/datos">Ver datos</a>');
  });
});

app.get('/datos', (req, res) => {
  db.query('SELECT * FROM clientes', (err, rows) => {
    if (err) return res.send('Error: ' + err.message);
    let html = '<h2>Clientes en la base de datos</h2>';
    html += '<table border="1" cellpadding="5"><tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Edad</th><th>Activo</th><th>Saldo</th><th>Fecha</th></tr>';
    rows.forEach(r => {
      html += `<tr><td>${r.id_cliente}</td><td>${r.nombre}</td><td>${r.correo}</td><td>${r.edad}</td><td>${r.activo}</td><td>${r.saldo}</td><td>${r.fecha_registro}</td></tr>`;
    });
    html += '</table>';
    res.send(html);
  });
});

// ---- Pedidos (relacionados con clientes vía FOREIGN KEY) ----
app.get('/formulario-pedido', (req, res) => {
  db.query('SELECT id_cliente, nombre FROM clientes', (err, clientes) => {
    if (err) return res.send('Error: ' + err.message);
    let opciones = clientes.map(c => `<option value="${c.id_cliente}">${c.id_cliente} - ${c.nombre}</option>`).join('');
    res.send(`
      <h2>Registrar pedido</h2>
      <form method="POST" action="/guardar-pedido">
        Cliente: <select name="id_cliente">${opciones}</select><br><br>
        Producto: <input name="producto"><br><br>
        Cantidad: <input name="cantidad" type="number"><br><br>
        Precio total: <input name="precio_total" type="number" step="0.01"><br><br>
        Entregado: <input name="entregado" type="checkbox" value="1"><br><br>
        Fecha pedido: <input name="fecha_pedido" type="datetime-local"><br><br>
        <button type="submit">Guardar</button>
      </form>
    `);
  });
});

app.post('/guardar-pedido', (req, res) => {
  const { id_cliente, producto, cantidad, precio_total, entregado, fecha_pedido } = req.body;
  const fecha = fecha_pedido ? fecha_pedido.replace('T', ' ') + ':00' : null;
  const sql = 'INSERT INTO pedidos (id_cliente, producto, cantidad, precio_total, entregado, fecha_pedido) VALUES (?,?,?,?,?,?)';
  db.query(sql, [id_cliente, producto, cantidad, precio_total, entregado ? 1 : 0, fecha], (err) => {
    if (err) return res.send('Error: ' + err.message);
    res.send('Pedido guardado. <a href="/formulario-pedido">Ingresar otro</a> | <a href="/pedidos">Ver pedidos</a>');
  });
});

app.get('/pedidos', (req, res) => {
  const sql = `SELECT p.id_pedido, c.nombre AS cliente, p.producto, p.cantidad,
                      p.precio_total, p.entregado, p.fecha_pedido
               FROM pedidos p
               JOIN clientes c ON p.id_cliente = c.id_cliente`;
  db.query(sql, (err, rows) => {
    if (err) return res.send('Error: ' + err.message);
    let html = '<h2>Pedidos en la base de datos (con su cliente)</h2>';
    html += '<table border="1" cellpadding="5"><tr><th>ID</th><th>Cliente</th><th>Producto</th><th>Cantidad</th><th>Precio total</th><th>Entregado</th><th>Fecha</th></tr>';
    rows.forEach(r => {
      html += `<tr><td>${r.id_pedido}</td><td>${r.cliente}</td><td>${r.producto}</td><td>${r.cantidad}</td><td>${r.precio_total}</td><td>${r.entregado}</td><td>${r.fecha_pedido}</td></tr>`;
    });
    html += '</table>';
    res.send(html);
  });
});

app.listen(3000, () => console.log('Servidor en puerto 3000'));