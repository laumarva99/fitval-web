# FitVal — web

Web del gimnasio FitVal hecha con React, TypeScript y Vite.
Usa Redux Toolkit y RTK Query para los datos, React Router para las páginas
y React Hook Form + Zod para los formularios.

**Web publicada:** https://fitval-laumarva.netlify.app

## Cómo arrancarla

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea el archivo `.env` a partir de `.env.example`:

   ```bash
   cp .env.example .env
   ```

3. Arranca la API falsa (json-server, puerto 3001) en una terminal:

   ```bash
   npm run api
   ```

4. Arranca la web en otra terminal:

   ```bash
   npm run dev
   ```

5. Abre http://localhost:5173

## Usuarios de prueba (json-server)

| Correo | Contraseña | Rol |
|---|---|---|
| staff@fitval.es | staff1234 | staff |
| lucia@gym.com | lucia1234 | socia |

## Comandos

| Comando | Para qué |
|---|---|
| `npm run dev` | La web en desarrollo |
| `npm run api` | La API falsa con json-server |
| `npx vitest run` | Pasar los tests |
| `npm run lint` | Revisar el código |
| `npm run build` | Versión final en `dist/` |

## Capturas

### Planes
![Planes](capturas/01-planes.png)

### Horario buscando yoga
![Horario con yoga](capturas/02-horario-yoga.png)

### Detalle de una clase
![Detalle](capturas/03-detalle.png)

### Entrar
![Login](capturas/04-login.png)

### Crear cuenta
![Registro](capturas/05-registro.png)

### Panel del personal
![Panel](capturas/06-panel.png)


## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Buscar "yoga" daba las 7 clases (GET /classes?activity:contains=yoga → 200) | `activity:contains` es la sintaxis de json-server; mi API filtra con `@Query('activity')`, así que ignoraba el filtro | Cambié la URL de getClasses en `src/app/api.ts` a `?activity=` | Le pasé el controlador y le pregunté por qué no filtraba. Me explicó la causa y el arreglo fue bueno a la primera |
| Crear una clase daba 400: "property trainerName should not exist" | Mi CreateClassDto solo acepta activity, room, startsAt, spots y trainerId. El nombre del monitor lo pone la API a partir del trainerId | Quité trainerName del envío en `src/features/staff/CreateClassForm.tsx` y de `NewGymClass` en `src/app/types.ts` | Le pasé el DTO y el formulario. Me explicó que el nombre del monitor lo sabe la API. Bien a la primera |
| No fallaba nada, pero en Red los id llegaban como números (1, 2...) y types.ts decía string | json-server guarda los id como texto; mi API (PostgreSQL, SERIAL) los devuelve como number | Cambié `id: number` en Plan, GymClass y User (`src/app/types.ts`) y `deleteClass` a `<GymClass, number>` en `src/app/api.ts` | Me avisó al revisar la tabla del 5.4. Bien a la primera |