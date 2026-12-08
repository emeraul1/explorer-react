# Explorer App

Aplicación web desarrollada con React, TypeScript, Vite y Tailwind CSS v4. Permite explorar países, buscarlos por nombre, filtrarlos por continente y consultar información detallada mediante rutas dinámicas.

**Aplicación publicada:** [Explorer App en Vercel](https://explorer-react-one.vercel.app)

## Características

- Carga asíncrona de países desde REST Countries.
- Estados de carga, error, reintento y resultados vacíos.
- Búsqueda por nombre de país.
- Filtro por continente con etiquetas en español.
- Contador de países encontrados.
- Tarjetas con bandera, población, región y capital.
- Mensaje alternativo cuando una bandera o un detalle no está disponible.
- Página de detalle con capital, población, región, subregión, monedas, idiomas, dominio y fronteras.
- Navegación entre países fronterizos.
- Rutas con React Router:
  - `/` — listado de países.
  - `/country/:code` — detalle de un país.
  - Ruta no encontrada.
- Diseño adaptable para móvil y escritorio.

## Alcance del listado

El listado inicial carga hasta 100 registros de REST Countries. La búsqueda por nombre y el filtro por región se aplican a esos registros. La vista de detalle consulta el país por su código, por lo que una URL directa puede mostrar un país que no aparece en el listado inicial.

## Tecnologías

- React
- TypeScript
- Vite
- Tailwind CSS v4
- React Router v6
- REST Countries API
- Vercel Functions
- Vercel
- pnpm

## Requisitos

- Node.js 22 o superior.
- pnpm.
- Variable `REST_COUNTRIES_API_KEY` configurada en Vercel.

## Instalación y ejecución

```bash
git clone https://github.com/emeraul1/explorer-react.git
cd explorer-react
pnpm install
```

Para ejecutar el proyecto localmente con la función de API:

```bash
pnpm dlx vercel dev
```

Abre la dirección indicada por Vercel, normalmente:

```text
http://localhost:3000
```

> La clave de REST Countries se configura como variable de entorno en Vercel. No debe agregarse al repositorio.

## Comandos

```bash
pnpm build
```

Genera la compilación de producción.

```bash
pnpm lint
```

Analiza el código y detecta problemas de calidad.

```bash
pnpm dlx vercel --prod
```

Publica una versión de producción en Vercel.

## Estructura del proyecto

```text
explorer-react/
├── api/
│   └── countries.ts
├── public/
│   └── capturas/
│       ├── detail.png
│       └── home.png
├── src/
│   ├── api/
│   │   └── countries.ts
│   ├── components/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   └── organisms/
│   ├── data/
│   │   └── country-codes.ts
│   ├── hooks/
│   │   ├── useCountries.ts
│   │   ├── useCountryDetail.ts
│   │   └── useSearch.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── CountryDetailPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## Organización del código

- **Atoms:** elementos pequeños como `Flag` y `Badge`.
- **Molecules:** componentes como `CountryCard`, `SearchBar` y `RegionFilter`.
- **Organisms:** componentes más completos como `CountryGrid`, `CountryDetail` y `SiteHeader`.
- **Custom Hooks:**
  - `useCountries()` obtiene el listado y controla carga, error y reintento.
  - `useSearch()` administra búsqueda, región y resultados filtrados.
  - `useCountryDetail()` obtiene el país según el código de la URL.
- **Pages:** representan las vistas principales de la aplicación.
- **API:** la función de Vercel protege la clave de REST Countries.

## Migración de Vanilla TypeScript a React

La versión Vanilla utilizaba manipulación directa del DOM, eventos manuales y hash routing. En esta versión:

- La interfaz se organizó en componentes reutilizables con props tipadas.
- El estado se administra con `useState`.
- La carga asíncrona usa `useEffect` y `AbortController`.
- La lógica se separó en custom hooks.
- La navegación se implementó con React Router y rutas dinámicas.
- La vista de detalle se obtiene mediante el parámetro `:code`.

Se reutilizaron los tipos de país y las utilidades de filtrado y formato. La lógica de consulta y navegación se adaptó a la arquitectura de React.

## Verificación

Antes de publicar se ejecutaron los siguientes comandos:

```bash
pnpm build
pnpm lint
```

La compilación se completó correctamente y el análisis no presentó errores ni advertencias.

## Capturas

### Listado de países

![Listado de países](./public/capturas/home.png)

### Detalle de un país

![Detalle de un país](./public/capturas/detail.png)

## Medición inicial con Lighthouse

- **URL analizada:** https://explorer-react-one.vercel.app
- **Fecha:** 22 de noviembre de 2026.
- **Modo:** Mobile.

| Categoría | Puntaje |
|---|---:|
| Performance | 97 |
| Accessibility | 100 |
| Best Practices | 100 |

![Resultado de Lighthouse en móvil](./public/capturas/lighthouse-mobile.png)

## Auditoría S36 · Carga diferida de rutas

- **Página evaluada:** [Inicio de Explorer App](https://explorer-react-one.vercel.app/)
- **Fecha:** 6 de diciembre de 2026. Medición inicial a las 11:50 a. m. y medición posterior a las 12:22 p. m., hora de El Salvador.
- **Configuración:** Lighthouse 13.5.0, Chrome 158, modo Navigation, perfil Desktop y limitación de red simulada.
- **Cambio evaluado:** [commit `50fd504`](https://github.com/emeraul1/explorer-react/commit/50fd504). Se aplicó `React.lazy` a las páginas de inicio y detalle, con `Suspense` para mostrar un mensaje mientras se descarga el código de la ruta.

| Indicador | Antes | Después | Interpretación |
|---|---:|---:|---|
| Rendimiento | 92 | 92 | Se mantuvo. |
| Accesibilidad | 100 | 100 | Se mantuvo. |
| Buenas prácticas | 100 | 100 | Se mantuvo. |
| SEO | 91 | 91 | Se mantuvo. |
| FCP | 0,6 s | 0,4 s | El primer contenido apareció antes. |
| LCP | 1,2 s | 0,9 s | El elemento principal apareció antes. |
| Speed Index | 1,8 s | 1,3 s | La página se completó visualmente más rápido. |
| TBT | 0 ms | 0 ms | Lighthouse no registró tiempo de bloqueo en ambas corridas. |
| CLS | 0,088 | 0,156 | Aumentó el desplazamiento visual. |

### Hallazgos priorizados

1. **Estabilidad visual.** En la segunda medición, Lighthouse registró desplazamientos en la sección «Acerca de» y en el pie de página. Es el primer punto que revisaría al cargar el listado.
2. **Caché.** El informe posterior señala un ahorro potencial de 100 KiB al mejorar la duración de la caché. Queda pendiente revisar qué recursos lo originan.
3. **JavaScript sin usar.** El informe inicial estimó un ahorro potencial de 21 KiB. La recomendación dejó de aparecer en la segunda medición.

### Evidencias

- [Informe Lighthouse antes](./docs/auditoria-s36/lighthouse-antes.html)
- [Informe Lighthouse después](./docs/auditoria-s36/lighthouse-despues.html)


### Conclusión

Separé el código de las páginas de inicio y detalle con `React.lazy` y usé `Suspense` para mostrar un indicador mientras se descarga cada página. En Network confirmé que el archivo del detalle se solicitó al abrir Afganistán desde el listado. En Lighthouse, el rendimiento general se mantuvo en 92 puntos. La segunda medición registró mejores tiempos de FCP, LCP y Speed Index, mientras que el CLS aumentó de 0,088 a 0,156. Los informes también muestran que el servidor respondió más rápido en la segunda corrida, así que la carga diferida por sí sola no explica toda la mejora de tiempos. El siguiente paso es investigar los desplazamientos que aparecen cuando se carga el listado.


## Auditoría S37 · Optimización de imágenes

Evalué el [inicio de Explorer App](https://explorer-react-one.vercel.app/) el 6 de diciembre de 2026 con Lighthouse 13.5.0, en modo Navigation, perfil Mobile y con la misma configuración de red simulada en ambas mediciones.

| Métrica | Antes | Después |
|---|---:|---:|
| Rendimiento | 97/100 | 97/100 |
| LCP | 1,5 s | 1,4 s |
| CLS | 0,099 | 0,099 |

En el [commit `a6e360f`](https://github.com/emeraul1/explorer-react/commit/a6e360f) configuré la carga inmediata para las banderas de las primeras cuatro tarjetas y la del detalle. Las demás siguen con carga diferida. Las tarjetas conservan la proporción 3:2 para reservar espacio mientras carga la imagen.

Como comparación de formatos, convertí la captura del listado de PNG (114 957 bytes) a [WebP](./docs/auditoria-s37/home.webp) (61 328 bytes). La reducción fue del **46,7 %**. El WebP se guardó como evidencia del ejercicio y queda fuera de la interfaz que se midió.

Omití `preload` porque Lighthouse identificó como LCP el párrafo de «Acerca de Explorer App» en ambas mediciones. La segunda corrida registró un LCP ligeramente menor, con el mismo puntaje de rendimiento y el mismo CLS.

[Informe Lighthouse antes](./docs/auditoria-s37/lighthouse-antes.html) · [Informe Lighthouse después](./docs/auditoria-s37/lighthouse-despues.html)
## Autor

Emerson Raúl Ventura Castillo

Proyecto académico de Diseño Web Adaptable.