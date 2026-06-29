USE tienda;

CREATE TABLE clientes (
  id_cliente     INT AUTO_INCREMENT PRIMARY KEY,
  nombre         VARCHAR(100) NOT NULL,
  correo         VARCHAR(120),
  edad           TINYINT,
  activo         BOOLEAN DEFAULT TRUE,
  saldo          DECIMAL(10,2),
  fecha_registro DATE
);

CREATE TABLE pedidos (
  id_pedido     INT AUTO_INCREMENT PRIMARY KEY,
  id_cliente    INT,
  producto      VARCHAR(100),
  cantidad      INT,
  precio_total  DECIMAL(10,2),
  entregado     BOOLEAN DEFAULT FALSE,
  fecha_pedido  DATETIME,
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
);
