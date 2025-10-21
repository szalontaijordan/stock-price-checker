import { Router } from 'express';
import { services } from '../services/services';
import { getErrorResponse } from '../utils/get-error-response';

const router = Router();

router.get('/_tasks', (_, res) => {
    res.send({ tasks: services.stockService.getTasks() });
});

router.get('/:symbol', async (req, res) => {
    try {
        const { symbol } = req.params;
        const result = await services.stockService.getCurrentStockPrice(symbol);

        res.send(result);
    } catch (e) {
        const { status, error } = getErrorResponse(e);
        res.status(status).send({ error });
    }
});

router.put('/:symbol', async (req, res) => {
    try {
        const { symbol } = req.params;
        const id = await services.stockService.scheduleStockPriceTracking(symbol);

        res.status(201).send({ id });
    } catch (e) {
        const { status, error } = getErrorResponse(e);
        res.status(status).send({ error });
    }
});

export default router;
