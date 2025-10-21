import { FinnhubAPIError, InvalidStockSymbolError } from "../errors/errors";

export function getErrorResponse<E extends Error>(e: unknown): { status: number; error: string; } {
    const error = (e as E);
    console.error(JSON.stringify(error));

    if (error.name === 'PrismaClientInitializationError') {
        return {
            status: 500,
            error: 'Cannot conenct to DB'
        };
    }

    if (error instanceof FinnhubAPIError) {
        return {
            status: error.status,
            error: error.message
        };
    }

    if (error instanceof InvalidStockSymbolError) {
        return {
            status: 400,
            error: error.message,
        }
    }

    return {
        status: 500,
        error: 'Internal server error'
    };
}
