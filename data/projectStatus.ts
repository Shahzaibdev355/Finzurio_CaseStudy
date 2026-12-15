import type { Status } from './status'

export const projectStatusSection = {
  label: 'Status',
  title: 'Where Finzurio Stands Today.',
  intro:
    'What works today, what is deployed and where, and what is still open.',
}

export type DeploymentEntry = { component: string; status: Status; evidence: string | null }

export const deployments: DeploymentEntry[] = [
  {
    component: 'Frontend',
    status: 'deployed',
    evidence: 'React.js dashboard with the main view, AI assistant and market analysis screens',
  },
  {
    component: 'Backend (FastAPI)',
    status: 'implemented',
    evidence: 'API layer that passes chat requests to the supervisor and returns the answer',
  },
  {
    component: 'AgentCore Runtime',
    status: 'implemented',
    evidence: 'Agent workflow packaged as a container image, with AgentCore Memory for chat state',
  },
  {
    component: 'AgentCore Gateway',
    status: 'implemented',
    evidence: 'Financial tools exposed over MCP; the evaluation run called them live',
  },
]

export const workingCapabilities: string[] = [
  'Natural language financial questions routed by the supervisor',
  'Five specialized agents: Market, News, Currency, Portfolio, Financial Analysis',
  'Financial data retrieval through MCP tools',
  'Conversation memory across turns with AgentCore Memory',
  'Automated evaluation: 17 of 19 cases passed in the full run, and the portfolio re run passed 2 of 2',
]

export const knownLimitations: string[] = [
  'The portfolio tool works on a fixed demo portfolio and does not accept user supplied holdings',
  'Free tier data plans leave out some fundamentals (P/E, EPS, margins) and return no news for some tickers',
  'Model reasoning text can appear in answers',
  'Market data is delayed by one trading day',
]

export const remainingImprovements: string[] = [
  'Let users enter their own holdings in the portfolio agent',
  'Strip reasoning text from answers before they reach the user',
  'Expand the evaluation set beyond 19 cases, especially for the news and analysis agents',
  'Move to a data plan that includes the missing fundamentals',
]