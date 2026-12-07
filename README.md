# 4V GYM - Aplicación de Gestión de Actividades y Monitores

Interfaz web desarrollada en **Angular** para Tablet/Ordenador orientada a la gestión de **actividades** y **monitores** del gimnasio **4V GYM**, siguiendo el diseño de Figma y la especificación OpenAPI del proyecto.

---

## Entorno de desarrollo

| Tecnología / Herramienta | Versión |
|---|---|
| **Angular / Angular CLI** | `22.2.0` / `22.2.3` |
| **TypeScript** | `6.0.2` |
| **Bootstrap** | `5.3.9` |

## Puesta en marcha en local
1. Clonar el repositorio y entrar en el proyecto:
   ```bash
   git clone https://github.com/annessuarez/4VGym
   cd 4VGym
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Arrancar el servidor de desarrollo:
   ```bash
   ng serve
   ```
   Abrir en el navegador: `http://localhost:4200/`

### Comandos útiles
- **Compilar el proyecto:** `ng build`
- **Ejecutar tests:** `ng test`

---

## Diagrama de componentes Angular

```mermaid
flowchart TD
    App["App (app-root)"]
    Header["Header (app-header)"]
    Router["RouterOutlet"]
    Footer["Footer (app-footer)"]

    Actividades["Actividades (app-actividades)"]
    Calendario["Calendario (app-calendario - MatCalendar)"]
    ActividadCard["ActividadCard (app-actividad-card)"]
    ActividadModal["ActividadModal (app-actividad-modal)"]

    Monitores["Monitores (app-monitores)"]
    MonitorCard["MonitorCard (app-monitor-card)"]
    MonitorModal["MonitorModal (app-monitor-modal)"]

    ActivityService["ActivityService (ReplaySubject)"]
    MonitorService["MonitorService (ReplaySubject)"]

    App --> Header
    App --> Router
    App --> Footer

    Router -->|/actividades| Actividades
    Router -->|/monitores| Monitores

    Actividades -->|input / output| Calendario
    Actividades -->|input / output| ActividadCard
    Actividades -->|input / output| ActividadModal
    Actividades -->|inyecta| ActivityService
    ActividadModal -->|inyecta| ActivityService
    ActividadModal -->|inyecta| MonitorService

    Monitores -->|input / output| MonitorCard
    Monitores -->|input / output| MonitorModal
    Monitores -->|inyecta| MonitorService
    Monitores -->|comprueba borrado| ActivityService
```

---

## Estructura del proyecto

```text
4VGym/
├── .github/workflows/
│   └── build-check.yml             # Workflow de GitHub Actions (CI)
├── public/img/                     # Iconos SVG exportados desde Figma
└── src/
    ├── styles.css                  # Import de Bootstrap, variables :root y clases globales
    └── app/
        ├── app.config.ts           # Providers globales (Router + HttpClient)
        ├── app.routes.ts           # Rutas (/actividades, /monitores)
        ├── models/                 # Modelos del contrato OpenAPI
        │   ├── MonitorModel.ts
        │   ├── ActivityTypeModel.ts
        │   ├── ActivityModel.ts
        │   └── ActivityNewModel.ts
        ├── services/               # Servicios con CRUD y eventos reactivos (ReplaySubject)
        │   ├── monitor-service.ts
        │   └── activity-service.ts
        └── components/
            ├── header/             # Cabecera fija con logo y título 4V GYM
            ├── footer/             # Barra inferior fija con navegación activa
            ├── actividades/        # Pantalla de actividades (fecha + 3 bloques fijos)
            ├── calendario/         # Selector de fecha con Angular Material
            ├── actividad-card/     # Tarjeta reutilizable de bloque horario (ocupado / FREE)
            ├── actividad-modal/    # Pop-up con selectores dinámicos de 1..N monitores
            ├── monitores/          # Pantalla de monitores (buscador + carrusel de 3 en 3)
            ├── monitor-card/       # Tarjeta reutilizable de monitor
            └── monitor-modal/      # Pop-up reactivo con validaciones (crear / editar)
```
---

## Integración Continua (GitHub Actions)

El repositorio incluye un flujo automático de verificación en `.github/workflows/build-check.yml` (**Verificar Compilación Angular**):

- **Cuándo se ejecuta:** En cada `push` a cualquier rama y en cada `pull_request` hacia `main`.
- **Qué comprueba:** Configura Node.js `24.21.0`, instala dependencias limpias con `npm ci` y compila la aplicación con `npx ng build`.
- **Gestión automática de errores con Issues:**
  - Si la compilación **falla**, crea la etiqueta `build-error` (si no existe) y abre automáticamente un **Issue** asignado al autor del commit con la rama, el SHA y el enlace al log del error (o comenta en el Issue abierto si vuelve a fallar).
  - Cuando la compilación vuelve a **funcionar**, comenta y **cierra automáticamente** los Issues abiertos con `build-error`.

---

## Instrucciones para continuar el desarrollo

- **Estilos y diseño:** Utilizar clases de **Bootstrap 5** en los templates HTML, reservando los `.css` de cada componente solo para estilos específicos. Todas las medidas propias se expresan en **`px`** y los colores se gestionan desde las variables `:root` en `src/styles.css`.
- **Generar nuevos elementos con Angular CLI:**
  ```bash
  ng generate component components/<nombre>
  ng generate service services/<NombreService>
  ```
- **Conexión con un backend real (API REST OpenAPI):**
  - `provideHttpClient()` ya está registrado en `src/app/app.config.ts` y todos los modelos (`Monitor`, `ActivityType`, `Activity`, `ActivityNew`) coinciden con `openapi_4vGYM.yaml`.
  - Para conectar contra un servidor real, solo es necesario inyectar `HttpClient` en `MonitorService` y `ActivityService` y sustituir los arrays en memoria por las peticiones `GET`, `POST`, `PUT` y `DELETE` a `/activity-types`, `/monitors` y `/activities`, manteniendo los `ReplaySubject` existentes para refrescar las vistas automáticamente.
- **Convención de commits:** Se utilizan prefijos semánticos (`feat:`, `fix:`, `chore:`, `docs:`).
