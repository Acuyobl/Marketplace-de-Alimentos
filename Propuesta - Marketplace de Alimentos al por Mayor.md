# Propuesta: Marketplace de Alimentos al por Mayor

## 1. Resumen Ejecutivo

Plataforma digital (web + móvil) que conecta proveedores de alimentos al por mayor con compradores empresariales y consumidores finales. El modelo de negocio se basa en comisiones por venta y suscripciones premium, con un enfoque en transparencia de precios, logística flexible y trazabilidad de productos.

---

## 2. Análisis del Documento Original

| Aspecto | Estado | Observación |
|---|---|---|
| Objetivo | Definido | Claro y enfocado en B2B + B2C |
| Funciones principales | Listadas | Cubren ciclo completo: registro, catálogo, carrito, pago, logística, reseñas |
| Modelo de negocio | Esbozado | Comisión + suscripción premium + descuentos por volumen |
| Arquitectura técnica | Propuesta | React Native + React.js + Node.js + PostgreSQL/MongoDB |
| MVP | Definido | Registro, catálogo, carrito, pagos, panel admin |
| Escalabilidad | Mencionada | IA, ERP, trazabilidad, más categorías |
| Próximos pasos | Genéricos | Validación, prototipo, desarrollo, beta, escalar |

**Conclusión:** El documento es un excelente punto de partida conceptual, pero carece de desglose técnico, cronograma, estimación de costos y definición de roles.

---

## 3. Propuesta de Arquitectura Técnica Detallada

### 3.1 Frontend
| Plataforma | Tecnología | Justificación |
|---|---|---|
| Web | React.js + Next.js (SSR) | SEO, rendimiento, routing |
| Móvil | React Native (Expo) | Código compartido con web, despliegue rápido |
| UI Kit | Tailwind CSS + shadcn/ui (web) / NativeWind (móvil) | Consistencia visual, componentes reutilizables |
| Estado | Zustand + React Query | Cache optimista, manejo de estado ligero |

### 3.2 Backend
| Componente | Tecnología | Justificación |
|---|---|---|
| API | Node.js + Express + TypeScript | Tipado seguro, escalabilidad horizontal |
| ORM | Prisma | Type-safe queries, migraciones automáticas |
| Autenticación | NextAuth.js / Auth0 | Social login, 2FA, manejo de sesiones |
| Pasarelas de pago | Stripe + SINPE Móvil + PayPal | Cobertura local e internacional |
| Archivos | AWS S3 / Cloudinary | Imágenes de productos, documentos |

### 3.3 Base de Datos
| Opción | Cuándo usarla |
|---|---|
| **PostgreSQL** | Datos relacionales complejos (pedidos, inventario, usuarios) |
| **MongoDB** | Catálogos con esquemas variables (productos por categoría) |
| **Recomendación:** PostgreSQL + Redis (caché) | Consistencia transaccional + rendimiento |

### 3.4 Infraestructura
| Servicio | Proveedor | Propósito |
|---|---|---|
| Hosting | AWS (ECS + RDS) o Vercel + Neon | Escalabilidad automática |
| Almacenamiento | AWS S3 | Imágenes y documentos |
| CDN | CloudFront | Entrega rápida de assets |
| CI/CD | GitHub Actions | Despliegue continuo |

---

## 4. Desglose Funcional por Módulos

### Fase 1 — MVP (semanas 1-8)

| Módulo | Funcionalidades | Prioridad |
|---|---|---|
| **Auth** | Registro cliente/proveedor, login, recuperación contraseña, roles | Crítica |
| **Catálogo** | Listado de productos, filtros (categoría, precio, proveedor), búsqueda | Crítica |
| **Carrito** | Agregar/quitar items, ajustar cantidades al por mayor, resumen | Crítica |
| **Checkout** | Dirección, método de pago, resumen del pedido | Crítica |
| **Pagos** | Integración Stripe + SINPE Móvil + PayPal | Crítica |
| **Pedidos** | Historial, estado (pendiente, confirmado, enviado, entregado) | Alta |
| **Panel Admin** | Gestión de usuarios, productos, pedidos básico | Alta |
| **Notificaciones** | Email/SMS al crear pedido y cambiar estado | Media |

### Fase 2 — Post-MVP (semanas 9-16)

| Módulo | Funcionalidades | Prioridad |
|---|---|---|
| **Logística** | Selección de delivery/retiro, tracking, zonas de cobertura | Alta |
| **Reseñas** | Calificación (1-5), comentarios, moderación | Alta |
| **Suscripciones** | Plan gratuito vs premium, facturación recurrente | Alta |
| **Dashboard Proveedor** | Estadísticas, gestión de catálogo propio, pedidos recibidos | Alta |
| **Comparador** | Tabla comparativa de precios entre proveedores | Media |
| **Descuentos** | Cupones, descuentos por volumen, ofertas temporales | Media |
| **ERP API** | Endpoints para integración con sistemas externos | Media |

### Fase 3 — Escalamiento (semanas 17+)

| Módulo | Funcionalidades |
|---|---|
| **IA/Recomendaciones** | Productos sugeridos basados en historial de compra |
| **Trazabilidad** | QR por lote, origen, fecha de cosecha, certificaciones |
| **App Móvil Nativa** | Notificaciones push, cámara para escanear QR, geolocalización |
| **Multi-idioma** | Español, inglés, portugués |
| **Marketplace API** | API pública para integración con ERPs de clientes grandes |

---

## 5. Modelo de Datos Propuesto (Entidades Principales)

```
User (id, name, email, password, role[cliente|proveedor|admin], createdAt)
  │
  ├── Cliente (id, userId, dirección, teléfono, empresa?)
  │     └── Pedido (id, clienteId, total, estado, métodoPago, createdAt)
  │           └── DetallePedido (id, pedidoId, productoId, cantidad, precioUnitario)
  │
  └── Proveedor (id, userId, nombreComercial, descripción, logo, calificación)
        └── Producto (id, proveedorId, nombre, descripción, precio, unidad, stock, categoría, imágenes)
              └── Inventario (id, productoId, cantidadDisponible, últimoMovimiento)
        
Review (id, pedidoId, proveedorId, clienteId, calificación, comentario, fecha)
Suscripcion (id, proveedorId, plan, fechaInicio, fechaFin, estado)
Pago (id, pedidoId, monto, método, estado, transactionId, fecha)
```

---

## 6. Stack Tecnológico Recomendado

```
Frontend Web:    Next.js 14+ (App Router) + TypeScript + Tailwind CSS
Frontend Móvil:  React Native + Expo + NativeWind
Backend:         Node.js + Express + TypeScript (monorepo con Turborepo)
Base de Datos:   PostgreSQL (Neon / Supabase / AWS RDS)
Cache:           Redis (Upstash / ElastiCache)
ORM:             Prisma
Auth:            NextAuth.js
Pagos:           Stripe + SINPE Móvil API + PayPal SDK
Archivos:        AWS S3 + CloudFront
Hosting:         Vercel (web) + AWS ECS (API) o Railway.app
Monitoreo:       Sentry + LogRocket
CI/CD:           GitHub Actions
```

---

## 7. Cronograma Estimado

| Fase | Duración | Hitos |
|---|---|---|
| **Descubrimiento** | Semana 1 | Validación con 10 proveedores, definición de features críticas |
| **Prototipado** | Semanas 2-3 | Diseño UX/UI en Figma, aprobación de flujos |
| **MVP — Desarrollo** | Semanas 4-10 | Sprint 1: Auth + Catálogo, Sprint 2: Carrito + Pagos, Sprint 3: Admin + Pedidos |
| **MVP — QA** | Semana 11 | Pruebas internas, corrección de bugs |
| **Beta Cerrada** | Semanas 12-14 | 20 proveedores + 50 clientes, feedback |
| **Lanzamiento** | Semana 15 | Release público + campaña de marketing |
| **Post-MVP** | Semanas 16-24 | Logística, reseñas, suscripciones, comparador |

---

## 8. Equipo Requerido (MVP)

| Rol | Dedicación |
|---|---|
| Product Manager | Tiempo completo |
| Desarrollador Frontend (React/Next.js) | Tiempo completo |
| Desarrollador Backend (Node.js) | Tiempo completo |
| Diseñador UX/UI | Medio tiempo (semanas 1-4) |
| QA Engineer | Medio tiempo (semanas 8-12) |
| DevOps / Infra | Consultoría inicial |

---

## 9. Estimación de Costos (MVP — 4 meses)

| Concepto | Costo Estimado (USD) |
|---|---|
| Desarrollo (2 devs full-time + PM) | $40,000 - $60,000 |
| Infraestructura (hosting, DB, CDN) | $500 - $1,500/mes |
| Pasarelas de pago (comisiones) | 2.9% + $0.30 por transacción |
| Servicios externos (Sentry, Auth0, etc.) | $200 - $500/mes |
| Diseño UX/UI | $5,000 - $10,000 |
| **Total estimado** | **$50,000 - $75,000** |

---

## 10. Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Baja adopción de proveedores | Alta | Alto | Validación temprana, onboarding personalizado |
| Competencia de plataformas existentes | Media | Alto | Diferenciación en nicho (exclusivo alimentos) + transparencia |
| Complejidad logística | Media | Medio | Empezar con retiro en bodega, expandir a delivery gradualmente |
| Fraude en pagos | Baja | Alto | Stripe Radar, verificación de identidad, 2FA |
| Escalabilidad técnica | Baja | Medio | Arquitectura serverless-ready, base de datos particionada |

---

## 11. Métricas Clave (KPIs)

- **Proveedores activos** (objetivo: 50 en mes 3, 200 en mes 6)
- **Clientes registrados** (objetivo: 500 en mes 3, 2000 en mes 6)
- **Transacciones completadas** por semana
- **Ticket promedio** por pedido
- **Tasa de conversión** (registro → primera compra)
- **Tasa de retención** (compra recurrente a los 30/60/90 días)
- **NPS** (Net Promoter Score) de proveedores y compradores

---

## 12. Próximos Pasos Inmediatos

1. Validar hallazgos con 5-10 proveedores locales (entrevistas)
2. Definir flujo de usuario crítico en Figma (3 pantallas: catálogo → carrito → pago)
3. Configurar repositorio monorepo con Next.js + Express + Prisma
4. Configurar base de datos PostgreSQL + esquema inicial
5. Desarrollar Sprint 1: Auth + Catálogo con filtros
6. Configurar pasarela de pago en modo test

---

> **Nota:** Esta propuesta es un punto de partida. Se recomienda una sesión de refinamiento con stakeholders para ajustar prioridades y alcance antes de iniciar desarrollo.
