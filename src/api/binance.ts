import { API } from '../constants';
import { P2PResponse } from '../types';

const MAX_RETRIES = 3;
const RETRY_DELAY = 1500;
const MAX_PAGES = 1;
const ROWS_PER_PAGE = 5;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const fetchWithRetry = async (
  url: string, 
  options: RequestInit, 
  retries = MAX_RETRIES
): Promise<Response> => {
  console.log('[Binance] Iniciando petición P2P...');
  console.log('[Binance] URL:', url);
  
  for (let i = 0; i < retries; i++) {
    try {
      console.log(`[Binance] Intento ${i + 1}/${retries}`);
      const response = await fetch(url, options);
      console.log(`[Binance] Estado respuesta: ${response.status}`);
      
      if (response.ok) {
        return response;
      }
      
      if (response.status === 429) {
        console.log('[Binance] Rate limited, esperando...');
        await sleep(RETRY_DELAY * (i + 1));
        continue;
      }
      
      if (response.status >= 500) {
        console.log('[Binance] Error server, reintentando...');
        await sleep(RETRY_DELAY * (i + 1));
        continue;
      }
      
      return response;
    } catch (error) {
      console.log('[Binance] Error en fetch:', error);
      if (i === retries - 1) throw error;
      await sleep(RETRY_DELAY * (i + 1));
    }
  }
  throw new Error('Max retries exceeded');
};

const fetchPage = async (page: number, payTypes: string[], transAmount: string): Promise<P2PResponse | null> => {
  const payload = {
    page,
    rows: ROWS_PER_PAGE,
    asset: 'USDT',
    fiat: 'USD',
    tradeType: 'SELL',
    payTypes: payTypes,
    publisherType: null,
    transAmount: transAmount,
    sortType: 'PRICE_DESC',
  };

  console.log('=== DEBUG BINANCE P2P ===');
  console.log('URL:', API.BINANCE_P2P);
  console.log('Payload:', JSON.stringify(payload, null, 2));
  console.log('=========================');

  const headers = {
    'accept': 'application/json',
    'Content-Type': 'application/json',
  };

  try {
    const response = await fetchWithRetry(API.BINANCE_P2P, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.log(`[Binance] Error en página ${page}:`, error);
    return null;
  }
};

const calculateAverage = (prices: number[]): number => {
  if (prices.length === 0) return 0;
  const sum = prices.reduce((acc, price) => acc + price, 0);
  return sum / prices.length;
};

export const fetchP2PPrice = async (usdtAmount: number): Promise<number> => {
  console.log('========== BINANCE P2P ==========');
  console.log(`[Binance] Buscando precio para: ${usdtAmount} USDT → USD por WallyTech`);
  
  const allPrices: number[] = [];
  const payTypes = ['WallyTech'];
  const transAmount = usdtAmount.toString();
  
  console.log('[Binance] Intentando con payTypes:', payTypes, 'transAmount:', transAmount);

  for (let page = 1; page <= MAX_PAGES; page++) {
    console.log(`[Binance] Obteniendo página ${page}/${MAX_PAGES}...`);
    
    const data = await fetchPage(page, payTypes, transAmount);
    
    console.log('[Binance] Respuesta recibida');
    console.log('[Binance] data:', JSON.stringify(data, null, 2));
    
    if (!data) {
      console.log(`[Binance] Error en página ${page}, continuando...`);
      continue;
    }

    if (data.code !== '000000') {
      console.log(`[Binance] Error en página ${page}:`, data.message);
      continue;
    }

    if (!data || !Array.isArray(data.data) || data.data.length === 0) {
      console.log(`[Binance] No hay más anuncios en página ${page}`);
      break;
    }

    console.log(`[Binance] Página ${page}: ${data.data.length} anuncios`);

    const prices = data.data
      .map((ad: any) => {
        const price = parseFloat(ad.adv?.price || '0');
        console.log(`[Binance] Anuncio: ${ad.advertiser?.nickName}, Precio: ${price}`);
        return price;
      })
      .filter((price) => !isNaN(price) && price > 0);

    allPrices.push(...prices);
    console.log(`[Binance] Total precios acumulados: ${allPrices.length}`);
  }

  console.log('[Binance] Total ofertas obtenidas:', allPrices.length);

  if (allPrices.length === 0) {
    throw new Error('No hay anuncios P2P disponibles');
  }

  const avgPrice = calculateAverage(allPrices);
  console.log('[Binance] Precio promedio:', avgPrice);
  console.log('[Binance] Precio mínimo:', Math.min(...allPrices));
  console.log('[Binance] Precio máximo:', Math.max(...allPrices));
  console.log('========== FIN BINANCE ==========');

  return avgPrice;
};
