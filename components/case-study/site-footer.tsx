import { Container } from './primitives'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <Container className="flex flex-col justify-between gap-3 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <p>
          <span className="font-serif text-base text-foreground">Finzurio</span> · Engineering case study
        </p>
        <p>Metrics, links and screenshots marked TBD are pending verification.</p>
      </Container>
    </footer>
  )
}
