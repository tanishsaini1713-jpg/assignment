import { Router } from 'express';
import { createGenerationHandler, getGenerationsHandler } from '../controllers/generation.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authenticateToken, createGenerationHandler);
router.get('/', authenticateToken, getGenerationsHandler);

export default router;



