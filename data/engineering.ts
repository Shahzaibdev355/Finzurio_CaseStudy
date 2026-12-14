import type { Status } from './status'

export type EngineeringHighlight = {
  title: string
  area: string
  body: string
  status: Status
}

export const engineeringHighlights: EngineeringHighlight[] = [
  {
    title: 'LangGraph agent orchestration',
    area: 'Orchestration',
    body: 'The supervisor and the five specialists are modelled as a LangGraph graph, which makes the routing between agents explicit.',
    status: 'implemented',
  },
  {
    title: 'MCP integrations and tool execution',
    area: 'Tools',
    body: 'Financial data tools are exposed through the Model Context Protocol, so agents discover and call them through one interface.',
    status: 'implemented',
  },
  {
    title: 'AWS Bedrock AgentCore Runtime',
    area: 'Runtime',
    body: 'Managed runtime for hosting the agents on AWS, packaged as a container image.',
    status: 'unconfirmed',
  },
  {
    title: 'AgentCore Gateway',
    area: 'Tools',
    body: 'Managed gateway that exposes tools to agents over MCP.',
    status: 'unconfirmed',
  },
  {
    title: 'Short-term conversational memory',
    area: 'Memory',
    body: 'Keeps the context of a conversation so follow-up questions resolve correctly.',
    status: 'unconfirmed',
  },
  {
    title: 'Bedrock Prompt Router',
    area: 'Models',
    body: 'Routes prompts between models according to the complexity of the request.',
    status: 'unconfirmed',
  },
  {
    title: 'Agent policies and guardrails',
    area: 'Safety',
    body: 'Limits on what agents may answer and which tools they may call.',
    status: 'unconfirmed',
  },
  {
    title: 'Error handling and fallbacks',
    area: 'Reliability',
    body: 'What happens when a tool call fails, a provider limit is reached or a model returns an unusable response.',
    status: 'unconfirmed',
  },
]
