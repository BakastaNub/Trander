export const API = {
  BINANCE_P2P: 'https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search',
  FRANKFURTER: 'https://api.frankfurter.dev/v1/latest',
} as const;

export const BINANCE_HEADERS = {
  'Content-Type': 'application/json',
  'Host': 'p2p.binance.com',
  'Origin': 'https://p2p.binance.com',
} as const;

export const COLORS = {
  background: '#121212',
  surface: '#1E1E1E',
  primary: '#00C853',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  border: '#333333',
  error: '#FF5252',
} as const;
