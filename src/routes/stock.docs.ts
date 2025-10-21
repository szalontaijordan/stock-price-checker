/**
 * @openapi
 * /stock/{symbol}:
 *   get:
 *     summary: Retrieve current stock price
 *     tags:
 *       - Stock
 *     description: Retrieves and displays the current stock price, the last updated time, and the moving average for the given symbol
 *     parameters:
 *       - in: path
 *         name: symbol
 *         required: true
 *         schema:
 *           type: string
 *         description: Stock symbol (e.g., AAPL, TSLA)
 *     responses:
 *       200:
 *         description: Successful response with stock data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 symbol:
 *                   type: string
 *                   description: The stock symbol
 *                   example: AAPL
 *                 price:
 *                   type: number
 *                   description: Current stock price
 *                   example: 172.45
 *                 lastUpdated:
 *                   type: string
 *                   format: date-time
 *                   description: Timestamp of the last update
 *                   example: '2025-10-21T14:30:00Z'
 *                 movingAverage:
 *                   type: number
 *                   description: Moving average of the stock price
 *                   example: 170.12
 *       400:
 *         description: Bad request, e.g., invalid symbol
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid stock symbol"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Something went wrong"
 */
/**
 * @openapi
 * /stock/{symbol}:
 *   put:
 *     summary: Schedule stock price tracking
 *     tags:
 *       - Stock
 *     description: Schedules tracking for the stock price of the given symbol
 *     parameters:
 *       - in: path
 *         name: symbol
 *         required: true
 *         schema:
 *           type: string
 *         description: Stock symbol to track (e.g., AAPL, TSLA)
 *     responses:
 *       201:
 *         description: Tracking scheduled successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   description: ID of the scheduled tracking task
 *                   example: "123e4567-e89b-12d3-a456-426614174000"
 *       400:
 *         description: Bad request, e.g., invalid symbol
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid stock symbol"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Something went wrong"
 */
