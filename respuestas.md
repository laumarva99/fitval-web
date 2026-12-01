## Pregunta 1

Con _redirects, Netlify siempre carga index.html (ahora mismo se ve "Hola, FitVal") y React muestra la página correcta. Sin él, Netlify no encuentra la dirección y devuelve un error 404

## Pregunta 2

Sin clearTimeout, el temporizador seguiría funcionando aunque el componente ya no esté en pantalla e intentaría cambiar un estado que ya no existe. Con la limpieza, se cancela y evitamos ese problema

## Pregunta 3

Lo que buscamos sigue apareciendo porque está guardada en la URL. Al ir hacia atrás se recuperan las búsquedas anteriores. Si usáramos useState, se perdería al recargar la página

## Pregunta 4

No se repiten las peticiones porque RTK Query guarda los resultados en caché y los reutiliza. Al pasar más de 60 segundos, la caché caduca y entonces se vuelve a pedir los datos