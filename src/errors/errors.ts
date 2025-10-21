export class FinnhubAPIError extends Error {
    constructor(public message = 'Failed to fetch stock data', public status = 500) {
        super(message);
    }
}

export class InvalidStockSymbolError extends Error {
    constructor(public message: string) {
        super(message)
    }
}
