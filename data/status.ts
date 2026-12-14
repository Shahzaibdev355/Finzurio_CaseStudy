/**
 * Evidence-based status labels. Only upgrade an item once there is evidence:
 * code in the repository (implemented), a working deployment (deployed),
 * configuration that has not been tested end to end (configured), or a plan.
 * `unconfirmed` means the case study has not yet been given evidence either way.
 */
export type Status = 'implemented' | 'deployed' | 'configured' | 'planned' | 'unconfirmed'

export const statusMeta: Record<Status, { label: string; description: string }> = {
  implemented: { label: 'Implemented', description: 'Built and working in the codebase' },
  deployed: { label: 'Deployed', description: 'Running on public or AWS infrastructure' },
  configured: { label: 'Configured · not verified', description: 'Set up, not yet tested end to end' },
  planned: { label: 'Planned', description: 'Intended, not yet built' },
  unconfirmed: { label: 'Status to confirm', description: 'Awaiting evidence before labelling' },
}

export const statusOrder: Status[] = ['implemented', 'deployed', 'configured', 'planned', 'unconfirmed']
