# Trander - Especificación del Proyecto

## 1. Información General

**Nombre:** Trander  
**Descripción:** Aplicación móvil para calcular el dinero neto recibido al vender USDT por P2P en Binance y recibir en cuenta Wallytech en USD, con conversión a EUR.  
**Plataforma:** Cross-platform (iOS/Android)  
**Tecnología:** Expo (React Native)  
**Backend:** Sin backend - solo llamadas a APIs públicas

---

## 2. Funcionalidad Principal

### Flujo de Uso
1. Usuario ingresa monto en USDT
2. App consulta precio P2P de venta de USDT por USD en Binance
3. Calcula el total en USD a recibir en Wallytech
4. Convierte el monto USD a EUR
5. Muestra resultados en pantalla

### APIs Consumidas

| Recurso | API | Endpoint |
|---------|-----|----------|
| Precio P2P USDT→USD | Binance P2P (no oficial) | `POST https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search` |
| USD → EUR | Frankfurter | `GET https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR` |

---

## 3. Estructura de UI/UX

### Pantalla Principal

**Layout:**
- Header con logo/título "Trander"
- Input numérico para monto USDT
- Card de resultados principales
- Botón de calcular
- Sección de historial (opcional)

**Card de Resultados:**
- Monto USDT ingresado
- Precio P2P (USD/USDT)
- **Total USD** (destacado - monto a recibir en Wallytech)
- **Total EUR** (destacado)
- Última actualización de tasas

### Estilo Visual
- Dark mode por defecto
- Colores: Fondo oscuro, acentos en verde (para valores positivos)
- Tipografía limpia y legible
- Animaciones sutiles en loading

---

## 4. Reglas de Desarrollo

### Arquitectura
- **Patrón:** Clean Architecture con React Native
- **Estado:** React Context o Zustand (ligero)
- **Estilos:** StyleSheet con diseño responsivo

### Estructura de Carpetas
```
src/
├── api/           # Servicios de API
├── components/    # Componentes reutilizables
├── screens/       # Pantallas
├── hooks/         # Custom hooks
├── utils/         # Funciones utilitarias
├── types/         # TypeScript tipos
└── constants/     # Constantes
```

### Manejo de Errores
- Mostrar mensaje amigable si falla API P2P
- Usar caché local si no hay conexión
- Retry automático con exponential backoff

### Reglas Importantes
1. **Sin backend propio** - todo consumo directo de APIs
2. **TypeScript** - tipado estático
3. **ESLint + Prettier** - código limpio
4. **Responsive** - funcionar en diferentes tamaños de pantalla
5. **Performance** - evitar re-renders innecesarios

---

## 5. Datos Locales

### Historial de Consultas (AsyncStorage)
- Monto USDT
- Precio P2P usado
- Total USD calculado
- Total EUR calculado
- Timestamp

---

## 6. Consideraciones Técnicas

### API P2P Binance
- Endpoint no oficial - puede cambiar sin aviso
- Requiere headers: `Content-Type`, `Host`, `Origin`
- Rate limiting: máximo 10 requests/minuto recomendado
- Manejo de errores robusto requerido

### API Frankfurter
- Gratis y sin API key
- Actualización diaria
- Confiable y estable

---

## 7. Funcionalidades Futuras (Opcional)
- Historial de conversiones
- Notificaciones de tasa objetivo
- Widget para Android
- Gráfico de tasas históricas
