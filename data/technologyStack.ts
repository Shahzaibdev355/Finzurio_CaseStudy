export type TechItem = { name: string; note?: string; placeholder?: boolean }
export type TechCategory = { category: string; items: TechItem[] }

export const techStackSection = {
  label: 'Stack',
  title: 'The Technology Behind FinPilot.',
}

export const technologyStack: TechCategory[] = [
  { category: 'AI & Orchestration', items: [{ name: 'LangChain' }, { name: 'LangGraph' }] },
  {
    category: 'LLM & Cloud AI',
    items: [{ name: 'Amazon Bedrock' }, { name: 'Bedrock AgentCore' }, { name: 'Amazon Nova Pro', note: 'judge model' }],
  },
  { category: 'Agent Communication', items: [{ name: 'Model Context Protocol (MCP)' }] },
  { category: 'Backend', items: [{ name: 'Python' }, { name: 'FastAPI' }] },
  {
    category: 'Financial Data',
    items: [
      { name: 'Financial Modeling Prep (FMP)' },
      { name: 'Alpha Vantage' },
      { name: 'Frankfurter' },
    ],
  },
  {
    category: 'Frontend',
    items: [{ name: 'React' }, { name: 'TypeScript' }, { name: 'Tailwind CSS' }, { name: 'shadcn/ui' }],
  },
  {
    category: 'Evaluation',
    items: [{ name: 'DeepEval', note: 'LLM-as-a-judge' }, { name: 'Amazon Nova Pro', note: 'judge model' }],
  },
  {
    category: 'Infrastructure',
    items: [{ name: 'AWS' }, { name: 'Amazon ECR' }, { name: 'AWS IAM' }, { name: 'AgentCore Memory' }],
  },
]