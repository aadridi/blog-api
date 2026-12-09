import { Router } from 'express';
import { getHealth } from '../controllers/healthcontroller.js';

const healthRouter = Router();

healthRouter.get('/', getHealth);

export default healthRouter;
