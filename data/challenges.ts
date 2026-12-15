export type Challenge = {
  title: string;
  problem: string;
  approach: string | null;
  outcome: string | null;
};

export const challengesSection = {
  label: "Challenges",
  title: "Real Problems. Real Engineering Decisions.",
  intro:
    "Building the agents was the easy part. These are the problems that took real work, what was done about them, and what changed as a result.",
};

export const challenges: Challenge[] = [
  {
    title: "MCP tool integration",
    problem:
      "Agents needed one reliable way to reach several financial APIs, each with its own response format and failure modes.",
    approach:
      "Wrapped each provider as an MCP tool behind a single gateway, with typed inputs and a consistent error shape, so agents discover and call tools through one interface.",
    outcome:
      "Every specialist uses the same tool calling path. Adding or swapping a data provider no longer touches agent code.",
  },
  {
    title: "Tool calling reliability",
    problem:
      "Models can pick the wrong tool or pass invalid arguments, and a wrong call produces a confident but wrong answer.",
    approach:
      "Kept each specialist to a small tool set with clear descriptions, and added tool selection as a pass/fail metric in the evaluation suite.",
    outcome:
      "Tool selection scored 100% across all 19 evaluation cases, including the off topic cases where no tool should be called.",
  },
  {
    title: "API subscription limits",
    problem:
      "Free tier data plans restrict endpoints and request volume. Company overviews came back without P/E, EPS or margins, and some news queries returned no articles.",
    approach:
      "Designed the agents to report missing data instead of filling the gap, and told them to say when a tool returns nothing.",
    outcome:
      "Answers state what is unavailable, such as the missing ratios on the Apple and Microsoft overviews. Both cases passed faithfulness at 100%.",
  },
  {
    title: "Routing and response quality",
    problem:
      "The supervisor must send each question to the right specialist, and specialist answers had to be clean enough to show a user.",
    approach:
      "Wrote routing cases covering all five specialists plus an off topic case, and reviewed the raw outputs from each evaluation run.",
    outcome:
      "The supervisor routed all 6 routing cases correctly in about a second each. The review also showed that model reasoning text can leak into answers, which is still open.",
  },
  {
    title: "AgentCore deployment",
    problem:
      "The local LangGraph workflow had to be packaged and run on AWS Bedrock AgentCore, with conversation state kept across turns.",
    approach:
      "Containerised the agent workflow for AgentCore Runtime, routed tools through AgentCore Gateway, and moved conversation state into AgentCore Memory with the LangGraph checkpointer.",
    outcome:
      "The same workflow runs on AgentCore, and follow up questions resolve against earlier answers.",
  },
  {
    title: "IAM and infrastructure",
    problem:
      "The runtime needs access to Bedrock models, memory and the gateway, and should have no more access than that.",
    approach:
      "Gave the runtime its own execution role scoped to those services, and added permissions only when a specific call failed.",
    outcome:
      "The runtime runs with a role limited to what the workflow actually uses.",
  },
  {
    title: "Evaluation failures",
    problem:
      "The first full run passed 17 of 19 cases. Both failures were in the portfolio agent, and the obvious fix was to tweak prompts until they passed.",
    approach:
      "Traced each failure to its cause first. The portfolio tool returns a fixed demo portfolio, but the test questions supplied their own share counts, so the tests asked for something the tool cannot do. The test cases were rewritten rather than the prompts.",
    outcome:
      "On re run, both portfolio cases passed with 100% on every metric. The prompts were left unchanged, so the fix did not overfit them to the test set.",
  },
];
