// Example Supabase Edge Function entrypoint
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';

serve(async (req) => {
  const body = await req.json().catch(() => ({}));

  return new Response(
    JSON.stringify({
      ok: true,
      message: 'Platform Brain edge function placeholder',
      received: body
    }),
    {
      headers: { 'Content-Type': 'application/json' }
    }
  );
});
