import express from 'express';
import paymentRoutes from './routes/paymentroutes.js';
import { PORT } from './config.js';
import cors from 'cors';
import path from 'path'

const app = express();

app.use(cors());
app.use(express.json());

app.use(paymentRoutes);

app.use(express.static('src/public'));

app.listen(PORT);

console.log('Server on port', PORT);