# 📦 Proyecto Facturación - AdonisJS + MySQL ORM

Sistema de facturación basado en el diagrama ER con tres tablas:
**Productos**, **Clientes** y **Facturas**.

---

## 🗺️ Diagrama de la Base de Datos

```
┌──────────────┐        ┌──────────────────────┐        ┌──────────────────┐
│  Productos   │        │       Factura         │        │     Cliente      │
│──────────────│        │──────────────────────│        │──────────────────│
│ id (PK)      │◄───────│ id_producto (FK)      │───────►│ codigo (PK)      │
│ producto     │        │ codigo_cliente (FK)   │        │ nombre           │
│ cantidad     │        │                       │        │ numeroTelefono   │
└──────────────┘        └──────────────────────┘        └──────────────────┘
```

- Un **Producto** puede estar en muchas **Facturas** (1:N)
- Un **Cliente** puede tener muchas **Facturas** (1:N)
- **Factura** es la tabla pivote que une Productos con Clientes

---

## 🚀 Pasos para montar el proyecto

### 1. Crear proyecto AdonisJS

```bash
npm init adonisjs@latest facturacion-adonis
```

Cuando pregunte, selecciona:
- **Starter kit**: `api` (sin Inertia, sin autenticación)
- **Database**: `MySQL / MariaDB`

### 2. Entrar al proyecto

```bash
cd facturacion-adonis
```

### 3. Instalar dependencias de MySQL

```bash
npm i mysql2
```

### 4. Configurar variables de entorno

Copia el archivo de ejemplo y edítalo con tus datos:

```bash
cp .env.example .env
```

Edita `.env` y completa:

```
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_DB_NAME=dbfacturacion
MYSQL_USER=root
MYSQL_PASSWORD=tu_password
```

### 5. Crear la base de datos en MySQL

Conéctate a MySQL y ejecuta:

```sql
CREATE DATABASE dbfacturacion;
```

### 6. Copiar los archivos de este proyecto

Copia los archivos en las siguientes rutas dentro de tu proyecto AdonisJS:

```
database/migrations/
  ├── 1_create_productos_table.ts
  ├── 2_create_clientes_table.ts
  └── 3_create_facturas_table.ts

app/Models/
  ├── Producto.ts
  ├── Cliente.ts
  └── Factura.ts

app/Controllers/Http/
  ├── ProductosController.ts
  ├── ClientesController.ts
  └── FacturasController.ts

start/
  └── routes.ts
```

> ⚠️ El ORDEN de las migraciones importa:
> primero Productos y Clientes (sin FKs), luego Facturas (tiene FKs).

### 7. Ejecutar las migraciones

Esto crea las tres tablas en MySQL:

```bash
node ace migration:run
```

Deberías ver:
```
❯ migrated  database/migrations/1_create_productos_table
❯ migrated  database/migrations/2_create_clientes_table
❯ migrated  database/migrations/3_create_facturas_table
```

### 8. Levantar el servidor

```bash
npm run dev
```

El servidor corre en: `http://localhost:3333`

---

## 🌐 Endpoints de la API

### Productos — `/productos`

| Método | Ruta              | Descripción              | Body ejemplo                              |
|--------|-------------------|--------------------------|-------------------------------------------|
| GET    | /productos        | Lista todos los productos | —                                         |
| POST   | /productos        | Crea un producto         | `{ "producto": "Laptop", "cantidad": 5 }` |
| GET    | /productos/:id    | Ver un producto          | —                                         |
| PUT    | /productos/:id    | Actualizar producto      | `{ "cantidad": 10 }`                      |
| DELETE | /productos/:id    | Eliminar producto        | —                                         |

### Clientes — `/clientes`

| Método | Ruta               | Descripción         | Body ejemplo                                                         |
|--------|--------------------|---------------------|----------------------------------------------------------------------|
| GET    | /clientes          | Lista clientes      | —                                                                    |
| POST   | /clientes          | Crea un cliente     | `{ "codigo": "CLI-001", "nombre": "Ana", "numeroTelefono": "300..." }` |
| GET    | /clientes/:codigo  | Ver un cliente      | —                                                                    |
| PUT    | /clientes/:codigo  | Actualizar cliente  | `{ "nombre": "Ana López" }`                                          |
| DELETE | /clientes/:codigo  | Eliminar cliente    | —                                                                    |

### Facturas — `/facturas`

| Método | Ruta              | Descripción           | Body ejemplo                                              |
|--------|-------------------|-----------------------|-----------------------------------------------------------|
| GET    | /facturas         | Lista facturas        | —                                                         |
| POST   | /facturas         | Crea una factura      | `{ "id_producto": 1, "codigo_cliente": "CLI-001" }`       |
| GET    | /facturas/:id     | Ver una factura       | —                                                         |
| PUT    | /facturas/:id     | Actualizar factura    | `{ "id_producto": 2 }`                                    |
| DELETE | /facturas/:id     | Eliminar factura      | —                                                         |

---

## 🧪 Ejemplo de prueba con curl

```bash
# 1. Crear un producto
curl -X POST http://localhost:3333/productos \
  -H "Content-Type: application/json" \
  -d '{"producto": "Monitor 24\"", "cantidad": 15}'

# 2. Crear un cliente
curl -X POST http://localhost:3333/clientes \
  -H "Content-Type: application/json" \
  -d '{"codigo": "CLI-001", "nombre": "Juan Pérez", "numeroTelefono": "3001234567"}'

# 3. Crear una factura
curl -X POST http://localhost:3333/facturas \
  -H "Content-Type: application/json" \
  -d '{"id_producto": 1, "codigo_cliente": "CLI-001"}'

# 4. Ver todas las facturas (con producto y cliente incluidos)
curl http://localhost:3333/facturas
```

---

## 📁 Estructura de archivos

```
facturacion-adonis/
├── app/
│   ├── Controllers/Http/
│   │   ├── ProductosController.ts   ← CRUD de productos
│   │   ├── ClientesController.ts    ← CRUD de clientes
│   │   └── FacturasController.ts    ← CRUD de facturas
│   └── Models/
│       ├── Producto.ts              ← Modelo con relación hasMany(Factura)
│       ├── Cliente.ts               ← Modelo con PK "codigo" + hasMany(Factura)
│       └── Factura.ts               ← Modelo con belongsTo(Producto, Cliente)
├── database/
│   └── migrations/
│       ├── 1_create_productos_table.ts
│       ├── 2_create_clientes_table.ts
│       └── 3_create_facturas_table.ts
├── start/
│   └── routes.ts                    ← Todas las rutas REST
├── .env.example                     ← Plantilla de configuración
└── README.md
```
