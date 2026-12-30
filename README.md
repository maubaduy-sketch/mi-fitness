# Mi fitness

App personal (PWA) de gym. Detecta el día, muestra los ejercicios que tocan y dice cuándo subir de peso. Se instala en el iPhone desde Safari con "Agregar a pantalla de inicio" y funciona sin internet.

- `index.html`: la app. Guarda primero en el teléfono y sube los cambios cuando hay conexión.
- `config.js`: URL y clave pública (publishable) de Supabase, el mismo proyecto que Mis finanzas. Usa la tabla `docs`, protegida por RLS: cada usuario solo ve lo suyo.
- `sw.js` y `manifest.json`: para instalarla y que abra sin internet.
