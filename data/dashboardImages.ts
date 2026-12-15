export type DashboardImage = {
  id: string;
  title: string;
  caption: string;
  src: string | null;
  expectedPath: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
};

export const dashboardSection = {
  label: "Product",
  title: "Inside Finzurio.",
  intro:
    "Three views of the product: the dashboard overview, the AI assistant, and market analysis.",
};

export const dashboardImages: DashboardImage[] = [
  {
    id: "main-dashboard",
    title: "Main Dashboard",
    caption: "The overview a user lands on.",
    src: "/dashboard/main-dashboard.png",
    expectedPath: "/dashboard/main-dashboard.png",
    alt: "Finzurio main dashboard",
    width: 1600,
    height: 1000,
  },
  {
    id: "assistant",
    title: "AI Assistant",
    caption: "The chat interface where questions reach the supervisor.",
    src: "/dashboard/ai-assistant.png",
    expectedPath: "/dashboard/ai-assistant.png",
    alt: "Finzurio AI assistant chat interface",
    width: 1600,
    height: 1000,
  },
  {
    id: "market-insights",
    title: "Financial Analysis",
    caption: "Market insights and company analysis.",
    src: "/dashboard/market-insights.png",
    expectedPath: "/dashboard/market-insights.png",
    alt: "Finzurio financial analysis and market insights view",
    width: 1600, // replace with the file's real pixel size
    height: 1000, // replace with the file's real pixel size
    fit: "contain",
  },
];
