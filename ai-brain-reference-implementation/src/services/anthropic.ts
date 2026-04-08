import Anthropic from '@anthropic-ai/sdk';
import { env } from './env.js';

export const anthropic = new Anthropic({
  apiKey: env.anthropicKey
});

export async function complete(system: string, prompt: string): Promise<string> {
  const response = await anthropic.messages.create({
    model: env.claudeModel,
    max_tokens: 900,
    system,
    messages: [{ role: 'user', content: prompt }]
  });

  const first = response.content[0];
  return first && first.type === 'text' ? first.text : 'No text response returned.';
}
