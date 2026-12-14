'use client'

import { type KeyboardEvent, useRef, useState } from 'react'
import { agents, agentsSection } from '@/data/agents'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { Container, Eyebrow } from './primitives'
import { SectionHeading } from './section-heading'

const HUB = { c: 160, r: 112 }
const hubPositions = agents.map((_, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / agents.length
  return { x: Math.round(HUB.c + HUB.r * Math.cos(a)), y: Math.round(HUB.c + HUB.r * Math.sin(a)) }
})

function AgentHub({ activeIndex, onSelect }: { activeIndex: number; onSelect: (i: number) => void }) {
  return (
    <svg viewBox="0 0 320 320" className="h-auto w-full max-w-sm" role="img" aria-label="Supervisor connected to five specialist agents">
      <circle cx={HUB.c} cy={HUB.c} r={HUB.r} className="fill-none stroke-border" strokeDasharray="2 5" />
      {hubPositions.map((p, i) => (
        <line
          key={agents[i].id}
          data-hub-spoke
          x1={HUB.c}
          y1={HUB.c}
          x2={p.x}
          y2={p.y}
          className={cn('transition-[stroke] duration-500', i === activeIndex ? 'stroke-ledger' : 'stroke-border')}
          strokeWidth={i === activeIndex ? 1.5 : 1}
        />
      ))}
      <circle cx={HUB.c} cy={HUB.c} r={50} className="fill-card stroke-foreground" />
      <circle cx={HUB.c} cy={HUB.c} r={42} className="fill-none stroke-slate" strokeWidth={0.5} />
      <text
        x={HUB.c}
        y={HUB.c + 3.5}
        textAnchor="middle"
        className="fill-foreground text-[9px] font-medium uppercase tracking-[0.1em]"
      >
        Supervisor
      </text>
      {hubPositions.map((p, i) => {
        const active = i === activeIndex
        return (
          <g
            key={agents[i].id}
            data-hub-node
            onClick={() => onSelect(i)}
            className="cursor-pointer"
            aria-hidden="true"
          >
            <circle
              cx={p.x}
              cy={p.y}
              r={22}
              className={cn('transition-colors duration-500', active ? 'fill-ledger stroke-ledger' : 'fill-card stroke-foreground')}
            />
            <text
              x={p.x}
              y={p.y + 3.5}
              textAnchor="middle"
              className={cn('text-[9.5px] font-semibold tracking-[0.08em] transition-colors duration-500', active ? 'fill-card' : 'fill-foreground')}
            >
              {agents[i].code}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function AgentsSection() {
  const ref = useRef<HTMLElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const active = agents[activeIndex]

  useGsap(ref, (mm) => {
    mm.add(MEDIA.motion, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-agents-body]', start: REVEAL_START, once: true } })
      tl.from('[data-hub-spoke]', { drawSVG: 0, duration: 0.9, stagger: 0.08, ease: 'power2.inOut' })
        .from('[data-hub-node]', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.07, ease: 'back.out(2)' }, 0.3)
        .from('[data-agent-tab]', { autoAlpha: 0, x: -12, stagger: 0.06 }, 0.2)
    })
  })

  useGsap(
    ref,
    (mm) => {
      mm.add(MEDIA.motion, () => {
        gsap.from('[data-agent-panel] > *', { autoAlpha: 0, y: 10, duration: 0.5, stagger: 0.05 })
      })
    },
    [activeIndex],
  )

  const select = (i: number, focus = false) => {
    setActiveIndex(i)
    if (focus) tabRefs.current[i]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = agents.length - 1
    const map: Record<string, number> = {
      ArrowDown: activeIndex === last ? 0 : activeIndex + 1,
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowUp: activeIndex === 0 ? last : activeIndex - 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    }
    if (e.key in map) {
      e.preventDefault()
      select(map[e.key], true)
    }
  }

  return (
    <section ref={ref} id="agents" aria-labelledby="agents-title" className="border-t border-border bg-card py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading id="agents-title" label={agentsSection.label} title={agentsSection.title} intro={agentsSection.intro} />

        <div data-agents-body className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          <div role="tablist" aria-label="Specialist agents" aria-orientation="vertical" className="flex flex-col gap-1">
            {agents.map((agent, i) => {
              const selected = i === activeIndex
              return (
                <button
                  key={agent.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  data-agent-tab
                  role="tab"
                  id={`agent-tab-${agent.id}`}
                  aria-selected={selected}
                  aria-controls="agent-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={onKeyDown}
                  className={cn(
                    'flex min-h-12 items-center justify-between gap-4 rounded-md border px-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                    selected ? 'border-foreground bg-background' : 'border-transparent hover:bg-background',
                  )}
                >
                  <span className="font-medium text-foreground">{agent.name}</span>
                  <span className={cn('text-xs font-semibold tracking-[0.1em]', selected ? 'text-ledger-text' : 'text-muted-foreground')}>
                    {agent.code}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex justify-center">
            <AgentHub activeIndex={activeIndex} onSelect={(i) => select(i)} />
          </div>

          <div
            id="agent-panel"
            role="tabpanel"
            aria-labelledby={`agent-tab-${active.id}`}
            data-agent-panel
            className="flex flex-col gap-6 rounded-lg border border-border bg-background p-6 md:p-8"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-3xl leading-tight text-foreground">{active.name}</h3>
              <span className="text-xs font-semibold tracking-[0.1em] text-ledger-text">{active.code}</span>
            </div>
            <div className="flex flex-col gap-3">
              <Eyebrow>Responsibilities</Eyebrow>
              <ul className="flex flex-col gap-2">
                {active.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-base leading-relaxed text-foreground">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ledger" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 border-t border-border pt-5">
              <Eyebrow>Example question</Eyebrow>
              <p className="font-serif text-xl leading-snug text-pretty text-foreground italic">
                {'“'}
                {active.exampleQuestion}
                {'”'}
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">Illustrative question, not a recorded transcript.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
