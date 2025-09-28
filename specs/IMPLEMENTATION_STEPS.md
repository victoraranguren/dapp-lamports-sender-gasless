# Pasos de Implementación: DApp Lamports Sender Gasless

Este documento describe el flujo de trabajo y la arquitectura necesaria para implementar la DApp "dapp-lamports-sender-gasless", donde el backend actúa como el Fee Payer (pagador de gas) para una experiencia de usuario sin costos de transacción.

## 1. Preparación del Entorno (Backend/Anchor)

- **Programa Anchor:** Asegurarse de tener el programa `lamports_transfer_anchor` (Rust) compilado correctamente y con el archivo **IDL** (`target/idl/`) accesible.
- **Wallet del Fee Payer:** Crear y financiar una clave privada **única** para el backend. Esta wallet debe tener suficiente SOL para cubrir las tarifas de la red (gas) de todas las transacciones de los usuarios. Esta clave debe guardarse de forma **segura** (ej., en variables de entorno como `BACKEND_FEE_PAYER_SECRET_KEY`).

## 2. Configuración del Frontend (Next.js)

- **Inicialización:** Crear un nuevo proyecto Next.js y configurarlo para TypeScript.
- **Instalación de Librerías:** Instalar `@solana/web3.js`, `@coral-xyz/anchor`, y los adaptadores de wallet (`@solana/wallet-adapter-react`, `@solana/wallet-adapter-react-ui`, etc.).
- **Archivos Clave:** Copiar el IDL (`lamports_transfer_anchor.json`) y el `PROGRAM_ID` a una carpeta de utilidades del frontend para fácil acceso.
- **Contexto de Wallet:** Configurar el `WalletContextProvider` en `_app.tsx` para manejar la conexión de wallets y la conexión RPC.

## 3. Implementación del Flujo Gasless (Backend - API Route)

Se crea un endpoint de API (ej., `/api/create-deposit`) que maneja la lógica de firma.

**Lógica de la API:**

1.  **Recibir Datos:** Aceptar la `userPublicKey` (el remitente), el `amount` a depositar y la `vaultPublicKey` (el receptor).
2.  **Construir TX:** Crear una nueva `Transaction` de Solana.
3.  **Establecer Payer:** Asignar la clave pública del Backend como **`feePayer`** de la transacción.
4.  **Añadir Instrucción:** Añadir la instrucción `deposit` de Anchor (firmada por el usuario).
5.  **Firma Parcial:** Firmar la transacción **parcialmente** con la clave privada del Fee Payer (backend).
6.  **Devolver:** Serializar la transacción (ej., a `base64`) y devolverla al frontend (ej., como `serializedTransaction`).

## 4. Implementación del Flujo Gasless (Frontend - UI)

- **UI de Depósito:** Crear un componente que capture la cantidad a enviar.
- **Proceso de Firma:**
  1.  Solicitar la transacción serializada al endpoint de la API.
  2.  Deserializar la transacción (`Transaction.from(...)`).
  3.  Usar el _hook_ `signTransaction` de la wallet del usuario para obtener la **segunda firma** (la autorización del envío de SOL).
  4.  Usar `sendTransaction` para enviar la transacción, ahora **completamente firmada**, a la red.
- **Feedback:** Mostrar confirmación, firma de la TX o mensajes de error.
