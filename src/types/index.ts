export interface P2PAdv {
  adv: {
    advNo: string;
    price: string;
    tradeType: string;
    asset: string;
    fiatUnit: string;
    surplusAmount: string;
    minSingleTransAmount: string;
    maxSingleTransAmount: string;
    tradeMethods: Array<{
      payType: string;
      identifier: string;
      tradeMethodName: string;
    }>;
  };
  advertiser: {
    userNo: string;
    nickName: string;
    monthOrderCount: number;
    monthFinishRate: number;
    positiveRate: number;
  };
}

export interface P2PResponse {
  code: string;
  message: string | null;
  data: P2PAdv[];
  total: number;
  success: boolean;
}

export interface ExchangeRateResponse {
  base: string;
  date: string;
  rates: {
    [key: string]: number;
  };
}

export interface ConversionResult {
  usdtAmount: number;
  p2pPrice: number;
  totalUSD: number;
  totalEUR: number;
  timestamp: number;
}

export interface HistoryItem extends ConversionResult {
  id: string;
}
