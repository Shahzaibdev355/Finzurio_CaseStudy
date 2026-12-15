import { AgentsSection } from '@/components/case-study/agents-section'
import { ArchitectureSection } from '@/components/case-study/architecture-section'
import { ChallengesSection } from '@/components/case-study/challenges-section'
import { ClosingSection } from '@/components/case-study/closing-section'
import { DashboardSection } from '@/components/case-study/dashboard-section'
import { EngineeringSection } from '@/components/case-study/engineering-section'
import { EvaluationSection } from '@/components/case-study/evaluation-section'
import { HeroSection } from '@/components/case-study/hero-section'
import { OverviewSection } from '@/components/case-study/overview-section'
import { ProjectStatusSection } from '@/components/case-study/project-status-section'
import { SiteFooter } from '@/components/case-study/site-footer'
import { SiteHeader } from '@/components/case-study/site-header'
import { TechStackSection } from '@/components/case-study/tech-stack-section'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <DashboardSection />
        <OverviewSection />
        <AgentsSection />
        <ArchitectureSection />
        <EngineeringSection />
        <EvaluationSection />
        <ChallengesSection />
        
        <TechStackSection />
        <ProjectStatusSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  )
}
