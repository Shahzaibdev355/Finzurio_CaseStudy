import type { Status } from './status'

export type ArchitectureStep = {
  id: 'user' | 'supervisor' | 'agents' | 'gateway' | 'apis' | 'response'
  title: string
  subtitle: string
  body: string
  status: Status
  /** Progress (0–1) along the animated data path where this stage becomes active */
  at: number
}

export const architectureSection = {
  label: 'System architecture',
  title: 'One Supervisor. Five Specialized Agents.',
  intro:
    'Follow one request through the system: out from the user to the data providers, and back as a single composed answer.',
}

export const architectureSteps: ArchitectureStep[] = [
  {
    id: 'user',
    title: 'User',
    subtitle: 'Natural-language question',
    body: 'A question arrives in plain language through the FinPilot interface.',
    status: 'implemented',
    at: 0,
  },
  {
    id: 'supervisor',
    title: 'Supervisor',
    subtitle: 'LangGraph orchestration',
    body: 'The supervisor receives the request, decides which specialist agents it needs, and routes it to them.',
    status: 'implemented',
    at: 0.04,
  },
  {
    id: 'agents',
    title: 'Specialist agents',
    subtitle: 'Five domain agents',
    body: 'Each specialist handles its part of the task and decides which of its tools to call.',
    status: 'implemented',
    at: 0.15,
  },
  {
    id: 'gateway',
    title: 'MCP Gateway',
    subtitle: 'Model Context Protocol',
    body: 'Tool calls go through MCP, so agents reach data through one standard tool interface rather than custom API code in every agent.',
    status: 'implemented',
    at: 0.28,
  },
  {
    id: 'apis',
    title: 'Financial APIs',
    subtitle: 'FMP · Frankfurter · Alpha Vantage*',
    body: 'External providers return market, company and currency data. *Alpha Vantage is listed only where it is still used.',
    status: 'implemented',
    at: 0.4,
  },
  {
    id: 'response',
    title: 'Response',
    subtitle: 'Composed answer',
    body: 'Results flow back through the agents to the supervisor, which composes one answer for the user.',
    status: 'implemented',
    at: 0.92,
  },
]

export const memoryNode = {
  title: 'Conversational memory',
  subtitle: 'Short-term, per conversation',
  body: 'Short-term memory keeps context across turns, so follow-up questions can refer to earlier answers. Where it runs (AgentCore Memory or in-process) is still to be confirmed.',
  status: 'unconfirmed' as Status,
}

export const deploymentNote =
  'Boundary between local and AWS-hosted components (AgentCore Runtime, AgentCore Gateway) is pending confirmation. See Project Status.'
