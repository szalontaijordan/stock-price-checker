import { FinnhubStockService } from "./finnhub.stock-service";
import { StockService } from "./stock-service";

export interface Services {
    stockService: StockService;
}

export const services: Services = {
    get stockService() {
        return new FinnhubStockService()
    }
};
