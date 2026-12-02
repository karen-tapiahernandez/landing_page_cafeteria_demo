# Cafetería

## Qué es

Prototipo de landing page estática, en español, para una cafetería ficticia, hecho con HTML y CSS nativos.  
Actualmente muestra el hero; menú, horarios, ubicación y contacto están como secciones vacías.

## Cómo abrir la página

Abrí `index.html` directamente en un navegador moderno. No requiere servidor local.

## Requisitos

- Un navegador moderno para ver la página.
- Node.js y npm para instalar las dependencias y ejecutar los tests.

## Instalación

Desde la carpeta del proyecto, instalá las dependencias de desarrollo:

```sh
npm install
```

## Cómo correr los tests

Ejecutá los tests una vez:

```sh
npm test
```

Para mantener Vitest en modo interactivo:

```sh
npm run test:watch
```

Ambos scripts están definidos en `package.json`. El test actual comprueba que `index.html` carga la estructura principal y las secciones con sus IDs.

## Estructura del proyecto

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/                 (vacío por ahora)
├── tests/
│   └── index.test.js
├── vitest.config.js
├── package.json
├── package-lock.json
└── LICENSE
```

## Decisiones de diseño

- Enfoque mobile first, con un breakpoint en 768 px.
- Paleta: crema `#f7f1e8`, café `#35251e`, terracota `#a64f35`, salvia `#68745a` y blanco `#ffffff`.
- Tipografía de títulos: `Georgia`, con alternativas serif del sistema.
- Tipografía de interfaz: `system-ui`, con alternativas sans serif del sistema.
- No se usan frameworks ni dependencias de producción.

## Licencia

GNU General Public License, versión 3. Consultá el archivo `LICENSE` para los términos completos.
