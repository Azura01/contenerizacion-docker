# Aplicación contenerizada en Docker

Aplicación web (Node.js + Express) conectada a una base de datos relacional (MySQL),
desplegada con Docker. Cumple la Actividad Sumativa — Unidad 2 (Contenerización de Aplicaciones).

## Estructura

```
proyecto-docker/
├── basedatos/
│   ├── Dockerfile        # Imagen MySQL 8.0
│   └── init.sql          # Tablas clientes y pedidos (relación FK)
├── servidorweb/
│   ├── Dockerfile        # Imagen Node.js 18
│   ├── app.js            # Servidor Express
│   ├── package.json
│   └── public/logo.png   # Imagen mostrada vía web
└── docker-compose.yml    # Orquesta web + base de datos
```

## Base de datos

Dos tablas con dependencia (modelo entidad-relación), 7 columnas cada una con tipos variados:

- **clientes**: id_cliente (INT), nombre (VARCHAR), correo (VARCHAR), edad (TINYINT),
  activo (BOOLEAN), saldo (DECIMAL), fecha_registro (DATE)
- **pedidos**: id_pedido (INT), id_cliente (INT, FOREIGN KEY → clientes), producto (VARCHAR),
  cantidad (INT), precio_total (DECIMAL), entregado (BOOLEAN), fecha_pedido (DATETIME)

## Cómo desplegar

Requiere Docker y Docker Compose.

```bash
cd proyecto-docker
docker compose up --build
```

Esto construye ambas imágenes y levanta ambos contenedores en la misma red.
El servidor web espera a que MySQL esté listo (healthcheck) antes de arrancar.

## Uso

- http://localhost:3000/                  → página principal (muestra la imagen)
- http://localhost:3000/formulario        → ingresar clientes
- http://localhost:3000/datos             → ver clientes guardados
- http://localhost:3000/formulario-pedido → ingresar pedidos (relacionados a un cliente)
- http://localhost:3000/pedidos           → ver pedidos con su cliente (JOIN entre tablas)

## Comandos útiles

```bash
docker compose ps          # ver contenedores en ejecución
docker compose down        # detener y eliminar contenedores
docker compose down -v     # además elimina el volumen de datos
docker images              # listar imágenes
docker ps                  # listar contenedores activos
```
