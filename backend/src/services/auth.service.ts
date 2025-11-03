import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { User, UserCreateInput, UserPublic, IUser } from '../models/User';

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-change-in-production';
const JWT_EXPIRES_IN = '7d';

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const verifyToken = (token: string): { userId: string } => {
  return jwt.verify(token, JWT_SECRET) as { userId: string };
};

export const createUser = async (input: UserCreateInput): Promise<UserPublic> => {
  const hashedPassword = await hashPassword(input.password);

  const user = new User({
    email: input.email,
    password: hashedPassword,
  });

  await user.save();

  return {
    id: user._id.toString(),
    email: user.email,
    created_at: user.created_at,
  };
};

export const findUserByEmail = async (email: string): Promise<IUser | null> => {
  return User.findOne({ email: email.toLowerCase() }).exec();
};

export const findUserById = async (id: string): Promise<UserPublic | null> => {
  if (!mongoose.isValidObjectId(id)) {
    return null;
  }

  const user = await User.findById(id).exec();

  if (!user) {
    return null;
  }

  return {
    id: user._id.toString(),
    email: user.email,
    created_at: user.created_at,
  };
};
