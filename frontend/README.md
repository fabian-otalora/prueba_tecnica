# Prueba Técnica 

## Hoteles Decameron | Gestión de hoteles y habitaciones

Aplicación para registrar los hoteles de la compañía con sus datos básicos y tributarios, y asignarles tipos de habitación y acomodaciones según las reglas de negocio.

El **backend** (API en Laravel) y el **frontend** (SPA en React) están desacoplados y se comunican solo por HTTP/JSON. La base de datos esta construida en PostgreSQL


## Instalación

```bash
git clone https://github.com/fabian-otalora/prueba_tecnica.git decameron
```

```bash
cd decameron
```


## Despliegue

### 1. Base de datos (PostgreSQL)

**Opción A: con Docker (recomendada)**

```bash
docker run --name decameron-db -e POSTGRES_USER=decameron -e POSTGRES_PASSWORD=secret -e POSTGRES_DB=decameron -p 5432:5432 -d postgres:18
```

Crea también la base que usan las pruebas:

```bash
docker exec -it decameron-db createdb -U decameron decameron_test
```

**Opción B: con PostgreSQL instalado en la máquina**

```sql
CREATE USER decameron WITH PASSWORD 'secret';
CREATE DATABASE decameron OWNER decameron;
CREATE DATABASE decameron_test OWNER decameron;
```

### 2. Backend (Laravel)

```bash
cd backend
```

```bash
composer install
```

```bash
cp .env.example .env
```

```bash
php artisan key:generate
```

Edita `.env` con estos valores:

```env
APP_NAME="Hoteles Decameron"
APP_URL=http://localhost:8000
APP_LOCALE=es

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=decameron
DB_USERNAME=decameron
DB_PASSWORD=secret

FRONTEND_URL=http://localhost:5173
```

Crea las tablas y carga los catálogos (ciudades, tipos de habitación, acomodaciones y combinaciones permitidas):

```bash
php artisan migrate --seed
```

Levanta la API:

```bash
php artisan serve
```

La API queda disponible en **http://localhost:8000/api/v1**.

### 3. Frontend (React)

Abre otra terminal en la raíz del repositorio:

```bash
cd frontend
```

```bash
npm install
```

Crea `.env`:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

Levanta la aplicación:

```bash
npm run dev
```

La aplicación queda disponible en **http://localhost:5173**.

---

## Pruebas

### Backend

Las pruebas usan la base `decameron_test`, configurada en `backend/phpunit.xml`:

```xml
<env name="DB_CONNECTION" value="pgsql"/>
<env name="DB_DATABASE" value="decameron_test"/>
```

```bash
cd backend && php artisan test
```

### Frontend

```bash
cd frontend && npm run test:run
```

Para generar el reporte de cobertura:

```bash
npm run coverage
```

## Autor
Fabián Alejandro Otálora Silva

Desarrollador de Software