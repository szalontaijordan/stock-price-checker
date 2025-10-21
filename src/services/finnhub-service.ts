import { FinnhubAPIError, InvalidStockSymbolError } from "../errors/errors";

export class FinnhubService {

    async getStockPriceData(symbol: string): Promise<{ currentPrice: number; lastUpdated: Date }> {
        const { c, t } = await this.callAPI('/quote', `symbol=${symbol}`);

        return {
            currentPrice: c,
            lastUpdated: new Date(t * 1000)
        };
    }

    async validateSymbol(symbol: string): Promise<void> {
        if (!symbol || symbol.trim() === '') {
            throw new InvalidStockSymbolError('Stock symbol cannot be empty');
        }

        const { count } = await this.callAPI('/search', `q=${symbol}`);

        if (count === 0) {
            throw new InvalidStockSymbolError(`Invalid stock symbol: ${symbol}`);
        }
    }

    async checkMarket(): Promise<boolean> {
        const { isOpen } = await this.callAPI('/stock/market-status');
        return !!isOpen;
    }

    private async callAPI<T extends any = any>(path: string, params?: string): Promise<T> {
        const apiURL = 'https://finnhub.io/api/v1';
        console.log('GET', apiURL, path, params);

        const result = await fetch(`${apiURL}${path}?exchange=US&token=${process.env.FINNHUB_API_KEY}${params ? `&${params}` : ''}`);
        const json = await result.json();

        if (!result.ok) {
            console.error(json);
            throw new FinnhubAPIError(json.error, result.status);
        }

        return json as T;
    }
}
