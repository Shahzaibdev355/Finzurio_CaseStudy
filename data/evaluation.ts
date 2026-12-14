import { agents } from './agents'

/**
 * Evaluation report. Every value is null until exported from a real evaluation run.
 * Never fill these in by hand with estimates.
 */
export const evaluationSection = {
  label: 'Evaluation',
  title: 'Building Agents Is Not Enough. Evaluating Them Matters.',
  intro:
    'Agent answers are tested against a dataset of questions and judged by a model, so changes to prompts, tools or routing can be measured instead of guessed.',
}

export const evaluationWorkflow = [
  { title: 'Test dataset', body: 'Questions for each agent, with the expected behaviour.' },
  { title: 'Agent run', body: 'Each question runs through the full supervisor workflow.' },
  { title: 'LLM-as-a-judge', body: 'A judge model scores each answer against the criteria.' },
  { title: 'Pass / fail', body: 'Results, failures and latency are recorded per test case.' },
  { title: 'Improve', body: 'Failures drive changes, then the suite runs again.' },
]

export type EvaluationField = { term: string; value: string | null }

export const evaluationMeta: EvaluationField[] = [
  { term: 'Framework', value: null },
  { term: 'Judge model', value: null },
  { term: 'Dataset', value: null },
  { term: 'Test cases', value: null },
  { term: 'Last run', value: null },
]

export type EvaluationResultRow = {
  agent: string
  cases: number | null
  passed: number | null
  failed: number | null
  medianLatencyMs: number | null
}

export const evaluationResults: EvaluationResultRow[] = agents.map((agent) => ({
  agent: agent.name,
  cases: null,
  passed: null,
  failed: null,
  medianLatencyMs: null,
}))

export type FailedCase = { question: string; reason: string }
export const failedCases: FailedCase[] = []

export type Improvement = { change: string; effect: string }
export const improvements: Improvement[] = []
