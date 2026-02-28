# Acontecimientos Impersonales — Web App

Sitio web estático interactivo sobre *Los Acontecimientos Impersonales* (Rancière × Woolf), con:
- portada animada
- visualización 3D de átomos
- retrato central animado
- tarjetas de pasajes con navegación

## Tecnologías
- HTML5
- CSS3 (animaciones y diseño responsive)
- JavaScript (vanilla)
- Three.js (CDN)

## Estructura del proyecto
```text
.
├── index.html
├── styles.css
├── app.js
├── images/
│   ├── airplane_london.png
│   ├── atoms_rain.png
│   ├── clarissa_london.png
│   ├── halo_luminoso.png
│   ├── ruins_time.png
│   ├── scales_justice.png
│   ├── septimus_portrait.png
│   └── virginia_woolf_portrait.jpg
└── README.md
```

## Ejecutar localmente
No requiere instalación de dependencias.

1. Abrir `index.html` directamente en el navegador, o
2. Levantar un servidor local (recomendado):

```bash
python3 -m http.server 8000
```

Luego abrir:

```text
http://localhost:8000
```

## Publicar en GitHub Pages
1. Subir este contenido a un repositorio.
2. En GitHub: `Settings` → `Pages`.
3. En `Build and deployment`, elegir:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main` (root)
4. Guardar y esperar el enlace público.

## Notas
- El proyecto está pensado como sitio estático; no usa backend.
- Las imágenes de `images/` son necesarias para el funcionamiento visual de la app.
- Si cambias recursos CSS/JS y el navegador no refleja cambios, haz recarga forzada (`Ctrl+F5` / `Cmd+Shift+R`).
