# Trander

Calculadora de dinero neto para ventas USDT via Binance P2P.

## Descripción

Trander es una aplicación móvil que te permite calcular cuánto dinero neto recibirás en tu cuenta WallyTech al vender USDT por P2P en Binance. También muestra el equivalente en euros para un mejor control de las tasas cambiarias.

## Características

- **Precio P2P en tiempo real** - Consulta los precios actuales de Binance P2P
- **Filtro por método de pago** - Específicamente para WallyTech
- **Filtro por monto** - El precio varía según la cantidad a vender
- **Conversión a EUR** - Ve tu dinero en euros también
- **Historial local** - Guarda tus consultas anteriores
- **Modo offline** - Usa caché cuando la API no está disponible

## Tecnologías

- **Expo** (React Native) - Cross-platform
- **TypeScript** - Tipado estático
- **Zustand** - Estado global
- **AsyncStorage** - Persistencia local

## Installation

```bash
# Instalar dependencias
npm install

# Iniciar desarrollo
npm start

# Construir Android
npx expo prebuild --platform android
cd android && ./gradlew assembleDebug
```

## Estructura del Proyecto

```
src/
├── api/           # Integraciones con APIs externas
├── components/    # Componentes reutilizables
├── constants/     # Constantes y configuración
├── hooks/         # Custom hooks
├── screens/       # Pantallas de la app
├── store/         # Estado global (Zustand)
└── types/         # Tipos TypeScript
```

## API

La app consume:

- **Binance P2P API** - Precios de mercado P2P
- **Frankfurter API** - Tasas de cambio USD a EUR

## Licencia

MIT
