import 'dotenv/config';

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env var: ${name}`);
  return value;
}

export const env = {
  supabaseUrl: required('SUPABASE_URL'),
  supabaseKey: required('SUPABASE_SERVICE_ROLE_KEY'),
  anthropicKey: required('ANTHROPIC_API_KEY'),
  claudeModel: process.env.CLAUDE_MODEL ?? 'claude-3-7-sonnet-latest',
};
