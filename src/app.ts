import express from 'express';
import 'dotenv/config';
import { rateLimit } from 'express-rate-limit';
import { exampleRouter } from './routes/example';

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minutes
  limit: 50, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  standardHeaders: 'draft-7', // draft-6: `RateLimit-*` headers; draft-7: combined `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
});

require('dotenv').config();
const cors = require('cors');

const app = express();
app.use(cors());
app.use(limiter);
app.use(express.json());

app.use(exampleRouter)

export { app };