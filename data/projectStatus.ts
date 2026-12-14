import type { Status } from './status'

export const projectStatusSection = {
  label: 'Status',
  title: 'Where FinPilot Stands Today.',
  intro:
    'Every label below is meant to be backed by configuration or a working deployment. Anything not yet confirmed says so.',
}

export type DeploymentEntry = { component: string; status: Status; evidence: string | null }

export const deployments: DeploymentEntry[] = [
  { component: 'Frontend', status: 'unconfirmed', evidence: null },
  { component: 'Backend (FastAPI)', status: 'unconfirmed', evidence: null },
  { component: 'AgentCore Runtime', status: 'unconfirmed', evidence: null },
]

export const workingCapabilities: string[] = [
  'Natural-language financial questions routed by the supervisor',
  'Five specialized agents: Market, News, Currency, Portfolio, Financial Analysis',
  'Financial data retrieval through MCP tools',
]

/* Fill from project notes; left empty rather than guessed */
export const knownLimitations: string[] = []
export const remainingImprovements: string[] = []
