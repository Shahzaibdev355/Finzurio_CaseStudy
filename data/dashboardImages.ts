/**
 * The three dashboard screenshots. Drop the real files into /public/dashboard/
 * and set `src` (e.g. '/dashboard/main-dashboard.png'). Keep width/height equal
 * to the real image so the frame reserves the right space.
 */
export type DashboardImage = {
  id: string
  title: string
  caption: string
  src: string | null
  expectedPath: string
  alt: string
  width: number
  height: number
}

export const dashboardSection = {
  label: 'Product',
  title: 'Inside FinPilot.',
  intro: 'Three views of the product. Real screenshots will replace these frames.',
}

export const dashboardImages: DashboardImage[] = [
  {
    id: 'main-dashboard',
    title: 'Main Dashboard',
    caption: 'The overview a user lands on.',
    src: null,
    expectedPath: '/dashboard/main-dashboard.png',
    alt: 'FinPilot main dashboard',
    width: 1600,
    height: 1000,
  },
  {
    id: 'assistant',
    title: 'AI Assistant',
    caption: 'The chat interface where questions reach the supervisor.',
    src: null,
    expectedPath: '/dashboard/ai-assistant.png',
    alt: 'FinPilot AI assistant chat interface',
    width: 1600,
    height: 1000,
  },
  {
    id: 'market-insights',
    title: 'Financial Analysis',
    caption: 'Market insights and company analysis.',
    src: null,
    expectedPath: '/dashboard/market-insights.png',
    alt: 'FinPilot financial analysis and market insights view',
    width: 1600,
    height: 1000,
  },
]
