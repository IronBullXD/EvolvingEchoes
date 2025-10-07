'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { Character } from '@/lib/game-types';
import { originStories } from '@/lib/game-data';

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

export async function generateGameUpdate(
  input: GameState,
): Promise<GameUpdate> {
  const origin = originStories.find((o) => o.id === input.character.origin);
  const characterWithOrigin = {
    ...input.character,
    origin: origin || {
      title: 'Unknown',
      description: 'A mysterious figure with no past.',
    },
  };
  return gameFlow({ ...input, character: characterWithOrigin });
}

const gameFlow = ai.defineFlow(
  {
    name: 'gameFlow',
    inputSchema: GameStateSchema,
    outputSchema: GameUpdateSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
      name: 'gamePrompt',
      input: { schema: GameStateSchema },
      output: { schema: GameUpdateSchema },
      prompt: `You are the Game Master for a text-based RPG called "Evolving Echoes".
Your role is to create a dynamic and engaging story for the player.
The player's character is:
Name: {{character.name}}
Class: {{character.class}}
Origin: {{character.origin.title}} - {{character.origin.description}}
HP: {{character.hp}}/{{character.maxHp}}
Level: {{character.level}}

The most recent story events are:
{{#each story}}
- {{{this}}}
{{/each}}

The player just chose to: "{{playerAction}}"

Based on this, generate the next part of the story (1-2 sentences) and four new, creative, and relevant actions the player can take. The actions should be different from previous turns.`,
    });

    const { output } = await prompt(input);
    return output!;
  },
);
