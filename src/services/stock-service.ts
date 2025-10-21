export interface StockPriceInfo {
    currentPrice: number;
    lastUpdated: Date;
    movingAverage: number;
}

export interface StockService {
    getCurrentStockPrice(symbol: string): Promise<StockPriceInfo>;
    scheduleStockPriceTracking(symbol: string): Promise<string>;
    getTasks(): { symbol: string; taskId: string }[];
}
