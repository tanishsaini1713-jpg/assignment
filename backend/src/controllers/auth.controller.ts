import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { createUser, findUserByEmail, comparePassword, generateToken } from '../services/auth.service';
import { signupSchema, loginSchema } from '../validators/auth.validator';

export const signup = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const validatedData = signupSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await findUserByEmail(validatedData.email);
    if (existingUser) {
      res.status(409).json({ error: 'User with this email already exists' });
      return;
    }

    const user = await createUser(validatedData);
    const token = generateToken(user.id);

    res.status(201).json({
      message: 'User created successfully',
      user,
      token,
    });
  } catch (error) {
    throw error;
  }
};

export const login = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const user = await findUserByEmail(validatedData.email);
    if (!user) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const isPasswordValid = await comparePassword(validatedData.password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const userId = user._id.toString();
    const token = generateToken(userId);

    res.json({
      message: 'Login successful',
      user: {
        id: userId,
        email: user.email,
        created_at: user.created_at,
      },
      token,
    });
  } catch (error) {
    throw error;
  }
};
