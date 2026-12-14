export type Challenge = {
  title: string
  problem: string
  /** Leave null until documented from project history */
  approach: string | null
  /** Only record an outcome that evidence supports */
  outcome: string | null
}

export const challengesSection = {
  label: 'Challenges',
  title: 'Real Problems. Real Engineering Decisions.',
  intro:
    'Each challenge reads as problem, engineering approach, then verified outcome. Approaches and outcomes are shown only once they are documented.',
}

export const challenges: Challenge[] = [
  {
    title: 'MCP tool integration',
    problem: 'Connecting agents to financial tools through MCP and keeping that communication reliable.',
    approach: null,
    outcome: null,
  },
  {
    title: 'Tool-calling reliability',
    problem: 'Models do not always call the right tool, or call it with valid arguments.',
    approach: null,
    outcome: null,
  },
  {
    title: 'API subscription limits',
    problem: 'Financial data providers restrict endpoints and request volume by subscription tier.',
    approach: null,
    outcome: null,
  },
  {
    title: 'Routing and response quality',
    problem: 'The supervisor has to send each question to the right specialists and combine their results into one good answer.',
    approach: null,
    outcome: null,
  },
  {
    title: 'AgentCore deployment',
    problem: 'Packaging and running the agent workflow on AWS Bedrock AgentCore.',
    approach: null,
    outcome: null,
  },
  {
    title: 'IAM and infrastructure',
    problem: 'Granting the runtime the permissions it needs, and nothing more.',
    approach: null,
    outcome: null,
  },
  {
    title: 'Evaluation failures',
    problem: 'Acting on failed test cases without overfitting the prompts to the test set.',
    approach: null,
    outcome: null,
  },
]
