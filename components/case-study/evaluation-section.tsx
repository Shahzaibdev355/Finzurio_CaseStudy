'use client'

import { useRef } from 'react'
import {
  evaluationMeta,
  evaluationResults,
  evaluationSection,
  evaluationWorkflow,
  failedCases,
  improvements,
} from '@/data/evaluation'
import { useGsap } from '@/hooks/use-gsap'
import { gsap, MEDIA, REVEAL_START } from '@/lib/gsap'
import { Container, Eyebrow, Placeholder } from './primitives'
import { SectionHeading } from './section-heading'

function Cell({ value }: { value: number | null }) {
  return value === null ? <Placeholder>TBD</Placeholder> : <span className="tabular-nums">{value}</span>
}

function LatencyCell({ value }: { value: number | null }) {
  return value === null ? (
    <Placeholder>TBD</Placeholder>
  ) : (
    <span className="tabular-nums">{(value / 1000).toFixed(1)}s</span>
  )
}

function EmptyLedger({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-dashed border-slate bg-card p-5">
      <Eyebrow>{title}</Eyebrow>
      <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  )
}

export function EvaluationSection() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, (mm) => {
    mm.add(MEDIA.motion, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-eval-flow]', start: REVEAL_START, once: true } })
      tl.from('[data-eval-line]', { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'power2.inOut' }).from(
        '[data-eval-step]',
        { autoAlpha: 0, y: 14, stagger: 0.12 },
        0.1,
      )
      gsap.from('[data-eval-row]', {
        autoAlpha: 0,
        x: -10,
        stagger: 0.05,
        scrollTrigger: { trigger: '[data-eval-table]', start: REVEAL_START, once: true },
      })
    })
  })

  return (
    <section
      ref={ref}
      id="evaluation"
      aria-labelledby="evaluation-title"
      className="border-t border-border py-24 md:py-32"
    >
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="evaluation-title"
          label={evaluationSection.label}
          title={evaluationSection.title}
          intro={evaluationSection.intro}
        />

        <div data-eval-flow className="relative">
          <span aria-hidden data-eval-line className="absolute left-0 right-0 top-4 hidden h-px bg-slate md:block" />
          <ol className="relative grid gap-6 md:grid-cols-5 md:gap-4">
            {evaluationWorkflow.map((step, i) => (
              <li key={step.title} data-eval-step className="flex gap-4 md:flex-col md:gap-3">
                <span
                  aria-hidden
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-foreground bg-background text-xs font-semibold tabular-nums text-foreground"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-medium text-foreground">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)]">
          <dl className="flex flex-col divide-y divide-border self-start rounded-lg border border-border bg-card">
            {evaluationMeta.map((m) => (
              <div key={m.term} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <dt className="text-sm text-muted-foreground">{m.term}</dt>
                <dd className="text-right text-sm font-medium text-foreground">
                  {m.value ?? <Placeholder>TBD</Placeholder>}
                </dd>
              </div>
            ))}
          </dl>

          <div data-eval-table className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <caption className="border-b border-border px-5 py-3.5 text-left text-xs uppercase tracking-[0.12em] text-muted-foreground">
                Results by agent · run of 8 Dec 2026
              </caption>
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-[0.1em] text-muted-foreground">
                  <th scope="col" className="px-5 py-3 font-medium">Agent</th>
                  <th scope="col" className="px-3 py-3 text-right font-medium">Cases</th>
                  <th scope="col" className="px-3 py-3 text-right font-medium">Passed</th>
                  <th scope="col" className="px-3 py-3 text-right font-medium">Failed</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">Median latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {evaluationResults.map((row) => (
                  <tr key={row.agent} data-eval-row>
                    <th scope="row" className="px-5 py-3.5 font-medium text-foreground">{row.agent}</th>
                    <td className="px-3 py-3.5 text-right"><Cell value={row.cases} /></td>
                    <td className="px-3 py-3.5 text-right"><Cell value={row.passed} /></td>
                    <td className="px-3 py-3.5 text-right"><Cell value={row.failed} /></td>
                    <td className="px-5 py-3.5 text-right"><LatencyCell value={row.medianLatencyMs} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {failedCases.length === 0 ? (
            <EmptyLedger title="Failed test cases">
              No failed cases in the latest run.
            </EmptyLedger>
          ) : (
            <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5">
              <Eyebrow>Failed test cases</Eyebrow>
              <ul className="flex flex-col gap-4">
                {failedCases.map((c) => (
                  <li key={c.question} className="text-sm leading-relaxed">
                    <p className="font-medium text-foreground">{c.question}</p>
                    <p className="text-muted-foreground">{c.reason}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {improvements.length === 0 ? (
            <EmptyLedger title="Improvements from evaluation">
              No changes have been made from evaluation results yet.
            </EmptyLedger>
          ) : (
            <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5">
              <Eyebrow>Improvements from evaluation</Eyebrow>
              <ul className="flex flex-col gap-4">
                {improvements.map((c) => (
                  <li key={c.change} className="text-sm leading-relaxed">
                    <p className="font-medium text-foreground">{c.change}</p>
                    <p className="text-muted-foreground">{c.effect}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}