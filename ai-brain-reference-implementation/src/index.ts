import { runPlatformBrain } from './agents/platformBrain.js';
import { draftInUserVoice } from './agents/personalAI.js';

async function main() {
  console.log('=== Platform Brain Demo ===');
  const platform = await runPlatformBrain(
    'company_123',
    'Create a stronger property listing from this address and also suggest lead-conversion improvements.'
  );
  console.log(platform.answer);
  console.log('\nNext actions:', platform.nextActions);

  console.log('\n=== Personal AI Demo ===');
  const personal = await draftInUserVoice(
    'user_42',
    'Can you send a quick follow-up to the tenant and confirm the viewing time for tomorrow?'
  );
  console.log(personal.answer);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
