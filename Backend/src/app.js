import express from 'express';
import config from './config.js';
import { connectdb } from './DB/index.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// Middlewares de seguridad
import { securityHeaders, rejectNoSqlOperators } from './Middlewares/security.middleware.js';
// Rutas de mis recursos
import { router as userRoutes } from './Modules/Users/routes.js';
import { authRouter } from './Modules/auth/routes.js';
import { classRouter } from './Modules/class/routes.js';

const app = express();

const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

app.disable('x-powered-by');
app.use(securityHeaders);

app.use(express.static(path.join(_dirname, 'public')));
app.use('/uploads', express.static(path.join(process.cwd(), 'src/public/uploads')));

app.use(cors({
  origin: config.urlCors.url,
  credentials: true
}));

app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
app.use(rejectNoSqlOperators);

app.set('port', config.app.port);
connectdb();

// RUTAS
app.use('/users', userRoutes);
app.use('/auth', authRouter);
app.use('/class', classRouter);

export default app;
