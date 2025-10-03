# 🏙️ Street Collection - Landing Page

Una landing page moderna y atractiva para una marca de ropa urbana, construida con Next.js 15 y Tailwind CSS.

## ✨ Características

- **Hero Section**: Diseño visual impactante con gradientes y animaciones
- **Productos Destacados**: Grid responsivo con productos y descuentos
- **Promociones**: Sección de ofertas especiales con diseño atractivo
- **Newsletter**: Sistema de suscripción con validación de email
- **Footer**: Enlaces útiles y redes sociales
- **Diseño Responsivo**: Optimizado para todos los dispositivos
- **Animaciones**: Efectos hover y transiciones suaves

## 🚀 Tecnologías Utilizadas

- **Next.js 15** - Framework de React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS
- **React 19** - Biblioteca de UI

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd landingmodeltwo
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## 🎨 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── Hero.tsx              # Sección principal
│   │   ├── ProductosDestacados.tsx # Grid de productos
│   │   ├── Promociones.tsx       # Ofertas especiales
│   │   ├── Newsletter.tsx        # Suscripción
│   │   └── Footer.tsx            # Pie de página
│   ├── App.tsx                   # Componente principal
│   ├── page.tsx                  # Página de inicio
│   ├── layout.tsx                # Layout principal
│   └── globals.css               # Estilos globales
```

## 🎯 Funcionalidades

### Hero Section
- Diseño full-screen con gradientes
- Texto animado y botones de acción
- Indicador de scroll animado

### Productos Destacados
- Grid responsivo de productos
- Badges de descuento
- Efectos hover interactivos
- Imágenes de productos de Unsplash

### Promociones
- Tarjetas de ofertas especiales
- Gradientes personalizados
- Botones de acción llamativos

### Newsletter
- Formulario de suscripción funcional
- Validación de email
- Mensaje de confirmación
- Información de beneficios

## 🎨 Personalización

Puedes personalizar fácilmente:
- Colores en las clases de Tailwind
- Imágenes de productos en `ProductosDestacados.tsx`
- Textos y contenido en cada componente
- Estilos en `globals.css`

## 📱 Responsive Design

La landing page está optimizada para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Pantallas grandes (1280px+)

## 🚀 Despliegue

Para desplegar en Vercel:

```bash
npm run build
```

Luego conecta tu repositorio con Vercel para un despliegue automático.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
