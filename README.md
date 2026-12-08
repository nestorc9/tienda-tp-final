# 🛍️ Vitrina · Tienda online

Trabajo práctico final del curso **Stage 1** de **Campus GT** (Generación T).

**Vitrina** es una tienda online hecha con **React + Vite**. Trae productos reales de una API pública, permite buscarlos y filtrarlos, ver el detalle de cada uno, armar un carrito que se guarda en el navegador, elegir modo claro u oscuro y finalizar la compra con un formulario que envía el pedido a la API.

> Autor: Nestor Ariel Cortez

---

## ✨ Funcionalidades

- **Inicio** con categorías destacadas y los productos mejor puntuados.
- **Catálogo** con buscador (con *debounce* y atajo de teclado `/`), filtro por categoría, orden por precio, puntaje o descuento, y paginación. Los filtros quedan en la URL, así se pueden compartir.
- **Detalle de producto** (`/productos/:id`) con galería de imágenes, stock, selector de cantidad y opiniones.
- **Carrito** con cantidades, subtotal, envío gratis desde US$ 100 y guardado en `localStorage`.
- **Checkout** con validación de datos y envío del pedido por **POST** a la API.
- **Modo claro / oscuro** que respeta la preferencia del sistema y se guarda en `localStorage`.
- **Estados de carga y error** (tarjetas *skeleton*, spinner, mensajes con botón "Reintentar" y página 404).
- **Diseño responsive** con menú hamburguesa en celulares.

## 🧰 Tecnologías

- [React 19](https://react.dev) y [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) (`react-router-dom`)
- CSS propio, sin frameworks
- [ESLint](https://eslint.org) para la calidad del código
- API pública [DummyJSON](https://dummyjson.com) (no necesita clave)

## 🚀 Cómo correrlo

Necesitás tener instalado [Node.js](https://nodejs.org) (versión 20 o superior).

```bash
# 1. Instalar las dependencias (solo la primera vez)
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
```

Después abrí en el navegador la dirección que aparece en la terminal (normalmente http://localhost:5173).

### Scripts disponibles

| Comando             | Qué hace                                                         |
| ------------------- | ---------------------------------------------------------------- |
| `npm run dev`       | Levanta la app en modo desarrollo con recarga automática.        |
| `npm run build`     | Genera la versión optimizada para publicar en la carpeta `dist`. |
| `npm run preview`   | Sirve la carpeta `dist` para probar la versión final.            |
| `npm run lint`      | Revisa el código con ESLint.                                     |
| `npm run check:api` | Script de Node.js que verifica que la API responda.              |

## 📁 Estructura del proyecto

```
├── index.html               → HTML base con metadatos SEO
├── eslint.config.js         → Reglas de ESLint
├── scripts/
│   └── check-api.js         → Script de Node.js
└── src/
    ├── main.jsx             → Punto de entrada: Router + Providers
    ├── App.jsx              → Definición de rutas
    ├── index.css            → Variables, dark mode y estilos base
    ├── App.css              → Estilos de componentes, Grid, Flexbox y animaciones
    ├── layouts/Layout.jsx   → Header + <Outlet /> + Footer
    ├── pages/               → Una página por ruta
    ├── components/          → Componentes reutilizables
    ├── context/             → Contextos del carrito y del tema
    ├── hooks/               → Hooks propios (useFetch, useCart, useTheme…)
    ├── services/            → Clases para hablar con la API
    ├── models/              → Clases Product y HttpError
    └── utils/               → Funciones de formato, envío y productos
```

## 📚 Temas del curso aplicados

### Módulo 1 · Maquetación web (HTML y CSS)

| Tema                          | Dónde está                                                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| HTML semántico                | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `dl`, `time` en `Layout.jsx`, `Header.jsx`, `ProductDetail.jsx`, `Cart.jsx` |
| Atributos HTML y accesibilidad | `alt`, `loading="lazy"`, `aria-label`, `aria-expanded`, `aria-invalid`, `autoComplete` en componentes y `Checkout.jsx`                     |
| Formularios                   | `pages/Checkout.jsx`: `fieldset`, `legend`, `label`, inputs `email`/`tel`, radios, checkbox y `textarea`                                    |
| SEO y metadatos               | `index.html` (description, keywords, Open Graph, theme-color) y `hooks/useDocumentTitle.js` (título por página)                              |
| Selectores y pseudoselectores | `App.css`: `:hover`, `:focus-visible`, `:disabled`, `:nth-child()`, `:has()`, `::after`, `::placeholder`, `::selection`, selectores de atributo |
| Colores y fuentes             | Paleta en variables (`index.css`) y fuente *Outfit* de Google Fonts (`index.html`)                                                           |
| Box model                     | Reset con `box-sizing: border-box`, `padding`, `margin`, `border` en `index.css`                                                            |
| Posicionamiento               | `position: sticky` (header y resumen), `absolute` (etiqueta de descuento, menú móvil, formas del hero)                                       |
| Flexbox                       | Header, botones, beneficios, formularios, carrito                                                                                           |
| CSS Grid                      | Grilla de productos con `auto-fill`/`minmax`, categorías, filtros, detalle con `grid-template-areas`                                         |
| Tematización y Dark Mode      | Variables en `:root` y `[data-theme='dark']` (`index.css`) + `context/ThemeProvider.jsx`                                                     |
| Transformaciones              | `translateY`, `scale`, `rotate` en tarjetas, botones, logo y menú hamburguesa                                                               |
| Animaciones con keyframes     | `fade-in`, `fade-up`, `pop`, `shimmer`, `spin`, `float`, `shake` al final de `App.css`                                                      |
| Responsive                    | Media queries al final de `App.css` y `clamp()` en tamaños de letra                                                                         |

### Módulo 2 · JavaScript inicial

| Tema                              | Dónde está                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| Variables y operadores            | Cálculo del precio con descuento en `models/Product.js`, totales en `context/CartProvider.jsx`  |
| Condicionales                     | `stockStatus` en `Product.js`, `validate()` en `Checkout.jsx`, `switch` en `utils/products.js`  |
| Bucles                            | `for` en `components/RatingStars.jsx`, `for...of` en `CartProvider.jsx` y `Catalog.jsx`         |
| Funciones y arrow functions       | `utils/format.js`, `utils/shipping.js`                                                          |
| Arrays (`map`, `filter`, `find`, `sort`) | `CartProvider.jsx`, `utils/products.js`, todas las listas de las páginas                 |
| Objetos literales                 | `CATEGORY_NAMES` y `SORT_OPTIONS` en `utils/products.js`, `INITIAL_FORM` en `Checkout.jsx`      |
| Callbacks                         | Funciones que se pasan a `sort`, `map`, `setTimeout` y la prop `onAdd` de `ProductCard`         |
| DOM, contenido y atributos        | `ThemeProvider.jsx` (`setAttribute`, `querySelector`), `useDocumentTitle.js` (`document.title`) |
| `classList` / clases dinámicas    | `classList.add` en `ThemeProvider.jsx`; clases `is-open`, `is-active`, `is-added` en componentes |
| Eventos                           | Atajo de teclado `/` con `addEventListener` en `Catalog.jsx`                                    |

### Módulo 3 · JavaScript intermedio y React

| Tema                       | Dónde está                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Node.js                    | `scripts/check-api.js` (se corre con `npm run check:api`)                                                     |
| `export` / `import` (ESM)  | Todo el proyecto. El script de Node reutiliza las mismas clases que React                                    |
| Scripts npm y linters      | `package.json` (`dev`, `build`, `lint`, `preview`, `check:api`) y `eslint.config.js`                         |
| `useState`                 | Formularios, cantidad, galería, menú móvil, filtros                                                          |
| `useEffect`                | `hooks/useFetch.js`, guardado en `localStorage`, debounce del buscador, scroll al cambiar de página          |
| `useContext`               | `context/` + `hooks/useCart.js` y `hooks/useTheme.js`                                                        |
| `useRef`                   | Foco del buscador (`Catalog.jsx`), id del `setTimeout` (`ProductDetail.jsx`), foco del primer error (`Checkout.jsx`) |
| `useCallback`              | Funciones del carrito y del tema, *fetchers* de `useFetch` y `onAdd` junto con `memo` en `ProductCard.jsx`   |
| React Router               | `App.jsx` (rutas anidadas), `Layout.jsx` (`<Outlet />`), `Header.jsx` (`NavLink`)                             |
| `useParams`                | `pages/ProductDetail.jsx` lee el `:id` del producto                                                           |
| `useNavigate`              | Botón "Volver" en `ProductDetail.jsx` y redirección después de comprar en `Checkout.jsx`                     |
| Conectar con APIs          | `services/ProductService.js` y `services/OrderService.js`                                                    |
| POO: clases y herencia     | `HttpClient` → `ProductService` / `OrderService`; `Error` → `HttpError`; modelo `Product`                    |
| `try` / `catch`            | `services/HttpClient.js`, `hooks/useFetch.js`, `Checkout.jsx`, `CartProvider.jsx`                            |
| `async` / `await`          | Todos los servicios, `useFetch.js` y el envío del formulario                                                  |
| Fetch GET y POST           | GET de productos y categorías; POST a `/carts/add` al confirmar la compra                                     |
| HTTP                       | Manejo de códigos de estado (`response.ok`, 404, 5xx) en `HttpClient.js` y página "producto no existe"        |

### Módulo 4 · Proyecto real

Estructura por carpetas, componentes reutilizables, hooks propios, manejo de errores, accesibilidad, diseño responsive y una app lista para publicar en Netlify o Vercel.

## 🌐 Publicarlo

- **Vercel**: el archivo `vercel.json` ya está configurado.
- **Netlify**: el archivo `public/_redirects` ya está configurado.

En los dos casos el comando de build es `npm run build` y la carpeta a publicar es `dist`.

## 📝 Notas

- Los nombres y descripciones de los productos vienen de DummyJSON y están en inglés. Las categorías se traducen al español en `utils/products.js`.
- DummyJSON **simula** el POST: responde como si guardara el pedido pero no lo guarda de verdad. No se cobra nada.
