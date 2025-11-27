import express from 'express';
import logger from "./Middleware/logger.js";
import handler404 from "./Middlewares/404handler.js";
import errorHandlerh from "./Middlewares/errorHandler.js";

const app = express();

app.use(express.json());
app.use(logger);
app.use(handler404);

export default app;