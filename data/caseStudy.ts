export const navigation = [
  { id: 'overview', label: 'Overview' },
  { id: 'agents', label: 'Agents' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'evaluation', label: 'Evaluation' },
] as const

export const hero = {
  eyebrow: 'Engineering case study',
  stack: 'LangGraph · MCP · Bedrock AgentCore',
  titleLines: ['AI Financial Intelligence,', 'Powered by Multi Agent Systems.'],
  emphasis: 'Multi Agent Systems.',
  description:
    'A production oriented AI finance platform built with LangGraph, MCP, and AWS Bedrock AgentCore.',
  detail:
    'Five specialized agents handle market, news, currency, portfolio and financial analysis questions. A supervisor decides which of them each request needs.',
  meta: [
    { term: 'Agents', value: '5 specialists' },
    { term: 'Orchestration', value: 'Supervisor · LangGraph' },
    { term: 'Tooling', value: 'Model Context Protocol' },
    { term: 'Cloud', value: 'AWS Bedrock AgentCore' },
  ],
}

export const overview = {
  label: 'Overview',
  title: 'Financial Intelligence, Beyond the Dashboard.',
  lead: 'Finzurio is an AI assistant for financial questions. Instead of reading charts and tables, you ask in plain language, and Finzurio gathers the data and explains it.',
  paragraphs: [
    {
      heading: 'The problem',
      body: 'Answering an everyday financial question often means switching between a market screener, a news feed, a currency converter and company filings, then piecing the results together by hand.',
    },
    {
      heading: 'How it works',
      body: 'You ask a question in natural language. Finzurio works out what kind of question it is, retrieves the relevant financial data through tools, and returns a written answer grounded in that data.',
    },
    {
      heading: 'Why multiple agents',
      body: 'Market data, news, currencies, portfolios and company financials each need different tools and instructions. Giving each domain its own specialized agent keeps prompts focused and tools scoped, and a supervisor coordinates them.',
    },
  ],
  highlights: [
    { term: 'Five specialized agents', body: 'One for each financial domain, each with its own tools.' },
    { term: 'Supervisor based orchestration', body: 'A supervisor routes every request to the right specialists.' },
    { term: 'Financial data integrations', body: 'Market, company and currency data from external providers.' },
    { term: 'MCP based tool communication', body: 'Agents call tools through the Model Context Protocol.' },
  ],
}

export const engineering = {
  label: 'Engineering',
  title: 'Engineering the Intelligence Behind Finzurio.',
  intro:
    'The decisions that shape how Finzurio reasons, reaches data and runs. Each one is labelled by how far it has been verified.',
}

export const closing = {
  label: 'Closing',
  title: 'Exploring the Future of Financial Intelligence.',
  statement:
    'Finzurio is an exercise in making AI agents dependable: specialized agents with scoped tools, a supervisor that coordinates them, a standard protocol for data access, and evaluation that tests the answers instead of trusting them.',
}
