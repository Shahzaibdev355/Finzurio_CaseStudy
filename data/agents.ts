export type Agent = {
  id: string
  name: string
  shortName: string
  code: string
  responsibilities: string[]
  exampleQuestion: string
}

/* Exact agent names from the Finzurio specification. Describe only supported functionality. */
export const agents: Agent[] = [
  {
    id: 'market',
    name: 'Market Agent',
    shortName: 'Market',
    code: 'MKT',
    responsibilities: [
      'Market information and stock-related research.',
      'Retrieves relevant market data and interprets it.',
    ],
    exampleQuestion: 'How has Nvidia’s share price moved over the past month?',
  },
  {
    id: 'news',
    name: 'News Agent',
    shortName: 'News',
    code: 'NWS',
    responsibilities: [
      'Retrieves financial news.',
      'Adds news context to answers about companies and markets.',
    ],
    exampleQuestion: 'What recent news is affecting Apple?',
  },
  {
    id: 'currency',
    name: 'Currency Agent',
    shortName: 'Currency',
    code: 'FX',
    responsibilities: [
      'Currency conversion and exchange-rate information.',
      'Handles currency-related questions.',
    ],
    exampleQuestion: 'What is 2,500 US dollars in euros at today’s rate?',
  },
  {
    id: 'portfolio',
    name: 'Portfolio Agent',
    shortName: 'Portfolio',
    code: 'PRT',
    responsibilities: ['Portfolio-related analysis and insights.'],
    exampleQuestion: 'How is my portfolio split across sectors?',
  },
  {
    id: 'financial-analysis',
    name: 'Financial Analysis Agent',
    shortName: 'Financial Analysis',
    code: 'FIN',
    responsibilities: [
      'Financial data analysis.',
      'Interprets company financials and key metrics.',
    ],
    exampleQuestion: 'What do Microsoft’s latest margins say about its profitability?',
  },
]

export const agentsSection = {
  label: 'Specialists',
  title: 'Five Agents. One Financial Intelligence System.',
  intro:
    'Each agent owns one financial domain and only the tools that domain needs. The supervisor in the centre decides which of them a question requires.',
}
