# TP API Boardgames

API REST desarrollada con Node.js, Express, TypeScript y MongoDB para gestionar una colección personal de juegos de mesa.

Cada usuario puede registrarse, iniciar sesión y administrar su propia colección de juegos mediante autenticación JWT.

## Tecnologías

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt
- CORS

## API online

La API está desplegada en Render:

`https://tp-api-boardgames.onrender.com`

Endpoint de prueba:

`GET /`

## Autenticación

La API utiliza JWT.

Luego de iniciar sesión, el servidor devuelve un token que debe enviarse en las rutas protegidas mediante:

`Authorization: Bearer TOKEN`

Cada usuario solamente puede acceder, modificar y eliminar sus propios juegos.

## Endpoints de usuarios

### Registrar usuario

`POST /users/register`

### Iniciar sesión

`POST /users/login`

## Endpoints de juegos

Todas las rutas de juegos requieren autenticación.

### Obtener juegos

`GET /games`

Permite filtros mediante query params:

- `status`
- `favorite`
- `title`
- `category`
- `sortBy`
- `order`

### Obtener juego por ID

`GET /games/:id`

### Crear juego

`POST /games`

### Actualizar juego

`PATCH /games/:id`

### Eliminar juego

`DELETE /games/:id`

## Modelo de juego

Un juego puede contener:

- `title`
- `description`
- `minPlayers`
- `maxPlayers`
- `playTime`
- `category`
- `imageUrl`
- `status`
- `favorite`
- `owner`

El campo `owner` se asigna automáticamente a partir del usuario autenticado y no puede modificarse desde el cliente.

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
PORT=3000
URI_DB=
JWT_SECRET=
```

El archivo `.env` está excluido del repositorio mediante `.gitignore`.

## Instalación

Clonar el repositorio e instalar las dependencias:

```bash
npm install
```

Ejecutar en desarrollo:

```bash
npm run dev
```

Compilar TypeScript:

```bash
npm run build
```

Ejecutar la versión compilada:

```bash
npm start
```

## Base de datos

La aplicación utiliza MongoDB Atlas en producción.

Los juegos se relacionan con su usuario mediante el campo `owner`, permitiendo que cada cuenta tenga una colección independiente.

## Deploy

- [Frontend en Vercel](https://tp-frontend-boardgames.vercel.app/)
- [Backend en Render](https://tp-api-boardgames.onrender.com/)

## Autor

Brian Garcia