#!/usr/bin/env bash
#
# run.sh - Despliega la aplicación contenerizada (web + base de datos MySQL)
#
# Sirve en Linux, macOS y Windows (usando Git Bash o WSL).
#
# REQUISITOS:
#   - Docker Desktop instalado y EN EJECUCIÓN
#       Windows/macOS: https://www.docker.com/products/docker-desktop/
#       Linux:         instalar 'docker' y 'docker compose'
#   - Conexión a internet (la primera vez descarga las imágenes base)
#
# USO:
#   chmod +x run.sh   (solo la primera vez, en Linux/macOS)
#   ./run.sh
#
set -e

echo "=============================================="
echo "  Despliegue de aplicación en Docker"
echo "=============================================="

# 1. Verificar que Docker está instalado
if ! command -v docker >/dev/null 2>&1; then
  echo "[ERROR] Docker no está instalado."
  echo "        Instala Docker Desktop y vuelve a intentarlo."
  exit 1
fi

# 2. Verificar que el demonio de Docker está corriendo
if ! docker info >/dev/null 2>&1; then
  echo "[ERROR] Docker está instalado pero no se está ejecutando."
  echo "        Abre Docker Desktop (o inicia el servicio docker) y reintenta."
  exit 1
fi

# 3. Detectar el comando de compose disponible
if docker compose version >/dev/null 2>&1; then
  COMPOSE="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
  COMPOSE="docker-compose"
else
  echo "[ERROR] No se encontró Docker Compose."
  exit 1
fi

# 4. Situarse en la carpeta del script (donde está docker-compose.yml)
cd "$(dirname "$0")"

echo "[OK] Docker detectado. Construyendo y levantando contenedores..."
echo ""

# 5. Construir imágenes y levantar contenedores
$COMPOSE up --build -d

echo ""
echo "=============================================="
echo "  Aplicación desplegada correctamente"
echo "=============================================="
echo "  Web principal:   http://localhost:3000/"
echo "  Form clientes:    http://localhost:3000/formulario"
echo "  Ver clientes:     http://localhost:3000/datos"
echo "  Form pedidos:     http://localhost:3000/formulario-pedido"
echo "  Ver pedidos:      http://localhost:3000/pedidos"
echo "=============================================="
echo ""
echo "  Ver contenedores:  $COMPOSE ps"
echo "  Detener todo:      $COMPOSE down"
echo "=============================================="
