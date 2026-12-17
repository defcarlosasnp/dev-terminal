# Dev_Terminal

Terminal web para ver mis proyectos, su estado y mi actividad en GitHub.

**[Abrir la terminal](https://defcarlosasnp.github.io/dev-terminal/)**

## Comandos

| Comando | Qué hace |
|---|---|
| `help` | Muestra los comandos |
| `ls` | Lista los proyectos |
| `open [id]` | Abre un proyecto, por ejemplo `open lucas` |
| `health` | Revisa el estado de los sitios |
| `about` | Sobre mí |
| `clear` | Limpia la consola |

Las flechas arriba y abajo recorren los comandos anteriores.

## Desarrollo

Hecho con Vue 3, Vite y Tailwind CSS. Usa la API de GitHub para los repositorios y Open-Meteo para el clima.

```bash
npm install
npm run dev
```

Para agregar un proyecto, suma una línea en `src/data/proyectos.js`.

`npm run deploy` compila y publica el sitio en GitHub Pages.
