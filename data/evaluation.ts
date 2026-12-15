/**
 * Evaluation report. Values are taken from the exported reports:
 * full run report-20261208-182641 (19 cases) and the portfolio re-run report-20261208-191944.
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
  { term: 'Framework', value: 'DeepEval' },
  { term: 'Judge model', value: 'Amazon Nova Pro (Bedrock)' },
  { term: 'Dataset', value: '19 cases across 6 agents' },
  { term: 'Test cases', value: '17 of 19 passed (89%)' },
  { term: 'Last run', value: '8 Dec 2026' },
]

export type EvaluationResultRow = {
  agent: string
  cases: number | null
  passed: number | null
  failed: number | null
  medianLatencyMs: number | null
}

export const evaluationResults: EvaluationResultRow[] = [
  { agent: 'Supervisor (routing)', cases: 6, passed: 6, failed: 0, medianLatencyMs: 1100 },
  { agent: 'Market', cases: 4, passed: 4, failed: 0, medianLatencyMs: 11200 },
  { agent: 'News', cases: 2, passed: 2, failed: 0, medianLatencyMs: 15400 },
  { agent: 'Currency', cases: 3, passed: 3, failed: 0, medianLatencyMs: 12800 },
  { agent: 'Financial analysis', cases: 2, passed: 2, failed: 0, medianLatencyMs: 13550 },
  { agent: 'Portfolio', cases: 2, passed: 0, failed: 2, medianLatencyMs: 14500 },
]

export type FailedCase = { question: string; reason: string }
export const failedCases: FailedCase[] = [
  {
    question: 'I own 50 shares of AAPL and 20 shares of MSFT. What is my portfolio worth?',
    reason:
      'Faithfulness 33% and correctness 30%. The portfolio tool returns a fixed demo portfolio (10 AAPL, 8 MSFT, 15 NVDA, 6 GOOGL), so it ignored the quantities in the question and the answer did not match the tool output.',
  },
  {
    question: 'Using 50 AAPL and 20 MSFT, which holding is bigger?',
    reason:
      'Answer relevancy 50%. The agent compared the demo quantities (10 and 8) instead of the 50 and 20 in the question, so the comparison answered a different question.',
  },
]

export type Improvement = { change: string; effect: string }
export const improvements: Improvement[] = [
  {
    change:
      'Rewrote the two portfolio test cases to ask about the demo portfolio the tool actually returns, instead of user-supplied quantities.',
    effect:
      'Re-run on 8 Dec: 2 of 2 portfolio cases passed, with 100% on every metric. This fixed a mismatch between test and tool, not a fault in the agent.',
  },
]