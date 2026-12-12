import express from 'express';
import errorHandler from './middlewares/errorHandler.js';
import healthRouter from './routes/healthRouter.js';
import authRouter from './routes/authRouter.js';

const app = express();

app.use(express.json());

// Routes
app.use('/api/health', healthRouter);

app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
	res.json({ message: 'Blog API is running!' });
});

// Gestionnaire 404
app.use((req, res) => {
	res.status(404).json({
		error: 'Route not found',
	});
});

// Gestionnaire d'erreurs
app.use(errorHandler);

export default app;
