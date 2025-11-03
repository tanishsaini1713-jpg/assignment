import mongoose from 'mongoose';
import { Generation, GenerationCreateInput, GenerationResponse } from '../models/Generation';

const GENERATION_DELAY_MS = 1500; // 1.5 seconds
const OVERLOAD_CHANCE = 0.2; // 20%

const simulateDelay = (): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, GENERATION_DELAY_MS));
};

const shouldReturnOverloaded = (): boolean => {
  return Math.random() < OVERLOAD_CHANCE;
};

const generateImageUrl = (prompt: string, style: string): string => {
  // Simulate image URL generation
  const timestamp = Date.now();
  const hash = Buffer.from(`${prompt}-${style}-${timestamp}`).toString('base64').substring(0, 20);
  return `https://example.com/generated-images/${hash}.png`;
};

export const createGeneration = async (
  userId: string,
  input: GenerationCreateInput
): Promise<GenerationResponse | { message: string }> => {
  // Simulate generation delay
  await simulateDelay();

  // 20% chance of returning overloaded message
  if (shouldReturnOverloaded()) {
    return { message: 'Model overloaded' };
  }

  if (!mongoose.isValidObjectId(userId)) {
    throw new Error('Invalid user ID');
  }

  const imageUrl = input.imageUpload || generateImageUrl(input.prompt, input.style);

  const generation = new Generation({
    user_id: new mongoose.Types.ObjectId(userId),
    prompt: input.prompt,
    style: input.style,
    image_url: imageUrl,
    status: 'completed',
  });

  await generation.save();

  return {
    id: generation._id.toString(),
    imageUrl: generation.image_url,
    prompt: generation.prompt,
    style: generation.style,
    createdAt: generation.created_at,
    status: generation.status,
  };
};

export const getGenerationsByUserId = async (
  userId: string,
  limit: number = 5
): Promise<GenerationResponse[]> => {
  if (!mongoose.isValidObjectId(userId)) {
    return [];
  }

  const generations = await Generation.find({ user_id: new mongoose.Types.ObjectId(userId) })
    .sort({ created_at: -1 })
    .limit(limit)
    .exec();

  return generations.map((generation) => ({
    id: generation._id.toString(),
    imageUrl: generation.image_url,
    prompt: generation.prompt,
    style: generation.style,
    createdAt: generation.created_at,
    status: generation.status,
  }));
};
