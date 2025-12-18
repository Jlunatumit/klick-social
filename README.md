# Klick Social

<p align="center">
  <strong>Plataforma E-Commerce</strong>
</p>

<p align="center">
  <a href="#-características">Características</a> •
  <a href="#-tecnologías">Tecnologías</a> •
  <a href="#-instalación">Instalación</a> •
  <a href="#-estructura-del-proyecto">Estructura</a> •
  <a href="#-scripts-disponibles">Scripts</a>
</p>

---

## Descripción

**Klick Social** es una plataforma e-commerce que conecta clientes, marcas/trabajadores y administradores en un ecosistema digital integrado. El proyecto está diseñado con arquitectura de roles para proporcionar experiencias personalizadas según el tipo de usuario.

### Tipos de Usuario

- **Clientes**: Navegación y compra de productos
- **Marcas/Workers**: Gestión de productos, inventario y ventas
- **Administradores**: Panel de control, dashboards y administración general

---

## Características

### Para Clientes

- Navegación de productos y categorías
- Búsqueda y filtrado avanzado
- Proceso de checkout seguro

### Para Marcas/Workers

- Creación y edición de productos
- Panel de ventas y estadísticas
- Administración de multimedia

### Para Administradores

- Dashboard completo con métricas
- Gestión de usuarios y roles
- Administración de categorías y productos
- Configuración del sistema

---

## Tecnologías

Este proyecto está construido con las siguientes tecnologías:

### Frontend

- **React 19**
- **TypeScript**
- **Vite 7**
- **Tailwind CSS 4**
- **HeroUI**
- **Framer Motion**
- **React Router DOM**
- **Zustand**

### Herramientas de Desarrollo

- **Vitest** - Testing framework
- **ESLint** - Linting y calidad de código
- **Bun** - Runtime y gestor de paquetes ultrarrápido

### Backend

- **Laravel** - Framework PHP (en desarrollo separado)

---

## Instalación

### Prerrequisitos

- **Bun** v1.0 o superior (recomendado)
- Alternativamente: Node.js v18+ con npm/yarn/pnpm

### Pasos de Instalación

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/Jlunatumit/klick-social.git
   cd klick-social
   ```

2. **Instala las dependencias**

   Con Bun (recomendado):

   ```bash
   bun install
   ```

   Con npm/yarn/pnpm:

   ```bash
   npm install
   # o
   yarn install
   # o
   pnpm install
   ```

3. **Configura las variables de entorno**

   ```bash
   cp .env.example .env
   ```

   Edita el archivo `.env` con tus configuraciones:

   ```env
   VITE_API_URL=http://localhost:8000/api
   VITE_APP_NAME=Klick Social
   VITE_APP_ENV=development
   ```

4. **Inicia el servidor de desarrollo**

   Con Bun:

   ```bash
   bun run dev
   ```

   Con npm/yarn/pnpm:

   ```bash
   npm run dev
   # o
   yarn dev
   # o
   pnpm dev
   ```

5. **Abre tu navegador**
   ```
   http://localhost:5173
   ```

---

## Estructura del Proyecto

```
klick-social/
├── public/                 # Archivos públicos estáticos
├── src/
│   ├── assets/            # Recursos (imágenes, iconos, fonts)
│   ├── components/        # Componentes reutilizables
│   │   ├── auth/         # Componentes de autenticación
│   │   └── index.ts      # Barrel exports
│   ├── hooks/            # Custom React Hooks
│   │   └── useAuth.ts    # Hook de autenticación
│   ├── layouts/          # Layouts de página
│   │   └── admin/        # Layout para administradores
│   ├── pages/            # Páginas/Vistas de la aplicación
│   │   ├── FeedPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   └── index.ts
│   ├── routes/           # Configuración de rutas
│   │   ├── AppRouter.tsx # Router principal
│   │   └── paths.ts      # Definición de rutas
│   ├── services/         # Servicios y API calls
│   ├── store/            # Estado global (Zustand)
│   │   └── useAuthStore.ts
│   ├── styles/           # Estilos globales
│   ├── types/            # Definiciones TypeScript
│   │   ├── auth.ts
│   │   └── index.ts
│   ├── App.tsx           # Componente raíz
│   ├── App.css
│   ├── main.tsx          # Punto de entrada
│   └── index.css
├── .env.example          # Variables de entorno de ejemplo
├── .gitignore
├── bun.lock              # Lock file de Bun
├── eslint.config.js      # Configuración ESLint
├── index.html            # HTML principal
├── package.json
├── tsconfig.json         # Configuración TypeScript
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts        # Configuración Vite
```

---

## Scripts Disponibles

| Comando           | Descripción                            |
| ----------------- | -------------------------------------- |
| `bun run dev`     | Inicia el servidor de desarrollo       |
| `bun run build`   | Compila la aplicación para producción  |
| `bun run preview` | Vista previa de la build de producción |
| `bun run lint`    | Ejecuta el linter (ESLint)             |
| `bun run test`    | Ejecuta los tests con Vitest           |

> **Nota:** Puedes sustituir `bun` por `npm`, `yarn` o `pnpm` según tu preferencia.

---

## Autenticación y Roles

El sistema implementa autenticación basada en roles con las siguientes características:

- **JWT Tokens** para sesiones seguras
- **Protección de rutas** según tipo de usuario
- **Refresh tokens** para mantener sesiones activas
- **Middleware de autorización** para recursos específicos

### Roles Disponibles

- `client` - Usuario cliente
- `brand` / `worker` - Marca o trabajador
- `admin` - Administrador del sistema

---

## Variables de Entorno

Consulta el archivo `.env.example` para ver todas las variables disponibles:

| Variable        | Descripción             | Ejemplo                     |
| --------------- | ----------------------- | --------------------------- |
| `VITE_API_URL`  | URL de la API backend   | `http://localhost:8000/api` |
| `VITE_APP_NAME` | Nombre de la aplicación | `Klick Social`              |
| `VITE_APP_ENV`  | Ambiente de ejecución   | `development`               |

---

## Testing

El proyecto utiliza **Vitest** para testing:

```bash
# Ejecutar tests
bun run test

# Ejecutar tests en modo watch
bun run test --watch

# Generar reporte de cobertura
bun run test --coverage
```
