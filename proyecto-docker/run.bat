@echo off
REM ============================================================
REM  run.bat - Despliega la aplicacion en Docker (Windows CMD)
REM
REM  REQUISITOS:
REM    - Docker Desktop instalado y EN EJECUCION
REM      https://www.docker.com/products/docker-desktop/
REM    - Conexion a internet (la primera vez descarga imagenes)
REM
REM  USO: doble clic en run.bat  o  escribir  run.bat  en la consola
REM ============================================================

echo ==============================================
echo   Despliegue de aplicacion en Docker
echo ==============================================

REM 1. Verificar que Docker esta corriendo
docker info >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Docker no esta instalado o no se esta ejecutando.
  echo         Abre Docker Desktop y vuelve a intentarlo.
  pause
  exit /b 1
)

REM 2. Ir a la carpeta del script
cd /d "%~dp0"

echo [OK] Docker detectado. Construyendo y levantando contenedores...
echo.

docker compose up --build -d
if errorlevel 1 (
  echo [ERROR] Fallo el despliegue.
  pause
  exit /b 1
)

echo.
echo ==============================================
echo   Aplicacion desplegada correctamente
echo ==============================================
echo   Web principal:  http://localhost:3000/
echo   Form clientes:   http://localhost:3000/formulario
echo   Ver clientes:    http://localhost:3000/datos
echo   Form pedidos:    http://localhost:3000/formulario-pedido
echo   Ver pedidos:     http://localhost:3000/pedidos
echo ==============================================
echo   Detener todo:   docker compose down
echo ==============================================
pause
