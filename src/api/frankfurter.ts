import { API } from '../constants';
import { ExchangeRateResponse } from '../types';

export const fetchExchangeRate = async (): Promise<number> => {
  console.log('========== FRANKFURTER ==========');
  const url = `${API.FRANKFURTER}?base=USD&symbols=EUR`;
  console.log('[Frankfurter] URL:', url);
  
  const response = await fetch(url);
  console.log('[Frankfurter] Estado:', response.status);

  if (!response.ok) {
    console.log('[Frankfurter] Error:', response.status);
    throw new Error('Failed to fetch exchange rate');
  }

  const data: ExchangeRateResponse = await response.json();
  console.log('[Frankfurter] Datos:', JSON.stringify(data));

  if (!data.rates?.EUR) {
    console.log('[Frankfurter] EUR no encontrado');
    throw new Error('EUR rate not found');
  }

  console.log('[Frankfurter] Tasa EUR:', data.rates.EUR);
  console.log('========== FIN FRANKFURTER ==========');

  return data.rates.EUR;
};
