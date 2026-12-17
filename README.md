# Gala Artística de Música Docta 2026

Sitio web de la Gala Artística de Música Docta de la Escuela de Música CAM, que se realiza en Arica. Presenta la información del evento y su programa artístico.

Sitio publicado: <https://galacam2026.netlify.app/>

## Características

- Diseño adaptable a móviles y pantallas de escritorio.
- Cuenta regresiva para el inicio de la gala.
- Programa interactivo con información de participantes y repertorio.
- Enlaces a la ubicación y a las redes sociales de la academia.
- Metadatos para buscadores y vistas previas al compartir.
- Interfaz en español con soporte para navegación por teclado.

## Tecnologías

- HTML, CSS y JavaScript nativo.
- Bootstrap CSS local.
- No requiere instalación de dependencias ni proceso de compilación.

## Ejecución local

Clona el repositorio y sirve la carpeta con un servidor HTTP local. Por ejemplo, con Python:

```bash
python3 -m http.server 8000
```

Luego abre <http://localhost:8000/> en el navegador.

## Estructura

```text
.
├── index.html       # Página y metadatos del evento
├── css/
│   ├── bootstrap.min.css
│   └── style2.css   # Estilos propios
├── js/
│   ├── app2.js      # Interacciones, modales y cuenta regresiva
│   └── data.js      # Programa, participantes y repertorio
└── img/
    └── logocam.jpg  # Logo de la academia
```

Para actualizar las presentaciones, edita el arreglo `presentaciones` en `js/data.js`. La fecha, hora y ubicación también aparecen en `index.html` y en los datos estructurados del evento.

## Redes sociales

- Facebook: <https://www.facebook.com/cam.arica.31>
- Instagram: <https://www.instagram.com/cam_arica/>

## Diseño y desarrollo

**Diseñador:** Jeziel Leyton Morales  
**Profesión:** Analista de Sistemas  
**Correo:** <jeziel.leyton@gmail.com>
