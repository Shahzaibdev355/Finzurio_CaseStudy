export type TechItem = { name: string; note?: string; placeholder?: boolean }
export type TechCategory = { category: string; items: TechItem[] }

export const techStackSection = {
  label: 'Stack',
  title: 'The Technology Behind FinPilot.',
}

export const technologyStack: TechCategory[] = [
  { category: 'AI & Orchestration', items: [{ name: 'LangChain' }, { name: 'LangGraph' }] },
  { category: 'LLM & Cloud AI', items: [{ name: 'AWS Bedrock' }, { name: 'Amazon Bedrock AgentCore' }] },
  { category: 'Agent Communication', items: [{ name: 'Model Context Protocol (MCP)' }] },
  { category: 'Backend', items: [{ name: 'Python' }, { name: 'FastAPI' }] },
  {
    category: 'Financial Data',
    items: [
      { name: 'Financial Modeling Prep (FMP)' },
      { name: 'Alpha Vantage', note: 'Confirm it is still used' },
      { name: 'Frankfurter' },
    ],
  },
  {
    category: 'Frontend',
    items: [{ name: 'React' }, { name: 'TypeScript' }, { name: 'Tailwind CSS' }, { name: 'shadcn/ui' }],
  },
  {
    category: 'Evaluation',
    items: [
      { name: 'Evaluation framework', placeholder: true },
      { name: 'Judge model', placeholder: true },
    ],
  },
  { category: 'Infrastructure', items: [{ name: 'AWS' }, { name: 'Amazon ECR' }, { name: 'AWS IAM' }] },
]
