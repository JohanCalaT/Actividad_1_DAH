# Actividad 1 - Desarrollo de Aplicaciones Híbridas (DAH)

Proyecto de aplicación móvil híbrida desarrollada con **Ionic 7** y **Angular 21** (Standalone Architecture) para la Universidad. La aplicación gestiona Clientes, Reservas y Productos, enfocada en empresas de Almería.

## Características Principales
- **Arquitectura Standalone:** Eliminación de NgModules para componentes más ligeros.
- **Navegación Avanzada:** Uso de `RouterLink`, `NavController` y `Router.navigate`.
- **Inyección de Parámetros:** Uso de `withComponentInputBinding()` para pasar datos a las páginas de detalle.
- **TDD (Test Driven Development):** 12 pruebas unitarias satisfactorias.
- **Diseño Premium:** Interfaz personalizada con tema Indigo, uso de `ion-card` y localización 100% en español.

## Requisitos Previos
- [Node.js](https://nodejs.org/) (versión LTS recomendada).
- [Ionic CLI](https://ionicframework.com/docs/intro/cli): `npm install -g @ionic/cli`
- [Angular CLI](https://angular.io/cli): `npm install -g @angular/cli`

## Instalación

1. Clona el repositorio:
   ```bash
   git clone [url-del-repositorio]
   cd Actividad_1
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

## Ejecución

Para correr la aplicación en el navegador:
```bash
npm start
# o bien
ionic serve
```

## Pruebas

Para ejecutar las pruebas unitarias con Jasmine y Karma:
```bash
npm test
```

## Estructura del Proyecto
- `src/app/features/`: Contiene los componentes de cada funcionalidad (Login, Tabs, Detalles).
- `src/app/shared/`: Componentes y servicios compartidos.
- `src/theme/`: Estilos personalizados y variables de diseño.
- `src/app/app.routes.ts`: Configuración global de rutas.

---
© 2026 - Universidad - Desarrollo de Aplicaciones Híbridas
