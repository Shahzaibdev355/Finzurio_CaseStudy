'use client'

import { useRef, useState } from 'react'
import { agents } from '@/data/agents'
import { architectureSection, architectureSteps, deploymentNote, memoryNode } from '@/data/architecture'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { Container, Eyebrow, StatusBadge } from './primitives'
import { SectionHeading } from './section-heading'

const stepIndex = Object.fromEntries(architectureSteps.map((s, i) => [s.id, i])) as Record<string, number>

function FlowNode({
  stepId,
  active,
  children,
  className,
}: {
  stepId: string
  active: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-flow-node={stepId}
      className={cn(
        'relative z-10 flex flex-col items-center gap-1 rounded-lg border bg-card px-4 py-3 text-center transition-[border-color,box-shadow,opacity] duration-500',
        active ? 'border-foreground shadow-soft opacity-100' : 'border-border opacity-60',
        className,
      )}
    >
      {children}
    </div>
  )
}

function Connector({ active, label }: { active: boolean; label?: string }) {
  return (
    <div aria-hidden className="relative flex h-10 items-center justify-center">
      <span className="absolute inset-y-0 w-px bg-border" />
      <span
        className={cn(
          'absolute top-0 w-px origin-top bg-ledger transition-transform duration-700 ease-out',
          active ? 'scale-y-100' : 'scale-y-0',
        )}
        style={{ height: '100%' }}
      />
      {label && (
        <span className="relative ml-24 bg-background px-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          {label}
        </span>
      )}
    </div>
  )
}

function FlowDiagram({ active }: { active: number }) {
  const on = (id: string) => active >= stepIndex[id]
  return (
    <div className="flex w-full flex-col" aria-hidden>
      <FlowNode stepId="user" active={on('user')} className="self-center">
        <span className="text-sm font-medium text-foreground">User</span>
        <span className="text-xs text-muted-foreground">Natural-language question</span>
      </FlowNode>
      <Connector active={on('supervisor')} label="request" />

      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch">
        <div aria-hidden />

        <FlowNode stepId="supervisor" active={on('supervisor')} className="min-w-44">
          <span className="text-sm font-medium text-foreground">Supervisor</span>
          <span className="text-xs text-muted-foreground">LangGraph</span>
        </FlowNode>

        <div className="hidden items-stretch sm:flex">
          {/* horizontal connector */}
          <div aria-hidden className="relative flex w-6 shrink-0 items-center">
            <span className="absolute inset-x-0 h-px bg-border" />
            <span
              className={cn(
                'absolute inset-x-0 h-px origin-left bg-ledger transition-transform duration-700 ease-out',
                on('supervisor') ? 'scale-x-100' : 'scale-x-0',
              )}
            />
          </div>

          {/* memory node */}
          <div
            className={cn(
              'z-10 flex min-w-0 flex-col justify-center rounded-lg border bg-card px-3 py-3 text-center transition-[border-color,box-shadow,opacity] duration-500',
              on('supervisor') ? 'border-foreground shadow-soft opacity-100' : 'border-border opacity-60',
            )}
          >
            <span className="text-balance text-sm font-medium text-foreground">AgentCore Memory</span>
            <span className="text-xs text-muted-foreground">Chat checkpoints</span>
          </div>
        </div>
      </div>


      <Connector active={on('agents')} label="route" />
      <FlowNode stepId="agents" active={on('agents')} className="flex-row flex-wrap justify-center gap-1.5 px-3">
        {agents.map((a) => (
          <span
            key={a.id}
            className={cn(
              'rounded-sm border px-2 py-1 text-[11px] font-semibold tracking-[0.08em] transition-colors duration-500',
              on('agents') ? 'border-ledger text-ledger-text' : 'border-border text-muted-foreground',
            )}
          >
            {a.code}
          </span>
        ))}
      </FlowNode>
      <Connector active={on('gateway')} label="tool call" />
      <FlowNode stepId="gateway" active={on('gateway')} className="self-center">
        <span className="text-sm font-medium text-foreground">MCP Gateway</span>
        <span className="text-xs text-muted-foreground">Model Context Protocol</span>
      </FlowNode>
      <Connector active={on('apis')} label="fetch" />
      <FlowNode stepId="apis" active={on('apis')} className="self-center">
        <span className="text-sm font-medium text-foreground">Financial APIs</span>
        <span className="text-xs text-muted-foreground">FMP · Frankfurter · Alpha Vantage*</span>
      </FlowNode>
      <div
        className={cn(
          'mt-4 flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm transition-[border-color,opacity] duration-500',
          on('response') ? 'border-ledger text-ledger-text opacity-100' : 'border-border text-muted-foreground opacity-60',
        )}
      >
        {/* <span></span> */}
        Results return through the agents to the supervisor, then to the user
      </div>
    </div>
  )
}

export function ArchitectureSection() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(architectureSteps.length - 1)

  useGsap(ref, (mm, root) => {
    mm.add(MEDIA.story, () => {
      setActive(0)
      const st = gsap.timeline({
        scrollTrigger: {
          trigger: '[data-arch-steps]',
          start: 'top 55%',
          end: 'bottom 55%',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress
            let idx = 0
            architectureSteps.forEach((s, i) => {
              if (p >= s.at) idx = i
            })
            setActive((prev) => (prev === idx ? prev : idx))
          },
        },
      })
      st.to('[data-arch-meter]', { scaleY: 1, ease: 'none' })
      return () => setActive(architectureSteps.length - 1)
    })

    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.querySelectorAll('[data-arch-step]'), {
        autoAlpha: 0,
        y: 16,
        stagger: 0.08,
        scrollTrigger: { trigger: '[data-arch-steps]', start: REVEAL_START, once: true },
      })
    })
  })

  return (
    <section style={{ border: '' }} ref={ref} id="architecture" aria-labelledby="architecture-title" className="border-t border-border py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="architecture-title"
          label={architectureSection.label}
          title={architectureSection.title}
          intro={architectureSection.intro}
        />

        <div data-arch-stage className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="relative flex gap-6">
            <div aria-hidden className="relative hidden w-px shrink-0 bg-border lg:block">
              <span data-arch-meter className="absolute inset-0 origin-top scale-y-0 bg-ledger" />
            </div>
            <ol data-arch-steps className="flex flex-col gap-2 lg:gap-16 lg:py-8">
              {architectureSteps.map((step, i) => {
                const isActive = i === active
                return (
                  <li
                    key={step.id}
                    data-arch-step
                    aria-current={isActive ? 'step' : undefined}
                    className={cn(
                      'flex flex-col gap-1.5 rounded-lg border p-4 transition-[border-color,background-color,opacity] duration-500',
                      isActive ? 'border-border bg-card shadow-soft' : 'border-transparent lg:opacity-55',
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-medium text-foreground">{step.title}</h3>
                      <StatusBadge status={step.status} />
                    </div>
                    <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground">{step.subtitle}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            <div className="rounded-xl border border-border bg-background p-5 md:p-6">
              <FlowDiagram active={active} />
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Eyebrow>Conversational memory</Eyebrow>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ledger px-3 py-1 text-xs font-medium uppercase tracking-[0.1em] text-ledger-text">
                  <span aria-hidden className="size-1.5 rounded-full bg-ledger" />
                  Implemented
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Short-term memory keeps context across turns, so follow-up questions can refer to earlier answers.
                Conversation state is checkpointed per thread using LangGraph&apos;s AgentCoreMemorySaver, backed by
                Amazon Bedrock AgentCore Memory.
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Agents are orchestrated with LangGraph and deployed on AWS Bedrock AgentCore, with tools served through
              the Model Context Protocol gateway.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
