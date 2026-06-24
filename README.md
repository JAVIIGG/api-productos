# API de Productos (CRUD con MongoDB) — Puntos 2 y 3

## 1. Instalar dependencias
```bash
cd api-productos
npm install
```

## 2. Configurar variables de entorno
Renombra `.env.example` a `.env` y pon tu cadena de conexión de MongoDB Atlas:
```
PORT=3000
MONGO_URI=mongodb+srv://<usuario>:<password>@cluster0.xxxxx.mongodb.net/productosdb?retryWrites=true&w=majority
```

## 3. Correr el servidor
```bash
npm run dev
```
Si todo está bien verás en la consola:
```
Conectado a MongoDB
Servidor corriendo en http://localhost:3000
```

## 4. Endpoints disponibles

| Operación | Método | URL                        | Body (JSON)                                              |
|-----------|--------|----------------------------|------------------------------------------------------------|
| Crear     | POST   | /api/products               | `{ "nombre": "Laptop", "precio": 12000, "categoria": "Electrónica" }` |
| Listar (con filtros y paginación) | GET | /api/products?nombre=&categoria=&page=&limit= | — |
| Ver uno   | GET    | /api/products/:id           | —                                                            |
| Actualizar| PUT    | /api/products/:id           | `{ "precio": 11500 }`                                       |
| Eliminar  | DELETE | /api/products/:id           | —                                                            |

### Filtros y paginación (Punto 3 / Manual #10)
El GET de listado ahora acepta estos query params, todos opcionales:
- `nombre` → busca coincidencias parciales, sin importar mayúsculas/minúsculas (ej. `?nombre=mou` encuentra "Mouse").
- `categoria` → mismo tipo de búsqueda parcial.
- `page` → número de página (por defecto `1`).
- `limit` → cuántos productos por página (por defecto `6`, para que cuadre con el frontend).

La respuesta del GET de listado ahora es un objeto, no un arreglo plano:
```json
{
  "productos": [ /* arreglo de productos de esta página */ ],
  "total": 23,
  "page": 1,
  "totalPages": 4
}
```
Esto es justo lo que espera `script.js` del frontend para mostrar "Página 1 de 4 · 23 productos".

## 5. Cómo probarlo con Postman
1. Abre Postman (o Thunder Client en VS Code).
2. Crea una petición **POST** a `http://localhost:3000/api/products`, con body tipo `raw` / `JSON`:
   ```json
   { "nombre": "Mouse", "precio": 250, "categoria": "Accesorios" }
   ```
3. Copia el `_id` que te regresa.
4. Prueba **GET** `http://localhost:3000/api/products` (debe regresar `{ productos, total, page, totalPages }`).
5. Prueba **GET** `http://localhost:3000/api/products?nombre=mou&page=1&limit=5`.
6. Prueba **GET** `http://localhost:3000/api/products/ESE_ID`.
7. Prueba **PUT** a la misma URL con el campo que quieras cambiar.
8. Prueba **DELETE** a la misma URL.

Con esto cubres las 4 operaciones CRUD (Manual #9) más filtros y paginación (Manual #10).

## Siguiente paso (puntos 4, 6 y 7)
Esta API ya queda lista para conectarse al frontend (`frontend-pwa`), que además
incluye instalación como PWA y sincronización offline.
