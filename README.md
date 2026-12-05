# 4V GYM - Aplicación de Gestión de Actividades y Monitores

Interfaz web desarrollada en **Angular** para Tablet/Laptop orientada a la gestión de **actividades** y **monitores** del gimnasio **4V GYM**, siguiendo el diseño de Figma y la especificación OpenAPI del proyecto.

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

### Estructura de carpetas actual

```text
4VGym/
├── .github/workflows/
│   └── build-check.yml        # Workflow de GitHub Actions (CI)
├── public/img/                # Iconos SVG exportados desde Figma
└── src/
    ├── styles.css             # Import de Bootstrap, variables :root y clases globales
    └── app/
        ├── app.config.ts      # Providers globales (Router + HttpClient)
        ├── app.routes.ts      # Rutas (/actividades, /monitores)
        ├── models/            # Clases de datos (Monitor, Activity, ActivityType)
        ├── services/          # Servicios (MonitorService con CRUD y datos de prueba)
        └── components/
            ├── header/        # Cabecera fija con logo y título 4V GYM
            ├── footer/        # Barra de navegación inferior fija con estado activo
            ├── actividades/   # Vista de gestión de actividades (en desarrollo)
            ├── monitores/     # Vista principal de monitores (en desarrollo)
            └── monitor-card/  # Tarjeta reutilizable de monitor (input/output)
```
---

## Integración Continua (GitHub Actions)

El repositorio incluye un flujo automático de verificación en `.github/workflows/build-check.yml` (**Verificar Compilación Angular**):

- **Cuándo se ejecuta:** En cada `push` a cualquier rama y en cada `pull_request` hacia `main`.
- **Qué comprueba:** Configura Node.js `24.21.0`, instala dependencias limpias con `npm ci` y compila la aplicación con `npx ng build`.
- **Gestión automática de errores con Issues:**
  - Si la compilación **falla**, el workflow crea (si no existe) la etiqueta `build-error` y abre automáticamente un **Issue** asignado al autor del commit con la rama, el SHA y el enlace al log del error (si ya hay un Issue abierto, añade un comentario con el nuevo fallo).
  - Cuando un commit posterior vuelve a **compilar correctamente**, el workflow comenta y **cierra automáticamente** los Issues abiertos con la etiqueta `build-error`.

---
