# NEXUS — versión inicial 0.1

Prototipo web gratuito de NEXUS. No requiere instalación ni dependencias.

## Archivos
- `index.html`: estructura de la aplicación.
- `styles.css`: identidad visual cósmica futurista.
- `app.js`: ruleta, temas de demostración, guardados, progreso y telaraña inicial.

## Probar localmente
1. Descomprime la carpeta.
2. Abre `index.html` en Chrome, Edge o Firefox.
3. Pulsa **INICIAR DESCUBRIMIENTO** y luego **DETENER**.
4. Pulsa **EXPLORAR TEMA** para ver la vista previa de investigación.
5. Marca un tema como aprendido para observar el avance inicial de la telaraña.

El progreso se guarda en el almacenamiento local del navegador (`localStorage`).

## Publicar gratis con GitHub Pages
1. Crea una cuenta gratuita en GitHub si aún no tienes una.
2. Crea un repositorio público llamado `nexus`.
3. Sube los tres archivos (`index.html`, `styles.css`, `app.js`) a la raíz del repositorio.
4. En el repositorio entra a **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Elige la rama `main`, carpeta `/ (root)` y guarda.
7. GitHub Pages publicará el sitio en una dirección similar a `https://TU-USUARIO.github.io/nexus/`.

## Estado y límites de esta versión
Este es un primer prototipo funcional de interfaz, no el producto terminado:
- Incluye 20 temas de demostración.
- La vista de investigación es una estructura preliminar, no una investigación completa.
- La telaraña tiene seis ramas ilustrativas y crecerá según los temas marcados como aprendidos.
- El progreso solo se guarda en el navegador y dispositivo actual.
- La fuente tipográfica se carga desde Google Fonts; si no hay conexión, se usarán fuentes alternativas.
- No se conecta a servicios de pago ni utiliza API de pago.
