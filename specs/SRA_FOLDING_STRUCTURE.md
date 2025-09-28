El nombre más apropiado y descriptivo para el archivo en tu carpeta `specs/` es **`SRA_FOLDER_STRUCTURE.md`** o **`ARCHITECTURE_FOLDING.md`**.

Usaremos **`SRA_FOLDER_STRUCTURE.md`** por ser más directo.

---

## Contenido del Archivo `specs/SRA_FOLDER_STRUCTURE.md`

````markdown
# 📂 SRA Folder Structure: dapp-lamports-sender-gasless

Este documento define la estructura de carpetas de la DApp Next.js, aplicando la metodología **Scope-Rule-Architecture (SRA)** (o Folding) para asegurar la separación modular de la lógica, la interfaz y la infraestructura.

---

## Estructura de Proyecto General

```typescript

dapp-lamports-sender-gasless/
├── src/
│ │
│ // 1. CAPA DE ARQUITECTURA / INFRAESTRUCTURA (Alcance Global)
│ ├── services/
│ │ ├── apiService.js // Maneja fetch genérico a API routes
│ │ └── utilityService.js // Helpers comunes (conversión de Lamports, etc.)
│ │
│ ├── components/
│ │ ├── Button.js // Componentes de UI comunes
│ │ └── Layout.js // Layout de la aplicación
│ │
│ ├── providers/
│ │ └── WalletContextProvider.tsx // Proveedor de Wallets y Conexión RPC
│ │
│ // 2. DOMINIO ESPECÍFICO (Alcance Local: La DApp Gasless)
│ ├── lamports-sender/
│ │ │
│ │ // A. RULE (Lógica de Negocio y Comunicación con Backend)
│ │ ├── services/
│ │ │ ├── SenderService.ts // 🔑 RULE: Funciones para construir la TX,
│ │ │ │ // llamar al backend (/api/create-deposit),
│ │ │ │ // y manejar la serialización/deserialización.
│ │ │ │
│ │ // B. SCOPE (Implementación Visual)
│ │ ├── components/
│ │ │ ├── DepositForm.tsx // 🔑 SCOPE: El formulario. Llama a SenderService.
│ │ │ └── WalletStatus.tsx // Muestra el estado de la wallet conectada.
│ │ │
│ │ // C. ARCHITECTURE (Configuración Local del Dominio)
│ │ └── config/
│ │ ├── constants.ts // PROGRAM_ID, VAULT_PUBKEY, etc.
│ │
│ // 3. RUTAS DE NEXT.JS
│ ├── pages/
│ │ ├── \_app.tsx
│ │ └── index.tsx // Usa los componentes de lamports-sender
│ │
│ // 4. RUTAS DE API (El Backend)
│ ├── pages/api/
│ │ └── create-deposit.ts // 🔑 SCOPE/RULE: El endpoint que usa la clave del Fee Payer
│ │
│ └── target/
│ └── idl/
│ └── lamports_transfer_anchor.json
```
````

---

## Detalle del Plegado (Folding) por Capa

| Capa SRA                         | Propósito en este Proyecto                                                                                                                                | Ejemplos de Archivos                                                                            |
| :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| **ARCHITECTURE** (Global)        | **Infraestructura Común:** Archivos genéricos de UI, conexión a Solana, y servicios que no cambian por la lógica de negocio.                              | `providers/WalletContextProvider.tsx`, `components/Layout.js`                                   |
| **RULE** (Reglas de Negocio)     | **Lógica Central:** El "cómo" de la DApp. Define cómo se crea, firma y procesa una transacción **gasless**. Debe ser código puro y testeable.             | `lamports-sender/services/SenderService.ts`, `pages/api/create-deposit.ts` (parte de la lógica) |
| **SCOPE** (Implementación Local) | **Presentación/Interfaz:** Archivos que dependen directamente del framework (React) para manejar el estado y renderizar la UI, llamando a la capa `RULE`. | `lamports-sender/components/DepositForm.tsx`, `pages/index.tsx`                                 |

```

```
