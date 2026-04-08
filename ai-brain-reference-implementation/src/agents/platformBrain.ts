import { searchKnowledge, getCompanySnapshot } from '../services/supabase.js';
import { runDepartmentAgent } from './departmentAgent.js';
import type { AgentResponse, Department } from '../types/index.js';

function chooseDepartments(query: string): Department[] {
  const q = query.toLowerCase();
  const departments: Department[] = [];

  if (q.includes('listing') || q.includes('lead')) departments.push('sales', 'marketing');
  if (q.includes('rent') || q.includes('cash') || q.includes('expense')) departments.push('finance');
  if (q.includes('maintenance') || q.includes('operations')) departments.push('operations');
  if (q.includes('hire') || q.includes('employee')) departments.push('hr');
  if (q.includes('investment') || q.includes('acquisition')) departments.push('investment');

  return departments.length ? [...new Set(departments)] : ['operations'];
}

export async function runPlatformBrain(companyId: string, query: string): Promise<AgentResponse> {
  const departments = chooseDepartments(query);
  const knowledge = await searchKnowledge(companyId, query);
  const snapshot = await getCompanySnapshot(companyId);

  const responses = await Promise.all(
    departments.map((department) =>
      runDepartmentAgent(department, {
        companyId,
        department,
        query,
        retrievedNotes: [
          `Snapshot: ${JSON.stringify(snapshot)}`,
          ...knowledge
        ]
      })
    )
  );

  const combined = responses
    .map((r) => `## ${r.department.toUpperCase()}\n${r.answer}`)
    .join('\n\n');

  return {
    department: 'platform',
    answer: `Platform Brain reviewed ${departments.length} department agent(s).\n\n${combined}`,
    sources: knowledge,
    confidence: 'high',
    nextActions: ['Show consolidated summary in UI', 'Store run in ai_agent_audit table']
  };
}
