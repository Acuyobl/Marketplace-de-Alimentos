# Propuesta Detallada: Marketplace de Alimentos al por Mayor

---

# 1. MODELO DE NEGOCIO

## 1.1 Propuesta de Valor

| Segmento | Problema | Solución |
|---|---|---|
| **Pequeños/medianos proveedores** | Difícil acceso a clientes, poco poder de negociación, procesos manuales | Plataforma con catálogo digital, gestión de pedidos, alcance nacional |
| **Restaurantes, hoteles, comedores** | Proveedores inconsistentes, comparación manual de precios, falta de trazabilidad | Comparador de precios, reseñas, pedidos programados, trazabilidad |
| **Consumidor final (volumen)** | No encuentra opciones de compra al por mayor en un solo lugar, desconfianza en calidad | Variedad de proveedores, calificaciones, fotos reales, logística flexible |

## 1.2 Segmentos de Cliente

### B2B (core del negocio — 80% de ingresos estimados)

| Subsegmento | Tamaño estimado (CR) | Frecuencia de compra | Ticket promedio |
|---|---|---|---|
| Restaurantes (Pymes) | ~5,000-8,000 | 2-3 veces/semana | ¢50,000 - ¢200,000 |
| Hoteles | ~500-800 | 1-2 veces/semana | ¢200,000 - ¢1,000,000 |
| Cafeterías / Sodas | ~6,000-10,000 | 3-4 veces/semana | ¢20,000 - ¢80,000 |
| Comedores institucionales | ~300-500 | Diario (contratos) | ¢500,000 - ¢5,000,000 |
| Pulperías / Abastecedores | ~4,000-6,000 | 2 veces/semana | ¢30,000 - ¢150,000 |

### B2C (crecimiento — 20% de ingresos estimados)

| Subsegmento | Perfil | Frecuencia | Ticket promedio |
|---|---|---|---|
| Familias numerosas | Compra mensual de despensa | 1-2 veces/mes | ¢80,000 - ¢200,000 |
| Emprendedores (repostería, catering) | Compras semanales de insumos | 1-2 veces/semana | ¢30,000 - ¢100,000 |
| Organizadores de eventos | Compras puntuales grandes | 1 vez/evento | ¢200,000 - ¢2,000,000 |

## 1.3 Fuentes de Ingreso

### A. Comisión por Transacción (ingreso principal)

Estructura escalonada por volumen de venta mensual del proveedor:

| Volumen mensual (USD) | Comisión plataforma | Comisión pasarela de pago |
|---|---|---|
| $0 - $5,000 | 8% | 3.5% + $0.30 |
| $5,001 - $20,000 | 6% | 3.0% + $0.30 |
| $20,001 - $50,000 | 4% | 2.7% + $0.30 |
| $50,001+ | 2.5% | 2.5% + $0.30 |

**Ejemplo:** Proveedor vende $10,000/mes → plataforma gana $600 en comisión.

### B. Suscripciones Premium (ingreso recurrente)

| Plan | Precio (USD/mes) | Beneficios |
|---|---|---|
| **Gratuito** | $0 | Perfil básico, hasta 20 productos, comisión 8% |
| **Básico** | $29 | Hasta 50 productos, prioridad en búsqueda, reportes básicos |
| **Pro** | $79 | Productos ilimitados, comparador destacado, reportes avanzados, soporte prioritario |
| **Enterprise** | $199+ | API pública, integración ERP, administrador de cuenta dedicado, facturación electrónica |

**Meta:** 30% de proveedores en plan pago al mes 12.

### C. Servicios Adicionales

| Servicio | Precio | Descripción |
|---|---|---|
| Productos destacados | $5-20/día | Aparición en primer lugar de búsquedas por categoría |
| Fotos profesionales | $15/producto | Sesión fotográfica para catálogo |
| Logística (entrega) | 5-10% del pedido | Delivery gestionado por la plataforma (tercerizado) |
| Seguro de producto | 1-2% del pedido | Cobertura de daños durante transporte |
| Publicidad display | $200-1,000/mes | Banners en plataforma web y app |

### D. Fee por Retiro

- Retiro en bodega del proveedor: **0%** (gratis)
- Retiro en centro de acopio: **2%**
- Despacho a domicilio: **5-10%** según distancia y peso

## 1.4 Estructura de Costos Operativos

| Concepto | % sobre ingresos (proyectado mes 12) | Detalle |
|---|---|---|
| Desarrollo y mantenimiento | 25% | Equipo técnico, infraestructura |
| Operaciones | 15% | Soporte, moderación, onboarding proveedores |
| Marketing | 15% | Ads, partnerships, contenido |
| Logística (si aplica) | 10% | Flota tercerizada, seguros |
| Pasarelas de pago | 5% | Stripe, SINPE, PayPal |
| Gastos administrativos | 10% | Legal, contabilidad, oficina |
| **Margen neto** | **20%** | |

## 1.5 Proyección Financiera a 36 Meses

### Supuestos base:
- Mes 1-3: Beta cerrada (50 proveedores, 200 clientes)
- Mes 4-6: Lanzamiento suave (200 proveedores, 1,000 clientes)
- Mes 7-12: Crecimiento agresivo (500 proveedores, 5,000 clientes)
- Mes 13-24: Consolidación (1,500 proveedores, 20,000 clientes)
- Mes 25-36: Escalamiento regional (5,000 proveedores, 60,000 clientes)
- Ticket promedio: $80
- Transacciones promedio por cliente/mes: 4 (B2B) / 1.5 (B2C)
- Comisión promedio ponderada: 5.5%
- Conversión a premium: 5% (mes 6) → 20% (mes 18) → 30% (mes 36)

| Métrica | Mes 1-3 | Mes 4-6 | Mes 7-12 | Mes 13-24 | Mes 25-36 |
|---|---|---|---|---|---|
| Proveedores activos | 50 | 200 | 500 | 1,500 | 5,000 |
| Clientes activos | 200 | 1,000 | 5,000 | 20,000 | 60,000 |
| Transacciones/mes | 600 | 4,000 | 25,000 | 110,000 | 350,000 |
| GMV mensual (USD) | $48,000 | $320,000 | $2,000,000 | $8,800,000 | $28,000,000 |
| Ingreso comisiones | $2,640 | $17,600 | $110,000 | $484,000 | $1,540,000 |
| Ingreso suscripciones | $0 | $1,450 | $7,900 | $47,400 | $225,000 |
| Ingreso servicios | $0 | $2,000 | $15,000 | $88,000 | $420,000 |
| **Ingreso total mensual** | **$2,640** | **$21,050** | **$132,900** | **$619,400** | **$2,185,000** |
| Costos operativos | $25,000 | $35,000 | $60,000 | $150,000 | $400,000 |
| **Resultado mensual** | **-$22,360** | **-$13,950** | **+$72,900** | **+$469,400** | **+$1,785,000** |
| **Resultado acumulado** | **-$67,080** | **-$108,930** | **-$54,930** | **+$2,144,700** | **+$17,445,000** |

**Punto de equilibrio:** Mes 10-11 (si se alcanzan las metas de crecimiento).

## 1.6 Unidad Económica

| Concepto | B2B | B2C |
|---|---|---|
| CAC (costo adquisición cliente) | $35 | $12 |
| Ticket promedio | $80 | $55 |
| Comisión promedio por transacción | $4.40 | $3.02 |
| Transacciones promedio por mes | 8 | 2 |
| Ingreso mensual por cliente | $35.20 | $6.04 |
| Tasa de retención mensual | 92% | 80% |
| LTV a 12 meses | $211 | $36 |
| Relación LTV/CAC | 6.0x | 3.0x |
| Payback period | 1 mes | 2 meses |

## 1.7 Estrategia de Precios vs Competencia

| Competidor | Comisión | Diferenciador |
|---|---|---|
| Mercado Libre | 10-16% + fijo | Generalista, no especializado |
| Proveedores directos | 0% | Sin comparación, procesos manuales |
| **Esta plataforma** | **4-8% escalonado** | **Especializado en alimentos, comparador, trazabilidad, logística integrada** |

---

# 2. ARQUITECTURA TÉCNICA DETALLADA

## 2.1 Diagrama de Arquitectura (High-Level)

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENTES                                  │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐            │
│  │ Web App     │  │ Mobile App   │  │ Admin Panel  │            │
│  │ (Next.js)   │  │ (React Native│  │ (Next.js)    │            │
│  └──────┬──────┘  └──────┬───────┘  └──────┬───────┘            │
└─────────┼────────────────┼─────────────────┼────────────────────┘
          │                │                 │
          │           CDN (CloudFront)       │
          └────────────────┼─────────────────┘
                           │
                    ┌──────▼──────┐
                    │  API Gateway│
                    │  (Kong/NGINX│
                    │   + Rate    │
                    │   Limiting) │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
       ┌──────▼─────┐ ┌───▼────┐ ┌────▼─────┐
       │ Auth       │ │ Web-   │ │ Admin    │
       │ Service    │ │ Sockets │ │ Service  │
       │ (JWT+OAuth)│ │ (Socket│ │          │
       └──────┬─────┘ │  .IO)  │ └────┬─────┘
              │        └───┬────┘      │
              │            │            │
       ┌──────┼────────────┼────────────┼──────────┐
       │      │            │            │          │
       │ ┌────▼────┐ ┌────▼────┐ ┌────▼────┐ ┌────▼────┐
       │ │User     │ │Product  │ │Order    │ │Payment  │
       │ │Service  │ │Service  │ │Service  │ │Service  │
       │ └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘
       │      │            │            │          │
       │ ┌────▼────┐ ┌────▼────┐ ┌────▼────┐ ┌────▼────┐
       │ │Logistics│ │Review   │ │Notifi-  │ │Search   │
       │ │Service  │ │Service  │ │cation    │ │Service  │
       │ └────┬────┘ └────┬────┘ │Service  │ │(Elastic)│
       │      │            │      └────┬────┘ └────┬────┘
       └──────┼────────────┼───────────┼───────────┘
              │            │           │
         ┌────▼────────────▼───────────▼────┐
         │        Message Queue (RabbitMQ/  │
         │        AWS SQS / Redis PubSub)   │
         └────────────────┬─────────────────┘
                          │
         ┌────────────────┼─────────────────┐
         │                │                  │
  ┌──────▼──────┐  ┌──────▼──────┐  ┌───────▼──────┐
  │ PostgreSQL  │  │ Redis Cache │  │ Elasticsearch│
  │ (Primary DB)│  │ (Session,   │  │ (Search +    │
  │             │  │  Rate Limit,│  │  Analytics)  │
  │ + Read      │  │  Product    │  └──────────────┘
  │   Replicas  │  │  Cache)     │
  └─────────────┘  └─────────────┘

         ┌─────────────────────────────────┐
         │   AWS S3 (Product Images,       │
         │   Documents, Backups)            │
         └─────────────────────────────────┘

         ┌─────────────────────────────────┐
         │   Stripe / SINPE / PayPal API   │
         │   (External Payment Gateways)   │
         └─────────────────────────────────┘
```

## 2.2 Decisión Arquitectónica: Monolito Modular vs Microservicios

| Criterio | Monolito Modular | Microservicios |
|---|---|---|
| **MVP (mes 1-6)** | ✅ Más rápido de construir | ❌ Overhead de infraestructura |
| **Equipo pequeño (<5 devs)** | ✅ Ideal | ❌ Complejidad alta |
| **Escalabilidad (mes 12+)** | ⚠️ Posible con horizontales | ✅ Escalado independiente |
| **Deploy** | ✅ Un solo deploy | ❌ Múltiples pipelines |
| **Tolerancia a fallos** | ❌ Falla total | ✅ Aislamiento de fallos |
| **Mantenibilidad** | ⚠️ Se vuelve complejo | ✅ Límites claros |
| **Costo infraestructura** | ✅ Bajo ($50-200/mes) | ❌ Alto ($300-1000+/mes) |

### Recomendación: Estrategia Híbrida

```
Mes 1-6:  Monolito Modular con carpetas por dominio
          (Clean Architecture / Domain-Driven Design)
          
Mes 7-12: Extraer servicios de alto consumo/granularidad:
          → Servicio de Búsqueda (Elasticsearch)
          → Servicio de Pagos (PCI-sensitive)
          → Servicio de Notificaciones (alto throughput)
          
Mes 13+:  Extraer según necesidad:
          → Servicio de Órdenes (alta carga transaccional)
          → Servicio de Productos (catálogo pesado)
          → Servicio de Usuarios (auth-lógica)
```

## 2.3 Stack Tecnológico Detallado

### Frontend Web

| Capa | Tecnología | Justificación |
|---|---|---|
| Framework | Next.js 14+ (App Router) | SSR, ISR, SEO, Server Components |
| Lenguaje | TypeScript (strict mode) | Tipado fuerte, menos bugs en runtime |
| Estilos | Tailwind CSS v3+ | Utilidades atómicas, bundle pequeño |
| Componentes | shadcn/ui + Radix | Accesibilidad, personalización total |
| Estado global | Zustand | Simple, sin boilerplate, compatible con React Query |
| Data fetching | TanStack React Query v5 | Caching, optimistic updates, stale-while-revalidate |
| Formularios | React Hook Form + Zod | Validación schema-based, performance |
| Tablas | TanStack Table | Virtualización, sorting, filtros |
| Mapas | Leaflet (OSM) | Gratuito, sin API key |
| Testing | Vitest + Playwright | Unit + E2E |
| PWA | next-pwa | Offline support, installable |

### Frontend Móvil

| Capa | Tecnología | Justificación |
|---|---|---|
| Framework | React Native 0.73+ | Código compartido con web |
| Build | Expo SDK 50+ | OTA updates, dev builds rápidos |
| Navegación | React Navigation v6 | Stack + tabs + drawer |
| UI | NativeWind + gluestack-ui | Estilos consistentes con web |
| Estado | Zustand + React Query | Mismo stack que web |
| Offline | WatermelonDB | Base de datos local SQLite |
| Push | Firebase Cloud Messaging | Notificaciones push |
| Mapas | react-native-maps | Google Maps / Apple Maps |
| Pagos | stripe-react-native | Apple Pay, Google Pay |
| Biometrics | expo-local-authentication | Face ID / Touch ID |

### Backend

| Capa | Tecnología | Justificación |
|---|---|---|
| Runtime | Node.js 20+ LTS | LTS, rendimiento mejorado |
| Framework | Express 4 + custom | Liviano, probado, ecosistema maduro |
| Lenguaje | TypeScript (strict) | Consistencia con frontend |
| API Pattern | REST + GraphQL (opcional) | REST para CRUD, GraphQL para catálogo |
| Autenticación | JWT (access + refresh) + OAuth2 (Google, Facebook) | Stateless, seguro |
| Validación | Zod | Compartido entre frontend y backend |
| ORM | Prisma ORM v5 | Type-safe queries, migrations, studio |
| File upload | Multer → S3 | Upload directo a CDN |
| Task Queue | BullMQ (Redis) | Jobs asíncronos (emails, procesos) |
| Testing | Vitest + Supertest + Testcontainers | Tests de integración con BD real |

### Base de Datos

| Sistema | Propósito | Justificación |
|---|---|---|
| PostgreSQL 16 | Datos transaccionales (usuarios, pedidos, pagos) | ACID, integridad referencial, JSONB para flexibilidad |
| Redis 7 | Cache, sesiones, rate limiting, colas | En memoria, sub-milisegundo |
| Elasticsearch 8 | Búsqueda de productos, autocomplete, analytics | Búsqueda por texto completo, fuzzy, facetas |

**Hosting BD:** Neon (PostgreSQL serverless) o Supabase (todo en uno) o AWS RDS + ElastiCache + OpenSearch.

### Infraestructura Cloud

| Servicio | Proveedor | Alternativa más económica |
|---|---|---|
| Compute (API) | AWS ECS Fargate | Railway.app / Fly.io |
| Compute (Web) | Vercel (Pro) | Railway.app |
| Compute (Admin) | Vercel (mismo proyecto) | — |
| Base de datos | Neon / Supabase | AWS RDS |
| Cache | Upstash (Redis serverless) | AWS ElastiCache |
| Búsqueda | Meilisearch Cloud | AWS OpenSearch |
| Archivos | AWS S3 + CloudFront | Cloudinary (imágenes) |
| CDN | Vercel Edge Network | Cloudflare |
| Email | Resend / SendGrid | AWS SES |
| SMS | Twilio | AWS SNS |
| Monitoreo | Sentry + LogRocket + Datadog | Grafana + Loki + Prometheus |
| CI/CD | GitHub Actions | GitLab CI |
| DNS | Cloudflare | AWS Route53 |

## 2.4 Esquema de Base de Datos Completo

### Entidad: User
```sql
CREATE TABLE "User" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           VARCHAR(255) NOT NULL UNIQUE,
  password_hash   VARCHAR(255) NOT NULL,
  name            VARCHAR(100) NOT NULL,
  phone           VARCHAR(20),
  avatar_url      TEXT,
  role            ENUM('cliente', 'proveedor', 'admin') NOT NULL DEFAULT 'cliente',
  email_verified  BOOLEAN DEFAULT FALSE,
  phone_verified  BOOLEAN DEFAULT FALSE,
  is_active       BOOLEAN DEFAULT TRUE,
  last_login_at   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_user_email ON "User"(email);
CREATE INDEX idx_user_role ON "User"(role);
```

### Entidad: Profile (separado de User para escalar)
```sql
CREATE TABLE "Profile" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES "User"(id) ON DELETE CASCADE,
  business_name   VARCHAR(200),           -- Nombre comercial / empresa
  tax_id          VARCHAR(50),            -- Cédula jurídica / física
  website         VARCHAR(255),
  description     TEXT,
  address_line1   VARCHAR(255),
  address_line2   VARCHAR(255),
  city            VARCHAR(100),
  state           VARCHAR(100),
  postal_code     VARCHAR(20),
  country         VARCHAR(100) DEFAULT 'Costa Rica',
  latitude        DECIMAL(10,7),
  longitude       DECIMAL(10,7),
  delivery_zone   GEOGRAPHY(POLYGON),    -- Zona de cobertura (PostGIS)
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_profile_user ON "Profile"(user_id);
CREATE INDEX idx_profile_location ON "Profile" USING GIST(location);
```

### Entidad: Supplier (datos específicos de proveedor)
```sql
CREATE TABLE "Supplier" (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES "User"(id) ON DELETE CASCADE,
  subscription_plan   ENUM('free', 'basic', 'pro', 'enterprise') DEFAULT 'free',
  subscription_end    TIMESTAMPTZ,
  commission_rate     DECIMAL(5,2) DEFAULT 8.00,  -- Porcentaje de comisión
  avg_rating          DECIMAL(2,1) DEFAULT 0.00,
  total_reviews       INT DEFAULT 0,
  total_products      INT DEFAULT 0,
  total_sales         INT DEFAULT 0,
  is_verified         BOOLEAN DEFAULT FALSE,       -- Documentos verificados
  is_featured         BOOLEAN DEFAULT FALSE,       -- Proveedor destacado
  featured_until      TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_supplier_user ON "Supplier"(user_id);
CREATE INDEX idx_supplier_rating ON "Supplier"(avg_rating DESC);
CREATE INDEX idx_supplier_plan ON "Supplier"(subscription_plan);
```

### Entidad: Category (jerarquía de categorías)
```sql
CREATE TABLE "Category" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id       UUID REFERENCES "Category"(id),
  name            VARCHAR(100) NOT NULL,
  slug            VARCHAR(100) NOT NULL UNIQUE,
  description     TEXT,
  image_url       TEXT,
  sort_order      INT DEFAULT 0,
  is_active       BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_category_parent ON "Category"(parent_id);
CREATE INDEX idx_category_slug ON "Category"(slug);

-- Categorías iniciales sugeridas:
-- Granos básicos (arroz, frijoles, maíz, lentejas)
-- Carnes (res, cerdo, pollo, pescado)
-- Frutas y verduras
-- Lácteos y huevos
-- Empaques y desechables
-- Bebidas
-- Congelados
-- Abarrotes
-- Limpieza
```

### Entidad: Product
```sql
CREATE TABLE "Product" (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supplier_id       UUID NOT NULL REFERENCES "Supplier"(id) ON DELETE CASCADE,
  category_id       UUID NOT NULL REFERENCES "Category"(id),
  name              VARCHAR(200) NOT NULL,
  slug              VARCHAR(200) NOT NULL,
  description       TEXT,
  short_description VARCHAR(300),
  sku               VARCHAR(50),
  barcode           VARCHAR(50),
  unit_type         ENUM('unidad', 'kilogramo', 'libra', 'litro', 'galón', 'caja', 'paquete', 'saco', 'docena', 'resma') NOT NULL,
  unit_value        DECIMAL(10,2),               -- Ej: 1 (kg), 25 (saco de 25kg), 12 (docena)
  min_order_qty     DECIMAL(10,3) DEFAULT 1,     -- Cantidad mínima de pedido
  max_order_qty     DECIMAL(10,3),               -- Cantidad máxima (opcional)
  price             DECIMAL(12,2) NOT NULL,       -- Precio por unidad
  compare_price     DECIMAL(12,2),                -- Precio tachado (descuento)
  cost_price        DECIMAL(12,2),                -- Costo para el proveedor (privado)
  stock             DECIMAL(10,3) DEFAULT 0,      -- Inventario actual
  low_stock_threshold DECIMAL(10,3) DEFAULT 10,  -- Alerta de stock bajo
  is_active         BOOLEAN DEFAULT TRUE,
  is_featured       BOOLEAN DEFAULT FALSE,
  has_variants      BOOLEAN DEFAULT FALSE,        -- ¿Tiene variantes? (ej: tamaño, color)
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_product_supplier ON "Product"(supplier_id);
CREATE INDEX idx_product_category ON "Product"(category_id);
CREATE INDEX idx_product_active ON "Product"(is_active) WHERE is_active = TRUE;
CREATE INDEX idx_product_price ON "Product"(price);
CREATE UNIQUE INDEX idx_product_slug ON "Product"(slug);
CREATE INDEX idx_product_search ON "Product" USING GIN(to_tsvector('spanish', name || ' ' || COALESCE(description, '')));
```

### Entidad: ProductVariant (para productos con opciones)
```sql
CREATE TABLE "ProductVariant" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id      UUID NOT NULL REFERENCES "Product"(id) ON DELETE CASCADE,
  name            VARCHAR(100) NOT NULL,         -- Ej: "1 kg", "5 kg", "Rojo", "Azul"
  sku             VARCHAR(50),
  price           DECIMAL(12,2) NOT NULL,
  compare_price   DECIMAL(12,2),
  stock           DECIMAL(10,3) DEFAULT 0,
  is_active       BOOLEAN DEFAULT TRUE,
  sort_order      INT DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_variant_product ON "ProductVariant"(product_id);
```

### Entidad: ProductImage
```sql
CREATE TABLE "ProductImage" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id      UUID NOT NULL REFERENCES "Product"(id) ON DELETE CASCADE,
  variant_id      UUID REFERENCES "ProductVariant"(id) ON DELETE SET NULL,
  url             TEXT NOT NULL,
  alt_text        VARCHAR(200),
  sort_order      INT DEFAULT 0,
  is_primary      BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_image_product ON "ProductImage"(product_id);
```

### Entidad: Cart
```sql
CREATE TABLE "Cart" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES "User"(id) ON DELETE CASCADE,
  session_id      VARCHAR(255),                  -- Para usuarios no registrados
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT cart_user_or_session CHECK (user_id IS NOT NULL OR session_id IS NOT NULL)
);

CREATE UNIQUE INDEX idx_cart_user ON "Cart"(user_id) WHERE user_id IS NOT NULL;
CREATE INDEX idx_cart_session ON "Cart"(session_id) WHERE session_id IS NOT NULL;
```

### Entidad: CartItem
```sql
CREATE TABLE "CartItem" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id         UUID NOT NULL REFERENCES "Cart"(id) ON DELETE CASCADE,
  product_id      UUID NOT NULL REFERENCES "Product"(id) ON DELETE CASCADE,
  variant_id      UUID REFERENCES "ProductVariant"(id) ON DELETE SET NULL,
  quantity        DECIMAL(10,3) NOT NULL CHECK (quantity > 0),
  unit_price      DECIMAL(12,2) NOT NULL,       -- Precio al momento de agregar
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_cartitem_cart ON "CartItem"(cart_id);
CREATE UNIQUE INDEX idx_cartitem_product ON "CartItem"(cart_id, product_id) WHERE variant_id IS NULL;
CREATE UNIQUE INDEX idx_cartitem_variant ON "CartItem"(cart_id, product_id, variant_id) WHERE variant_id IS NOT NULL;
```

### Entidad: Order
```sql
CREATE TABLE "Order" (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number      VARCHAR(20) NOT NULL UNIQUE,  -- Formato: ORD-2024-00001
  user_id           UUID NOT NULL REFERENCES "User"(id),
  status            ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded') DEFAULT 'pending',
  subtotal          DECIMAL(12,2) NOT NULL,
  discount_amount   DECIMAL(12,2) DEFAULT 0,
  shipping_cost     DECIMAL(12,2) DEFAULT 0,
  tax_amount        DECIMAL(12,2) DEFAULT 0,
  commission_amount DECIMAL(12,2),               -- Comisión de la plataforma
  total             DECIMAL(12,2) NOT NULL,
  currency          VARCHAR(3) DEFAULT 'CRC',
  notes             TEXT,
  delivery_method   ENUM('pickup', 'delivery', 'hub') NOT NULL,
  delivery_address  TEXT,
  delivery_lat      DECIMAL(10,7),
  delivery_lng      DECIMAL(10,7),
  scheduled_date    DATE,                         -- Fecha programada de entrega
  scheduled_slot    VARCHAR(50),                  -- Ventana horaria: "8-10am", "10-12pm"
  paid_at           TIMESTAMPTZ,
  delivered_at      TIMESTAMPTZ,
  cancelled_at      TIMESTAMPTZ,
  cancel_reason     TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_order_user ON "Order"(user_id);
CREATE INDEX idx_order_status ON "Order"(status);
CREATE INDEX idx_order_date ON "Order"(created_at DESC);
CREATE INDEX idx_order_supplier ON "Order"(supplier_id);
CREATE UNIQUE INDEX idx_order_number ON "Order"(order_number);
```

### Entidad: OrderItem
```sql
CREATE TABLE "OrderItem" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID NOT NULL REFERENCES "Order"(id) ON DELETE CASCADE,
  product_id      UUID NOT NULL REFERENCES "Product"(id),
  variant_id      UUID REFERENCES "ProductVariant"(id),
  supplier_id     UUID NOT NULL REFERENCES "Supplier"(id),
  product_name    VARCHAR(200) NOT NULL,         -- Snapshot del nombre
  variant_name    VARCHAR(100),                  -- Snapshot de la variante
  sku             VARCHAR(50),
  quantity        DECIMAL(10,3) NOT NULL CHECK (quantity > 0),
  unit_price      DECIMAL(12,2) NOT NULL,       -- Precio unitario al momento de compra
  subtotal        DECIMAL(12,2) NOT NULL,       -- quantity * unit_price
  commission_rate DECIMAL(5,2) NOT NULL,         -- % comisión aplicado
  commission_amount DECIMAL(12,2),               -- (subtotal * commission_rate) / 100
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orderitem_order ON "OrderItem"(order_id);
CREATE INDEX idx_orderitem_supplier ON "OrderItem"(supplier_id);
```

### Entidad: Payment
```sql
CREATE TABLE "Payment" (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id          UUID NOT NULL REFERENCES "Order"(id),
  method            ENUM('card', 'sinpe_movil', 'paypal', 'transfer', 'cash') NOT NULL,
  status            ENUM('pending', 'processing', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  amount            DECIMAL(12,2) NOT NULL,
  currency          VARCHAR(3) DEFAULT 'CRC',
  gateway           VARCHAR(50),                 -- stripe, sinpe, paypal
  gateway_txn_id    VARCHAR(255),                -- ID de transacción en gateway
  gateway_response  JSONB,                       -- Respuesta completa del gateway (cifrada)
  receipt_url       TEXT,
  refund_amount     DECIMAL(12,2) DEFAULT 0,
  refund_reason     TEXT,
  paid_at           TIMESTAMPTZ,
  failed_at         TIMESTAMPTZ,
  failure_reason    TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payment_order ON "Payment"(order_id);
CREATE INDEX idx_payment_status ON "Payment"(status);
CREATE INDEX idx_payment_txn ON "Payment"(gateway_txn_id);
```

### Entidad: Review
```sql
CREATE TABLE "Review" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID NOT NULL REFERENCES "Order"(id),
  product_id      UUID REFERENCES "Product"(id),
  supplier_id     UUID NOT NULL REFERENCES "Supplier"(id),
  user_id         UUID NOT NULL REFERENCES "User"(id),
  rating          INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title           VARCHAR(200),
  comment         TEXT,
  images          TEXT[],                        -- Array de URLs
  is_verified_purchase BOOLEAN DEFAULT FALSE,
  is_approved     BOOLEAN DEFAULT FALSE,        -- Moderación
  helpful_count   INT DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT one_review_per_order_product UNIQUE (order_id, product_id)
);

CREATE INDEX idx_review_supplier ON "Review"(supplier_id);
CREATE INDEX idx_review_product ON "Review"(product_id);
CREATE INDEX idx_review_rating ON "Review"(rating DESC);
```

### Entidad: Subscription (historial de suscripciones)
```sql
CREATE TABLE "Subscription" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supplier_id     UUID NOT NULL REFERENCES "Supplier"(id),
  plan            ENUM('basic', 'pro', 'enterprise') NOT NULL,
  status          ENUM('active', 'cancelled', 'expired', 'trial') DEFAULT 'active',
  price           DECIMAL(10,2) NOT NULL,
  currency        VARCHAR(3) DEFAULT 'USD',
  billing_cycle   ENUM('monthly', 'yearly') DEFAULT 'monthly',
  starts_at       TIMESTAMPTZ NOT NULL,
  ends_at         TIMESTAMPTZ,
  cancelled_at    TIMESTAMPTZ,
  gateway_sub_id  VARCHAR(255),                 -- ID de suscripción en gateway
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_subscription_supplier ON "Subscription"(supplier_id);
CREATE INDEX idx_subscription_status ON "Subscription"(status);
```

### Entidad: Notification
```sql
CREATE TABLE "Notification" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES "User"(id),
  type            ENUM('order_confirmed', 'order_shipped', 'order_delivered', 'payment_received',
                       'new_review', 'low_stock', 'promotion', 'system') NOT NULL,
  title           VARCHAR(200) NOT NULL,
  body            TEXT,
  data            JSONB,                        -- Datos adicionales para deep linking
  is_read         BOOLEAN DEFAULT FALSE,
  read_at         TIMESTAMPTZ,
  sent_via        TEXT[],                       -- ['email', 'push', 'sms']
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notification_user ON "Notification"(user_id, is_read);
CREATE INDEX idx_notification_created ON "Notification"(created_at DESC);
```

### Entidad: AuditLog (para trazabilidad de acciones administrativas)
```sql
CREATE TABLE "AuditLog" (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES "User"(id),
  action          VARCHAR(100) NOT NULL,         -- Ej: 'user.banned', 'product.deleted'
  entity_type     VARCHAR(50),                   -- 'user', 'product', 'order'
  entity_id       UUID,
  old_values      JSONB,
  new_values      JSONB,
  ip_address      INET,
  user_agent      TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_user ON "AuditLog"(user_id);
CREATE INDEX idx_audit_action ON "AuditLog"(action);
CREATE INDEX idx_audit_entity ON "AuditLog"(entity_type, entity_id);
CREATE INDEX idx_audit_created ON "AuditLog"(created_at DESC);
```

## 2.5 API Design (Endpoints Principales)

### RESTful API Structure

```
Base URL: /api/v1

### Autenticación
POST   /auth/register                    ← Registro de usuario
POST   /auth/login                       ← Login (devuelve access + refresh token)
POST   /auth/refresh                     ← Refresh token
POST   /auth/logout                      ← Invalidar tokens
POST   /auth/forgot-password             ← Solicitar reset
POST   /auth/reset-password              ← Resetear contraseña
POST   /auth/verify-email                ← Verificar email
POST   /auth/verify-phone                ← Verificar teléfono
POST   /auth/social/{provider}           ← Login social (google, facebook)

### Usuarios
GET    /users/me                         ← Perfil del usuario actual
PATCH  /users/me                         ← Actualizar perfil
PATCH  /users/me/password                ← Cambiar contraseña
DELETE /users/me                         ← Eliminar cuenta

### Proveedores (Supplier Onboarding)
POST   /suppliers/register               ← Solicitar registro como proveedor
GET    /suppliers/me                      ← Perfil de proveedor actual
PATCH  /suppliers/me                      ← Actualizar perfil proveedor
POST   /suppliers/me/documents           ← Subir documentos de verificación
GET    /suppliers/me/stats               ← Estadísticas del proveedor
GET    /suppliers/me/orders              ← Órdenes recibidas (con filtros)

### Proveedores (Público)
GET    /suppliers                        ← Listar proveedores (filtros: categoría, calificación, ubicación)
GET    /suppliers/{id}                   ← Detalle del proveedor
GET    /suppliers/{id}/products          ← Productos del proveedor
GET    /suppliers/{id}/reviews           ← Reseñas del proveedor

### Categorías
GET    /categories                       ← Árbol de categorías
GET    /categories/{slug}                ← Detalle de categoría con productos

### Productos
GET    /products                         ← Listar productos (filtros: categoría, precio, proveedor, búsqueda)
GET    /products/{slug}                  ← Detalle del producto (incluye variantes, imágenes)
GET    /products/compare                 ← Comparar precios de un producto entre proveedores
POST   /products/{id}/inquiry            ← Consultar disponibilidad

### Carrito
GET    /cart                             ← Obtener carrito actual
POST   /cart/items                       ← Agregar producto al carrito
PATCH  /cart/items/{itemId}              ← Actualizar cantidad
DELETE /cart/items/{itemId}              ← Eliminar item del carrito
DELETE /cart                             ← Vaciar carrito
POST   /cart/validate                    ← Validar carrito (stock, precios)

### Órdenes
POST   /orders                           ← Crear orden (desde carrito)
GET    /orders                           ← Listar órdenes del usuario
GET    /orders/{id}                      ← Detalle de la orden
PATCH  /orders/{id}/cancel               ← Cancelar orden
GET    /orders/{id}/tracking             ← Tracking de envío
POST   /orders/{id}/confirm-receipt      ← Confirmar recepción

### Pagos
POST   /payments/create-intent           ← Crear intención de pago (Stripe)
POST   /payments/confirm                 ← Confirmar pago
POST   /payments/sinpe/request           ← Solicitar pago SINPE Móvil
POST   /payments/sinpe/confirm           ← Confirmar pago SINPE
GET    /payments/methods                 ← Métodos de pago guardados

### Reseñas
POST   /reviews                          ← Crear reseña (requiere orden entregada)
GET    /reviews?product={id}             ← Reseñas de producto
GET    /reviews?supplier={id}            ← Reseñas de proveedor
PATCH  /reviews/{id}                     ← Editar reseña
DELETE /reviews/{id}                     ← Eliminar reseña
POST   /reviews/{id}/helpful             ← Marcar como útil

### Administración
GET    /admin/users                      ← Listar usuarios
PATCH  /admin/users/{id}                 ← Actualizar usuario (ban, role)
GET    /admin/suppliers                  ← Listar proveedores
PATCH  /admin/suppliers/{id}             ← Verificar, cambiar plan
GET    /admin/orders                     ← Todas las órdenes
GET    /admin/reports/sales              ← Reporte de ventas
GET    /admin/reports/providers          ← Reporte de proveedores
GET    /admin/reports/commission         ← Reporte de comisiones

### Buscador
GET    /search?q={term}&filters={}       ← Búsqueda con Elasticsearch
GET    /search/suggestions?q={term}      ← Autocomplete
```

### Response Envelope

```jsonc
// Éxito
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "perPage": 20,
    "total": 150,
    "totalPages": 8
  }
}

// Error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "El email ya está registrado",
    "details": [
      { "field": "email", "message": "El email ya existe en nuestros registros" }
    ]
  }
}
```

## 2.6 Seguridad

| Aspecto | Implementación |
|---|---|
| **Autenticación** | JWT (access: 15min, refresh: 7d) + HTTP-only cookies + CSRF tokens |
| **Autorización** | RBAC (roles: admin, supplier, customer) + permisos por recurso |
| **Rate Limiting** | 100 req/min por IP (público), 1000 req/min (autenticado), 10 req/min (login) |
| **SQL Injection** | Prisma ORM (parameterized queries siempre) |
| **XSS** | CSP headers, sanitización de HTML en inputs, React escape por defecto |
| **CORS** | Whitelist de dominios específicos |
| **HTTPS** | TLS 1.3 en todos los endpoints + HSTS headers |
| **Datos sensibles** | Encriptación AES-256 en reposo (passwords, números tarjeta, respuestas gateway) |
| **PCI-DSS** | No almacenar números de tarjeta → usar Stripe Elements/Sources |
| **Logging** | AuditLog para acciones administrativas, logs estructurados (JSON) |
| **Helmet** | HTTP headers de seguridad (X-Frame-Options, X-Content-Type-Options, etc.) |
| **Validación** | Zod en entrada, sanitización en salida |
| **DDOS** | Cloudflare + rate limiting + WAF |

## 2.7 Estrategia de Escalabilidad

### Horizontal Scaling

```
Usuario 100 → Usuario 10,000 → Usuario 100,000+

Mes 1-3:       1 instancia (t2.micro) → $15/mes
Mes 4-6:       2 instancias (t3.small) + Load Balancer → $80/mes
Mes 7-12:      4-6 instancias (t3.medium) + Auto Scaling → $300/mes
Mes 13-24:     8-16 instancias + Read replicas + CDN → $1,000/mes
Mes 25+:       Arquitectura multi-región + Microservicios → $3,000+/mes
```

### Caching Strategy

| Nivel | Cache | TTL | Invalida |
|---|---|---|---|
| API Response | Redis | 30s-5min | Mutaciones en BD |
| Product Detail | Redis + CDN (CloudFront) | 1h | Actualización de producto |
| Category Tree | Redis | 1h | Cambio en categorías |
| Supplier List | Redis | 5min | Nuevo proveedor |
| Search Results | Elasticsearch cache | 5min | Reindexación |
| User Session | Redis | 7d | Logout |
| Rate Limiter | Redis | Variable | Time-based |

### Database Scaling

```
Etapa 1 (mes 1-6):  PostgreSQL single instance (Neon Free/$25)
Etapa 2 (mes 7-12): PostgreSQL + Read Replica + Connection Pooling (PgBouncer)
Etapa 3 (mes 13+):  Sharding por tenant (supplier_id) + Particionamiento por fecha en Order
```

### CDN & Edge

```
Etapa 1: Vercel Edge Network (incluido) → caching de páginas estáticas
Etapa 2: CloudFront + S3 → imágenes, assets, páginas ISR
Etapa 3: CloudFront + Lambda@Edge → personalización por ubicación geográfica
```

## 2.8 CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
name: CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check

  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16-alpine
        env:
          POSTGRES_DB: test
          POSTGRES_USER: test
          POSTGRES_PASSWORD: test
        ports: ['5432:5432']
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npx prisma migrate deploy
      - run: npm run test:ci

  deploy-staging:
    if: github.ref == 'refs/heads/develop'
    needs: [lint, test]
    runs-on: ubuntu-latest
    steps:
      - run: echo "Deploy to staging (Railway/Vercel preview)"

  deploy-production:
    if: github.ref == 'refs/heads/main'
    needs: [lint, test]
    runs-on: ubuntu-latest
    steps:
      - run: echo "Deploy to production"
```

## 2.9 Monitoreo y Observabilidad

| Herramienta | Propósito | Costo estimado (mes) |
|---|---|---|
| Sentry | Error tracking (frontend + backend) | Gratuito (hasta 5k eventos) |
| LogRocket | Session replay, UX issues | Gratuito (hasta 1k sesiones) |
| Grafana + Prometheus | Métricas de servidor, BD, API | $0 (self-hosted en K8s) |
| Uptime Robot | Monitoreo de disponibilidad (5 min) | $0 |
| Better Uptime | Alertas (Slack, email, SMS) | $20/mes |
| DataDog (opcional) | APM, tracing distribuido | $15/host/mes |

---

# 3. COSTOS DETALLADOS

## 3.1 Costos de Desarrollo (Una Vez)

### Estimación por Módulo (Horas × Tarifa)

**Tarifas de referencia (LatAm/Costa Rica):**

| Rol | Tarifa/hora (USD) | Tarifa/mes (USD) |
|---|---|---|
| Product Manager | $30-50 | $4,000-6,500 |
| Senior Full-Stack | $35-55 | $4,500-7,000 |
| Mid Full-Stack | $20-30 | $2,500-4,000 |
| Junior Dev | $12-18 | $1,500-2,500 |
| Diseñador UX/UI | $20-35 | $2,500-4,500 |
| QA Engineer | $15-25 | $2,000-3,500 |
| DevOps | $30-50 | $4,000-6,500 |

### Fase 1: MVP (Mes 1-4)

| Módulo | Senior (h) | Mid (h) | Junior (h) | Diseño (h) | QA (h) | Total horas | Costo estimado |
|---|---|---|---|---|---|---|---|
| **Setup del proyecto** (repo, CI/CD, infraestructura, BD) | 40 | 20 | 0 | 0 | 0 | 60 | $1,800-2,800 |
| **Auth** (registro, login, roles, JWT, OAuth social) | 40 | 60 | 20 | 10 | 20 | 150 | $4,200-6,700 |
| **Catálogo de productos** (CRUD, filtros, búsqueda básica) | 60 | 80 | 40 | 30 | 30 | 240 | $6,600-10,600 |
| **Carrito de compras** (agregar, eliminar, cantidades, validación) | 30 | 50 | 20 | 10 | 15 | 125 | $3,350-5,400 |
| **Checkout + Órdenes** (flujo de orden, estados, historial) | 60 | 80 | 30 | 20 | 30 | 220 | $6,300-10,000 |
| **Pasarela de pago Stripe** | 40 | 40 | 20 | 0 | 20 | 120 | $3,600-5,600 |
| **Pasarela de pago SINPE Móvil** | 30 | 40 | 20 | 0 | 15 | 105 | $3,050-4,850 |
| **Pasarela de pago PayPal** | 20 | 20 | 10 | 0 | 10 | 60 | $1,700-2,700 |
| **Panel Admin básico** (usuarios, productos, pedidos) | 40 | 60 | 40 | 20 | 20 | 180 | $4,800-7,800 |
| **Dashboard Proveedor básico** (catálogo propio, pedidos recibidos) | 30 | 50 | 30 | 15 | 15 | 140 | $3,750-6,050 |
| **Perfiles de usuario** (cliente, proveedor, configuración) | 20 | 30 | 20 | 10 | 10 | 90 | $2,350-3,850 |
| **Notificaciones email** (SendGrid/Resend) | 20 | 20 | 10 | 0 | 10 | 60 | $1,700-2,700 |
| **Responsive Design + UX general** | 20 | 40 | 20 | 40 | 10 | 130 | $3,400-5,600 |
| **QA integral + bug fixing** | 10 | 20 | 20 | 0 | 40 | 90 | $2,100-3,600 |
| **Documentación técnica** | 20 | 10 | 0 | 0 | 0 | 30 | $900-1,400 |
| **Deploy producción + configuración** | 20 | 10 | 0 | 0 | 0 | 30 | $900-1,400 |
| **Total MVP** | **500** | **630** | **300** | **155** | **235** | **1,820** | **$50,600-81,050** |

**Redondeo recomendado: $55,000 - $75,000 USD para MVP completo.**

### Fase 2: Post-MVP (Mes 5-8)

| Módulo | Senior (h) | Mid (h) | Junior (h) | Diseño (h) | QA (h) | Costo estimado |
|---|---|---|---|---|---|---|
| Logística (selección delivery, zonas, tracking) | 60 | 80 | 40 | 20 | 30 | $6,500-10,500 |
| Reseñas y calificaciones | 25 | 40 | 20 | 10 | 15 | $3,000-4,900 |
| Sistema de suscripciones premium | 40 | 50 | 20 | 10 | 20 | $4,150-6,650 |
| Comparador de precios | 30 | 40 | 20 | 15 | 15 | $3,550-5,700 |
| Cupones y descuentos | 20 | 30 | 15 | 5 | 10 | $2,200-3,600 |
| App Móvil (React Native + Expo) | 80 | 120 | 60 | 40 | 40 | $9,400-15,400 |
| Dashboard avanzado proveedor (estadísticas, gráficos) | 30 | 40 | 20 | 10 | 15 | $3,350-5,450 |
| Mejoras de búsqueda (Elasticsearch) | 40 | 30 | 10 | 0 | 15 | $3,200-4,900 |
| Mejoras panel admin | 30 | 40 | 20 | 10 | 15 | $3,350-5,450 |
| **Total Post-MVP** | **355** | **470** | **225** | **120** | **175** | **$38,700-62,550** |

### Fase 3: Escalamiento (Mes 9+)

| Módulo | Costo estimado |
|---|---|
| IA / Recomendaciones (ML personalizado o servicio externo) | $15,000-30,000 |
| Trazabilidad de productos (QR, blockchain o tracking simple) | $10,000-20,000 |
| App Móvil nativa mejorada (push, cámara, geolocalización) | $15,000-25,000 |
| Multi-idioma (i18n completo) | $5,000-10,000 |
| API pública para integración ERP | $10,000-20,000 |
| Reportes avanzados (analytics, exportación) | $8,000-15,000 |
| **Total Escalamiento** | **$63,000-120,000** |

### Costo Total de Desarrollo (Estimado)

| Fase | Costo bajo | Costo medio | Costo alto |
|---|---|---|---|
| MVP (meses 1-4) | $55,000 | $65,000 | $75,000 |
| Post-MVP (meses 5-8) | $40,000 | $50,000 | $62,000 |
| Escalamiento (meses 9+) | $63,000 | $90,000 | $120,000 |
| **Total** | **$158,000** | **$205,000** | **$257,000** |

## 3.2 Costos de Infraestructura (Mensuales)

### Escenario por etapa de crecimiento

| Recurso | MVP (mes 1-4) | Crecimiento (mes 5-12) | Escalamiento (mes 13+) |
|---|---|---|---|
| **Compute (API)** | $25-50 | $100-300 | $500-2,000 |
| **Compute (Web)** | Vercel Hobby ($0) o Pro ($20) | Vercel Pro ($20) | Vercel Enterprise ($150+) |
| **Base de datos (PostgreSQL)** | Neon Free ($0) o $25 | $50-200 | $300-1,500 |
| **Redis (Cache)** | Upstash Free ($0) | $25-50 | $100-300 |
| **Elasticsearch** | No necesario | Meilisearch $30-100 | $200-800 |
| **CDN + Storage (S3)** | $10-30 | $50-150 | $200-1,000 |
| **Email (Resend/SendGrid)** | $0-20 | $50-100 | $200-500 |
| **SMS (Twilio)** | $0-10 | $20-50 | $100-300 |
| **Sentry** | Free | $26 | $80-200 |
| **Otros (DNS, monitoreo, etc.)** | $10 | $30 | $100 |
| **Total infraestructura/mes** | **$45-155** | **$380-1,025** | **$1,830-6,650** |
| **Anualizado** | **$540-1,860** | **$4,560-12,300** | **$21,960-79,800** |

## 3.3 Costos de Terceros y Servicios

| Servicio | Propósito | MVP (mes) | Post-MVP (mes) | Escalamiento (mes) |
|---|---|---|---|---|
| Stripe | Procesamiento pagos | 2.9% + $0.30/txn | 2.7% + $0.30/txn | 2.5% + $0.30/txn |
| SINPE Móvil | Pagos locales | ₡0-50,000/mes | ₡50,000-200,000/mes | ₡200,000+/mes |
| PayPal | Pagos internacionales | 3.5% + $0.30/txn | 3.2% + $0.30/txn | 2.9% + $0.30/txn |
| Google Maps API | Geolocalización | $0-50 | $100-200 | $400-1,000 |
| Mapbox (alternativa) | Mapas personalizados | $0 | $50-100 | $200-500 |
| Auth0 (alternativa) | Autenticación | $0 (7k usuarios) | $23-100 | $200-500 |
| Firebase (push) | Notificaciones push | $0 | $0-25 | $25-100 |
| Cloudinary | Optimización imágenes | $0 (25GB) | $50-100 | $200-500 |
| **Total servicios/mes** | **$50-200** | **$300-800** | **$1,000-3,000** |

## 3.4 Costos de Equipo (Mensual — Recurrente)

| Rol | MVP (meses 1-4) | Post-MVP (meses 5-8) | Escalamiento (meses 9+) |
|---|---|---|---|
| Product Manager | $4,000-6,500 | $5,000-7,000 | $6,000-9,000 |
| Senior Full-Stack (2) | $9,000-14,000 | $9,000-14,000 | $12,000-18,000 |
| Mid Full-Stack (1) | $2,500-4,000 | $2,500-4,000 | $3,500-5,500 |
| Diseñador UX/UI (½ tiempo) | $1,250-2,250 | $1,500-2,500 | $2,000-3,500 |
| QA Engineer (½ tiempo) | $1,000-1,750 | $1,250-2,000 | $1,500-2,500 |
| DevOps (consultoría 20h/mes) | $600-1,000 | $800-1,200 | $1,000-1,500 |
| Marketing/Sales (1) | — | $2,000-3,500 | $3,000-5,000 |
| Soporte al cliente (1) | — | $1,500-2,500 | $2,000-3,500 |
| **Total equipo/mes** | **$18,350-29,500** | **$23,550-36,700** | **$31,000-48,500** |

## 3.5 Costos de Marketing y Adquisición

| Canal | MVP (mes 1-4) | Post-MVP (mes 5-8) | Escalamiento (mes 9+) |
|---|---|---|---|
| Google Ads (búsqueda local) | $500-1,500/mes | $2,000-4,000/mes | $5,000-15,000/mes |
| Facebook/Instagram Ads | $500-1,500/mes | $1,500-3,000/mes | $4,000-12,000/mes |
| WhatsApp Marketing | $0-200/mes | $500-1,000/mes | $1,000-3,000/mes |
| SEO (contenido, link building) | $500-1,500/mes | $1,000-2,000/mes | $2,000-5,000/mes |
| Ferias/eventos proveedores | $500-1,000 (único) | $1,000-3,000/evento | $3,000-8,000/evento |
| Material promocional | $300-800 (único) | $500-1,000/mes | $1,000-2,000/mes |
| Partnerships (cámaras, asociaciones) | $0 | $0-500/mes | $1,000-3,000/mes |
| **Total marketing/mes** | **$1,800-6,500** | **$6,500-14,500** | **$17,000-48,000** |

## 3.6 Costos Legales y Administrativos

| Concepto | MVP (único) | Mensual recurrente |
|---|---|---|
| Constitución legal (SA/SRL) | $500-1,500 | — |
| Registro de marca | $200-500 | — |
| Términos y condiciones + Política de privacidad | $1,000-2,500 | — |
| Contratos laborales / Freelance | $500-1,000 | — |
| Contabilidad mensual | — | $200-500 |
| Facturación electrónica | — | $50-150 |
| Seguro (responsabilidad civil, ciberseguridad) | — | $100-300 |
| Asesoría legal continua | — | $200-500 |
| **Total** | **$2,200-5,500** | **$550-1,450/mes** |

## 3.7 Resumen de Costos Mensuales por Etapa

| Categoría | MVP (mes 1-4) | Post-MVP (mes 5-8) | Escalamiento (mes 9-12) | Madurez (mes 13+) |
|---|---|---|---|---|
| **Equipo** | $18,350-29,500 | $23,550-36,700 | $31,000-48,500 | $40,000-65,000 |
| **Infraestructura** | $45-155 | $380-1,025 | $1,000-3,000 | $2,000-8,000 |
| **Servicios terceros** | $50-200 | $300-800 | $600-1,500 | $1,500-4,000 |
| **Marketing** | $1,800-6,500 | $6,500-14,500 | $12,000-30,000 | $20,000-50,000 |
| **Legales + Admin** | $550-1,450 | $550-1,450 | $700-1,800 | $1,000-3,000 |
| **Total mensual** | **$20,795-37,805** | **$31,280-54,475** | **$45,300-84,800** | **$64,500-130,000** |
| **Promedio mensual** | **~$29,300** | **~$42,900** | **~$65,000** | **~$97,250** |

## 3.8 Inversión Total Requerida

| Escenario | 6 meses | 12 meses | 24 meses |
|---|---|---|---|
| **Ajustado (bajo)** | $30,000 × 6 = $180,000 | $180k + $40k × 6 = $420,000 | $420k + $55k × 12 = $1,080,000 |
| **Realista (medio)** | $45,000 × 6 = $270,000 | $270k + $60k × 6 = $630,000 | $630k + $80k × 12 = $1,590,000 |
| **Optimista (alto)** | $60,000 × 6 = $360,000 | $360k + $85k × 6 = $870,000 | $870k + $110k × 12 = $2,190,000 |

### Recomendación de Ronda de Inversión

| Ronda | Monto | Uso | Timeline |
|---|---|---|---|
| **Pre-Seed** | $150,000 - $250,000 | MVP + validación + primer equipo | Mes 0 |
| **Seed** | $500,000 - $1,000,000 | Post-MVP + crecimiento + app móvil | Mes 6-8 |
| **Serie A** | $2,000,000 - $5,000,000 | Escalamiento regional + IA + ERP | Mes 12-18 |

## 3.9 Desglose de Costos para Bootstrapping (Alternativa)

Si se opta por bootstrapping con equipo mínimo:

| Rol | Meses 1-6 | Meses 7-12 | Total 12 meses |
|---|---|---|---|
| 1 Senior Full-Stack (fundador técnico) | $5,000/mes | $5,000/mes | $60,000 |
| 1 Mid Frontend (React) | $3,000/mes | $3,000/mes | $36,000 |
| Diseñador freelance | $2,000 (único) | $1,000 (ocasional) | $3,000 |
| Infraestructura | $100/mes | $200/mes | $1,800 |
| Servicios | $50/mes | $100/mes | $900 |
| Marketing | $300/mes | $500/mes | $4,800 |
| Legales | $1,500 (único) | $200/mes | $3,900 |
| **Total** | **$51,700** | **$58,800** | **~$110,500** |

**Conclusión:** Con ~$110,000-150,000 se puede llegar a un MVP funcional + beta, y con ~$250,000-300,000 se llega a un producto listo para escalar.

---

# 4. RIESGOS Y PLAN DE MITIGACIÓN (Actualizado)

| Riesgo | Prob. | Impacto | Estrategia de mitigación | Plan de contingencia |
|---|---|---|---|---|
| **Baja adopción de proveedores** | Alta | Alto | Onboarding personalizado (primeros 50 gratis sin comisión 3 meses), visitas presenciales, kit de bienvenida | Pivotear a modelo solo B2C o solo B2B |
| **Baja retención de clientes** | Media | Alto | Programa de fidelidad, descuentos por volumen automáticos, notificaciones de precios bajos | Campaña de re-engagement con descuentos |
| **Problemas de logística** | Media | Medio | Convenios con 2-3 empresas de delivery, seguro de envíos, tracking en tiempo real | Iniciar solo con retiro en bodega |
| **Fraude de pagos** | Baja | Alto | Stripe Radar, verificación telefónica, 2FA en montos altos, límite diario de compra | Fondo de garantía para reembolsos |
| **Competencia copia** | Media | Medio | Patentar marca, construir red de proveedores (efecto de red), datos de trazabilidad como diferenciador | Innovación continua en features |
| **Fallas técnicas / caída** | Baja | Alto | Multi-AZ, backups automáticos cada hora, playbook de incidentes, monitoreo 24/7 | Sistema de respaldo manual para pedidos |
| **Problemas de flujo de caja** | Alta | Alto | Cobro de comisiones semanal, suscripciones prepagadas, línea de crédito pre-aprobada | Reducir marketing, priorizar features de alto retorno |
| **Incumplimiento regulatorio** | Baja | Medio | Auditoría legal pre-lanzamiento, asesoría en protección de datos, facturación electrónica cumpliendo Hacienda | Ajustar modelo si cambian regulaciones |

---

# 5. PRÓXIMOS PASOS INMEDIATOS (Plan de Acción)

## Semana 1-2: Validación y Refinamiento
- [ ] Entrevistar a 10 proveedores de alimentos (5 mayoristas, 5 pequeños)
- [ ] Entrevistar a 10 compradores (5 restaurantes, 3 cafeterías, 2 familias)
- [ ] Validar disposición a pagar comisión del 4-8%
- [ ] Definir feature set final del MVP basado en feedback
- [ ] Ajustar modelo de negocio según hallazgos

## Semana 3-4: Fundación Técnica
- [ ] Configurar monorepo (Turborepo + Next.js + Express + Prisma)
- [ ] Configurar base de datos PostgreSQL en Neon/Supabase
- [ ] Ejecutar migraciones iniciales del schema
- [ ] Configurar CI/CD (GitHub Actions)
- [ ] Configurar Sentry + monitoreo básico
- [ ] Desplegar ambiente de staging

## Semana 5-8: Sprint 1 — Core
- [ ] Sistema de autenticación (registro, login, roles, JWT)
- [ ] CRUD de categorías (admin)
- [ ] CRUD de productos (proveedor)
- [ ] Catálogo público con filtros básicos
- [ ] Búsqueda básica (SQL LIKE / PostgreSQL full-text search)

## Semana 9-12: Sprint 2 — Transaccional
- [ ] Carrito de compras (CRUD + validación de stock)
- [ ] Checkout (dirección, método de entrega, resumen)
- [ ] Integración Stripe (pago con tarjeta)
- [ ] Integración SINPE Móvil
- [ ] Integración PayPal
- [ ] Flujo completo de orden (pending → confirmed → processing → delivered)

## Semana 13-16: Sprint 3 — Administración + Pulido
- [ ] Panel admin (gestión de usuarios, productos, pedidos)
- [ ] Dashboard proveedor (productos propios, pedidos recibidos)
- [ ] Notificaciones por email (confirmación, cambio de estado)
- [ ] Perfiles de usuario y configuración
- [ ] Responsive design completo
- [ ] QA integral + bug fixing

## Semana 17-18: Lanzamiento Beta
- [ ] Onboarding de 20 proveedores
- [ ] Invitación a 50 clientes
- [ ] Monitoreo intensivo
- [ ] Corrección de bugs prioritaria
- [ ] Recolección de feedback estructurado

---

> **Documento generado como propuesta detallada. Se recomienda revisión con stakeholders para ajustar prioridades y alcance antes de iniciar desarrollo.**
