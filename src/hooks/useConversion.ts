import { useCallback } from 'react';
import { useAppStore } from '../store/appStore';
import { fetchP2PPrice, fetchExchangeRate } from '../api';
import { ConversionResult } from '../types';

export const useConversion = () => {
  const {
    usdtAmount,
    cachedData,
    setLoading,
    setResult,
    setError,
    setCachedData,
    addToHistory,
  } = useAppStore();

  const convert = useCallback(async () => {
    console.log('[useConversion] Iniciando conversión...');
    console.log('[useConversion] Monto USDT:', usdtAmount);
    
    const amount = parseFloat(usdtAmount);
    
    if (isNaN(amount) || amount <= 0) {
      console.log('[useConversion] Monto inválido');
      setError('Ingresa un monto válido');
      return;
    }

    setLoading(true);
    setError(null);

    let p2pPrice: number;
    let eurRate: number;

    console.log('[useConversion] Obteniendo precio P2P...');
    try {
      p2pPrice = await fetchP2PPrice(amount);
      console.log('[useConversion] Precio P2P obtenido:', p2pPrice);
      setCachedData({ ...cachedData, p2pPrice, lastUpdate: Date.now() });
    } catch (err) {
      console.log('[useConversion] Error P2P:', err);
      if (cachedData.p2pPrice) {
        console.log('[useConversion] Usando caché P2P:', cachedData.p2pPrice);
        p2pPrice = cachedData.p2pPrice;
        setError('Usando precio en caché. La API puede estar temporalmente no disponible.');
      } else {
        setLoading(false);
        setError('No se pudo obtener el precio P2P. Intenta de nuevo.');
        return;
      }
    }

    console.log('[useConversion] Obteniendo tasa EUR...');
    try {
      eurRate = await fetchExchangeRate();
      console.log('[useConversion] Tasa EUR obtenida:', eurRate);
      setCachedData({ ...cachedData, eurRate, lastUpdate: Date.now() });
    } catch (err) {
      console.log('[useConversion] Error EUR:', err);
      if (cachedData.eurRate) {
        console.log('[useConversion] Usando caché EUR:', cachedData.eurRate);
        eurRate = cachedData.eurRate;
      } else {
        setLoading(false);
        setError('No se pudo obtener la tasa EUR. Intenta de nuevo.');
        return;
      }
    }

    const totalUSD = amount * p2pPrice;
    const totalEUR = totalUSD * eurRate;

    console.log('[useConversion] Resultado:', { amount, p2pPrice, totalUSD, totalEUR });

    const result: ConversionResult = {
      usdtAmount: amount,
      p2pPrice,
      totalUSD,
      totalEUR,
      timestamp: Date.now(),
    };

    setResult(result);
    addToHistory(result);
    setLoading(false);
    console.log('[useConversion] Conversión completada');
  }, [usdtAmount, cachedData, setLoading, setResult, setError, setCachedData, addToHistory]);

  return { convert };
};
