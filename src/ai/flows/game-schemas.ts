import { z } from 'zod';
import { Character } from '@/lib/game-types';

export const GameStateSchema = z.object({
  character: z.custom<Character>(),
  story: z.array(z.string()).describe('The last few events in the story.'),
  playerAction: z.string().describe('The action the player just took.'),
});
export type GameState = z.infer<typeof GameStateSchema>;

export const GameUpdateSchema = z.object({
  story: z
    .string()
    .describe('The next part of the story. Keep it to 1-2 sentences.'),
  actions: z
    .array(z.string())
    .length(4)
    .describe('Four creative, relevant actions the player can take next.'),
});
export type GameUpdate = z.infer<typeof GameUpdateSchema>;
