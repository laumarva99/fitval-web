# FitVal — web

Web del gimnasio FitVal hecha con React, TypeScript y Vite.
Usa Redux Toolkit y RTK Query para los datos, React Router para las páginas
y React Hook Form + Zod para los formularios.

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