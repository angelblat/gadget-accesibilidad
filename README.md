# Gadget de Accesibilidad (2º DAW)

Componente web reutilizable que añade un botón flotante y un panel desplegable con opciones de adaptación visual y de navegación cumpliendo las pautas WCAG 2.2 AA.

## Funcionalidades incluidas
- **Tamaño de texto:** Normal, A+ (112.5%), A++ (125%) y A+++ (150%) mediante unidades `rem`.
- **Tipografía:** Predeterminada, Atkinson Hyperlegible y Lexend.
- **Color y contraste:** Normal, Alto contraste, Modo oscuro y Escala de grises (aplicados sobre `<main>`).
- **Ayudas de navegación:** Resaltar enlaces, foco reforzado, mayor interlineado y detención de animaciones.
- **Persistencia:** Guardado automático en `localStorage` con botón **Restablecer todo**.

## Instrucciones de integración
1. Copia los archivos `gadget.css` y `gadget.js` en la carpeta de tu proyecto web.
2. Enlaza la hoja de estilos dentro de la etiqueta `<head>` de tu documento HTML:
   ```html
   <link rel="stylesheet" href="gadget.css">
