import express from 'express';
import swaggerUi from 'swagger-ui-express';
import jsdoc from 'swagger-jsdoc';

import dotenv from 'dotenv';
import stockRoutes from './routes/stock';

dotenv.config();
const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.get('/', (_, res) => res.send({ status: 'ok' }));
app.use('/stock', stockRoutes);

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(jsdoc({
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Stock price checker API',
            version: '1.0.0',
        },
    },
    apis: ['./src/routes/stock.docs.ts'],
})));

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
