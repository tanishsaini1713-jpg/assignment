import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { createGeneration, getGenerationsByUserId } from '../services/generation.service';
import { createGenerationSchema, getGenerationsSchema } from '../validators/generation.validator';

export const createGenerationHandler = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const validatedData = createGenerationSchema.parse(req.body);
    const result = await createGeneration(req.userId, validatedData);

    if ('message' in result) {
      res.status(503).json(result);
      return;
    }

    res.status(201).json(result);
  } catch (error) {
    throw error;
  }
};

export const getGenerationsHandler = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const { limit } = getGenerationsSchema.parse(req.query);
    const generations = await getGenerationsByUserId(req.userId, limit);

    res.json({
      generations,
      count: generations.length,
    });
  } catch (error) {
    throw error;
  }
};



