# TP API Boardgames

API REST desarrollada con Node.js, Express, TypeScript y MongoDB para gestionar una colección personal de juegos de mesa.

Cada usuario puede registrarse, iniciar sesión y administrar su propia colección mediante autenticación JWT. Cada usuario solo puede ver, modificar y eliminar sus propios juegos.

## Tecnologías

- Node.js
- Express
- TypeScript
- MongoDB y Mongoose
- Zod (validación de datos)
- JWT (autenticación)
- bcrypt (encriptación de contraseñas)
- CORS

## Requisitos

- Node.js 22.18 o superior (el script de desarrollo ejecuta TypeScript directamente con Node)
- Una base de datos MongoDB (local o MongoDB Atlas)

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/BrianGGarcia/tp-api-boardgames.git
cd tp-api-boardgames
```

2. Instalar las dependencias:

```bash
npm install
```

3. Crear el archivo `.env` en la raíz del proyecto, copiando `.env.example`, y completar los valores:

```env
PORT=3000
URI_DB=mongodb://localhost:27017/boardgames
JWT_SECRET=una_clave_secreta
```

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto 3000) |
| `URI_DB` | Cadena de conexión a MongoDB |
| `JWT_SECRET` | Clave para firmar los tokens JWT |

4. Ejecutar en modo desarrollo:

```bash
npm run dev
```

Si la conexión a MongoDB falla, el servidor no se inicia.

Para compilar y ejecutar la versión de producción:

```bash
npm run build
npm start
```

## Autenticación

Luego de iniciar sesión, la API devuelve un token que debe enviarse en las rutas protegidas mediante el header:

```
Authorization: Bearer TOKEN
```

El token tiene una validez de 1 hora.

## Endpoints

### Usuarios

#### `POST /users/register`

```json
{
  "name": "Brian",
  "email": "brian@test.com",
  "password": "123456"
}
```

- `name`: mínimo 2 caracteres.
- `email`: formato válido. Se guarda en minúsculas.
- `password`: mínimo 6 caracteres.

#### `POST /users/login`

```json
{
  "email": "brian@test.com",
  "password": "123456"
}
```

Devuelve los datos del usuario y el token.

### Juegos (requieren autenticación)

#### `GET /games`

Filtros opcionales mediante query params:

| Parámetro | Ejemplo | Descripción |
|---|---|---|
| `title` | `?title=ark nova` | Busca por palabras del título |
| `status` | `?status=wishlist` | `owned` o `wishlist` |
| `favorite` | `?favorite=true` | Solo favoritos |
| `category` | `?category=Estrategia` | Filtra por categoría. `Otro` devuelve las categorías personalizadas |
| `sortBy` | `?sortBy=playTime` | `title`, `playTime` o `minPlayers` |
| `order` | `?order=desc` | `asc` (por defecto) o `desc` |

#### `GET /games/:id`

Devuelve un juego del usuario autenticado.

#### `POST /games`

```json
{
  "title": "Ark Nova",
  "description": "Juego de estrategia sobre la gestión de un zoológico.",
  "minPlayers": 1,
  "maxPlayers": 4,
  "playTime": 90,
  "category": "Estrategia",
  "imageUrl": "https://ejemplo.com/imagen.jpg",
  "status": "owned",
  "favorite": true
}
```

- Obligatorios: `title`, `minPlayers`, `maxPlayers`.
- `maxPlayers` no puede ser menor que `minPlayers`.
- `status`: `owned` (por defecto) o `wishlist`.
- Un juego en `wishlist` no puede ser favorito.
- El campo `owner` se asigna automáticamente con el usuario autenticado.

#### `PATCH /games/:id`

Se envían solo los campos a modificar:

```json
{
  "favorite": false
}
```

Para quitar la duración de un juego se envía `"playTime": null`.

#### `DELETE /games/:id`

Elimina un juego del usuario autenticado.

## Formato de respuestas

Respuesta exitosa:

```json
{
  "success": true,
  "data": {}
}
```

Error de validación (400):

```json
{
  "success": false,
  "error": "El título es obligatorio",
  "details": [
    { "field": "title", "message": "El título es obligatorio" }
  ]
}
```

Códigos utilizados:

| Código | Situación |
|---|---|
| 400 | Datos inválidos o ID con formato incorrecto |
| 401 | Token faltante, inválido o vencido / credenciales incorrectas |
| 404 | Juego o ruta no encontrados |
| 409 | Email ya registrado o juego repetido en la colección |
| 500 | Error interno del servidor |

## CORS

La API acepta peticiones desde `http://localhost:5173` y desde el frontend desplegado en Vercel. Para usar otro origen, agregarlo en la configuración de `cors` en `src/index.ts`.

Herramientas como Bruno o Postman no se ven afectadas por CORS.

## Deploy

- [Frontend en Vercel](https://tp-frontend-boardgames.vercel.app/)
- [Backend en Render](https://tp-api-boardgames.onrender.com/)

El backend en Render puede tardar unos segundos en responder la primera petición si estuvo inactivo.

## Autor

Brian Garcia