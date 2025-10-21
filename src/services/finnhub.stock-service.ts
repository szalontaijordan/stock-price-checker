import { schedule, ScheduledTask } from 'node-cron';

import { FinnhubService } from "./finnhub-service";
import { PrismaClient } from '../../generated/prisma';
import { StockPriceInfo, StockService } from './stock-service';

const DEFAULT_NUMBER_OF_HISTORIC_PRICES = 10;

export class FinnhubStockService implements StockService {

    private static tasks = new Map<string, ScheduledTask>();

    constructor(private numberOfHistoricPrices: number = DEFAULT_NUMBER_OF_HISTORIC_PRICES) {};

    async getCurrentStockPrice(symbol: string): Promise<StockPriceInfo> {
        try {
            const service = new FinnhubService();
            await service.validateSymbol(symbol);

            const latestPrice = await service.getStockPriceData(symbol);
            const movingAverage = await this.calculateMovingAverage(symbol, latestPrice.currentPrice);

            return {
                ...latestPrice,
                movingAverage,
            }
        } catch (e) {
            throw e;
        }
    }

    async scheduleStockPriceTracking(symbol: string): Promise<string> {
        if (FinnhubStockService.tasks.has(symbol)) {
            console.warn(`Tracking for ${symbol} is already scheduled.`);
            return FinnhubStockService.tasks.get(symbol)!.id;
        }

        const service = new FinnhubService();
        await service.validateSymbol(symbol);

        const task = schedule('* * * * *', async () => {
            try {
                console.log('Checking stock price for', symbol, new Date().toString());
                const isMarketOpen = await service.checkMarket();

                if (isMarketOpen) {
                    await this.createStockPriceRecord(symbol);
                    await this.cleanupOldRecords(symbol);
                }
            } catch (e) {
                console.error(`Error tracking stock price for ${symbol}:`, (e as Error).message);
            }
        });

        console.log(`Scheduled tracking for ${symbol} with task ID ${task.id}`);
        FinnhubStockService.tasks.set(symbol, task);
        return task.id;
    }

    getTasks(): { symbol: string; taskId: string }[] {
        return [...FinnhubStockService.tasks.entries()].map(([symbol, task]) => ({ symbol, taskId: task.id }));
    }

    private async createStockPriceRecord(symbol: string): Promise<unknown> {
        const prisma = new PrismaClient();

        try {
            console.log('Creating stock price record for', symbol);
            const { currentPrice, lastUpdated } = await new FinnhubService().getStockPriceData(symbol);
            const record = await prisma.stockPrice.create({
                data: {
                    symbol,
                    date: lastUpdated,
                    price: currentPrice
                }
            });
            return record;
        } catch (e) {
            throw e;
        } finally {
            await prisma.$disconnect();
        }
    }

    private async cleanupOldRecords(symbol: string): Promise<void> {
        console.log('Cleaning up old records for', symbol);
        const prisma = new PrismaClient();

        try {
            const dateBefore = new Date(Date.now() - this.numberOfHistoricPrices * 60 * 1000);
            const deleteResult = await prisma.stockPrice.deleteMany({
                where: {
                    symbol,
                    createdAt: { lt: dateBefore }
                }
            });

            if (deleteResult.count > 0) {
                console.log(`Deleted ${deleteResult.count} old records for ${symbol}.`);
            }
        } catch (e) {
            throw e;
        } finally {
            await prisma.$disconnect();
        }
    }

    private async calculateMovingAverage(symbol: string, currentPrice: number): Promise<number> {
        const prisma = new PrismaClient();

        try {
            const stockPrices = await prisma.stockPrice.findMany({
                where: { symbol },
                orderBy: { createdAt: 'desc' },
                take: this.numberOfHistoricPrices - 1
            });
            
            const historicPrices = [currentPrice, ...stockPrices.map(sp => sp.price)];

            if (historicPrices.length < this.numberOfHistoricPrices) {
                console.warn(`Calculating moving average with fewer data points than expected. (${historicPrices.length} / ${this.numberOfHistoricPrices})`);
            }

            return historicPrices.reduce((sum, price) => sum + price, 0) / historicPrices.length;
        } catch (e) {
            throw e;
        } finally {
            await prisma.$disconnect();
        }
    }
}
