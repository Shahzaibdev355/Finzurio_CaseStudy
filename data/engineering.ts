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
    body: 'Managed runtime that hosts the agents on AWS, packaged as a container image.',
    status: 'implemented',
  },
  {
    title: 'AgentCore Gateway',
    area: 'Tools',
    body: 'Managed gateway that exposes the tools to the agents over MCP.',
    status: 'implemented',
  },
  {
    title: 'Short term conversational memory',
    area: 'Memory',
    body: "Conversation state is checkpointed per thread with LangGraph's AgentCoreMemorySaver, so follow up questions resolve against earlier answers.",
    status: 'implemented',
  },
  {
    title: 'Bedrock Prompt Router',
    area: 'Models',
    body: 'Routes each prompt to a suitable model according to the complexity of the request.',
    status: 'implemented',
  },
  {
    title: 'Agent policies and guardrails',
    area: 'Safety',
    body: 'Limits on what the agents may answer and which tools they may call.',
    status: 'implemented',
  },
  {
    title: 'Error handling and fallbacks',
    area: 'Reliability',
    body: 'Handles failed tool calls, provider rate limits and unusable model responses without breaking the conversation.',
    status: 'implemented',
  },
]