# Bases de Datos para Programación Móvil

https://andresfelipeoq.github.io/Bases-de-Datos-para-Programacion-Movil/

Página web educativa, dinámica y responsive sobre bases de datos para aplicaciones móviles. Cada módulo es un botón desplegable con temas explicados (qué es, por qué es importante y futuro), ejemplos de código y un laboratorio interactivo.

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero
Canal: https://www.youtube.com/@TecnicosUdeCaldas

## Tecnologías

La página fue creada con HTML5, CSS3 y JavaScript puro, sin librerías ni frameworks externos.

## Estructura

```
index.html   Estructura de la página
styles.css   Estilos, tema claro y oscuro, animaciones
script.js    Contenido, laboratorios y lógica
README.md    Documentación
```

## Módulos

1. Introducción a las Bases de Datos para Aplicaciones Móviles
2. Modelado de Datos para Aplicaciones Móviles
3. Integración de Bases de Datos en Aplicaciones Móviles
4. Consultas y Operaciones en Bases de Datos Móviles
5. Optimización y Rendimiento de Bases de Datos Móviles
6. Proyecto Final de Integración de Base de Datos en Aplicación Móvil

## HTML: etiquetas principales

- Estructura: `<!DOCTYPE html>`, `<html lang>`, `<head>`, `<body>`
- Metadatos: `<meta charset>`, `<meta name="viewport">`, `<meta name="description">`, `<title>`, `<link>`
- Semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Contenido: `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<p>`, `<a>`, `<span>`, `<strong>`, `<pre>`, `<code>`, `<table>`
- Formularios: `<input>` (search, text, number, password, checkbox), `<label>`, `<button>`
- Atributos de datos y accesibilidad: `data-theme`, `data-n`, `aria-expanded`, `aria-label`, `aria-hidden`

## CSS: técnicas y selectores

- Variables personalizadas en `:root` (`--blue`, `--bg`, `--card`) y redefinición para el tema oscuro con el selector de atributo `[data-theme=dark]`
- Selectores de elemento, clase, id, descendiente (`.topic h3`), combinados (`.module.open .panel`), de pseudoclase (`:hover`, `:focus`, `:nth-child`) y de atributo
- Flexbox para barras, botones y chips
- CSS Grid para el héroe y el despliegue animado con `grid-template-rows: 0fr` a `1fr`
- Animaciones con `@keyframes`, `transition`, `transform`, `filter: blur`, `backdrop-filter`
- Funciones: `var()`, `clamp()`, `color-mix()`, `linear-gradient()`
- Diseño responsive con media queries y `prefers-reduced-motion`
- Posicionamiento: `sticky`, `fixed`, `absolute`

## JavaScript: conceptos utilizados

- Modo estricto (`"use strict"`)
- Variables y constantes: `const`, `let`
- Arreglos de objetos con el contenido de los módulos y objetos con los laboratorios
- Funciones, funciones flecha, funciones autoejecutadas y funciones asíncronas (`async` y `await`)
- Métodos de arreglos: `forEach`, `map`, `filter`, `find`, `push`, `pop`, `Array.from`
- Estructuras: `Set`, `Map`, `Object.keys`
- DOM: `querySelector`, `querySelectorAll`, `createElement`, `appendChild`, `insertAdjacentHTML`, `classList.toggle`, `setAttribute`, `dataset`
- Eventos: `click`, `input`, `change` y delegación de eventos
- Temporizadores: `setTimeout` y `setInterval`
- APIs del navegador: `IntersectionObserver`, `Web Crypto` (SHA-256), `TextEncoder`, `toLocaleString`
- Plantillas de contenido generadas dinámicamente desde datos

## Funcionalidades

- Módulos desplegables con animación y aparición al hacer scroll
- Modo claro y modo oscuro
- Texto animado tipo máquina de escribir y contadores animados
- Barra de progreso, buscador de temas y botones para abrir o cerrar todos
- Seis laboratorios: selector de tipo de base de datos, normalización de tablas, simulador sin conexión con hash de contraseña, mini base de datos con INSERT, UPDATE, DELETE y SELECT, simulador de índices y caché, y lista de entrega del proyecto
- Botón de enlace a los cursos completos en YouTube

## Autor

Andrés Felipe Osorio Quintero, Ingeniero de Software.
