## Pregunta 1

Con _redirects, Netlify siempre carga index.html (ahora mismo se ve "Hola, FitVal") y React muestra la página correcta. Sin él, Netlify no encuentra la dirección y devuelve un error 404

## Pregunta 2

Sin clearTimeout, el temporizador seguiría funcionando aunque el componente ya no esté en pantalla e intentaría cambiar un estado que ya no existe. Con la limpieza, se cancela y evitamos ese problema

## Pregunta 3

Lo que buscamos sigue apareciendo porque está guardada en la URL. Al ir hacia atrás se recuperan las búsquedas anteriores. Si usáramos useState, se perdería al recargar la página

## Pregunta 4

No se repiten las peticiones porque RTK Query guarda los resultados en caché y los reutiliza. Al pasar más de 60 segundos, la caché caduca y entonces se vuelve a pedir los datos

## Pregunta 5

Sigo dentro porque el token se guarda en el localStorage y aunque se recargue la página sigue estando, pero el token es falso y una API real lo rechazaría con un 401

## Pregunta 6
Se ha borrado porque ProtectedRoute solo protege la parte visual de la web. La API comprueba el token y los permisos del usuario antes de permitir borrar una clase, esw quien la protege

## Pregunta 7

La tabla y /classes muestran los nuevos datos sin recargar la página por TK Query  que la actualiza automáticamente después de crear una clase

## Pregunta 8

La API recibe la petición, pero el navegador bloquea la respuesta porque la web y la API tienen distintos puertos y no está permitido el acceso por CORS. Postman sí funciona porque no tiene esa restricción

## Pregunta 9

El token no contiene mi rol. Por eso la web llama a GET /auth/me para saber si soy staff o member. Además, la API comprueba el token y devuelve mis datos actualizados