# CRUD de productos — Express + MySQL

API REST en Node.js con Express y `mysql2` que implementa el CRUD de la tabla `productos`, relacionada con `categorias`. Usa SQL directo con placeholders `?` (sin ORM) y rutas que delegan en controladores.

## Estructura

```
crud-productos-express/
├─ index.js                          # punto de entrada
├─ db.js                             # conexión a MySQL (lee .env)
├─ database.sql                      # tablas y datos de prueba
├─ controllers/
│  └─ productos.controller.js
└─ routes/
   └─ productos.routes.js            # delega en el controlador
```

## Instalación

Requisitos: Node.js 18 o superior y MySQL 8.

```
npm install
mysql -u root -p < database.sql
cp .env.example .env      # y escribe tu contraseña de MySQL
npm start
```

## Endpoints

| Método | Ruta | SQL | Respuesta |
|---|---|---|---|
| GET | /productos | SELECT + LEFT JOIN categorias | 200 + lista con el nombre de la categoría |
| GET | /productos/:id | SELECT | 200 + producto · 404 si no existe |
| POST | /productos | INSERT | 201 + producto creado · 400 si los datos o la categoría no son válidos |
| PUT | /productos/:id | UPDATE | 200 `{"actualizado":true}` · 400 · 404 |
| DELETE | /productos/:id | DELETE | 204 No Content · 404 |

Ejemplo de `GET /productos`:

```json
{ "id": 1, "nombre": "Café", "precio": 35, "categoria": "Bebidas" }
```

## Prueba rápida

```
curl http://localhost:3000/productos
curl -X POST http://localhost:3000/productos -H "Content-Type: application/json" -d "{\"nombre\":\"Brownie\",\"precio\":28.5,\"categoria_id\":3}"
```
