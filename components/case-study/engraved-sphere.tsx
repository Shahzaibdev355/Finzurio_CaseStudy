import {
  meridianRadii,
  ORBIT,
  orbitFrontPath,
  orbitNodes,
  parallels,
  rosettePath,
  rosettePhases,
  SPHERE,
} from '@/lib/sphere-geometry'
import { cn } from '@/lib/utils'

const rosettes = rosettePhases.map((phase) => rosettePath(phase))
const { C, R } = SPHERE

/**
 * Guilloché sphere engraved in charcoal and silver linework.
 * The orbit carries five ledger-green nodes, one per specialist agent.
 */
export function EngravedSphere({
  idPrefix,
  className,
  showOrbit = true,
}: {
  idPrefix: string
  className?: string
  showOrbit?: boolean
}) {
  const shadeId = `${idPrefix}-shade`
  const orbitTransform = `rotate(${ORBIT.tilt} ${C} ${C})`

  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={cn('block h-full w-full overflow-visible', className)}>
      <defs>
        <radialGradient id={shadeId} cx="38%" cy="32%" r="72%">
          <stop offset="0%" style={{ stopColor: 'var(--card)' }} />
          <stop offset="68%" style={{ stopColor: 'var(--background)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--border)' }} />
        </radialGradient>
      </defs>

      <g data-sphere-rosette className="fill-none stroke-slate" strokeWidth={0.5} opacity={0.75}>
        {rosettes.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {showOrbit && (
        <g data-sphere-orbit>
          <ellipse
            cx={C}
            cy={C}
            rx={ORBIT.rx}
            ry={ORBIT.ry}
            transform={orbitTransform}
            className="fill-none stroke-slate"
            strokeWidth={0.75}
            strokeDasharray="2 5"
          />
          {orbitNodes
            .filter((n) => !n.front)
            .map((n, i) => (
              <circle key={i} data-sphere-node cx={n.x} cy={n.y} r={4} className="fill-ledger stroke-card" strokeWidth={2} />
            ))}
        </g>
      )}

      <circle data-sphere-outline cx={C} cy={C} r={R} fill={`url(#${shadeId})`} className="stroke-foreground" strokeWidth={1.1} />

      <g data-sphere-meridians transform={`rotate(-18 ${C} ${C})`} className="fill-none stroke-foreground" strokeWidth={0.5} opacity={0.5}>
        {meridianRadii.map((rx, i) => (
          <ellipse key={i} cx={C} cy={C} rx={rx} ry={R} />
        ))}
      </g>

      <g data-sphere-parallels className="fill-none stroke-slate" strokeWidth={0.6}>
        {parallels.map((p, i) => (
          <ellipse key={i} cx={C} cy={p.cy} rx={p.rx} ry={p.ry} />
        ))}
      </g>

      {showOrbit && (
        <g data-sphere-orbit-front>
          <path d={orbitFrontPath} className="fill-none stroke-foreground" strokeWidth={0.9} opacity={0.6} />
          {orbitNodes
            .filter((n) => n.front)
            .map((n, i) => (
              <circle key={i} data-sphere-node cx={n.x} cy={n.y} r={4.5} className="fill-ledger stroke-card" strokeWidth={2} />
            ))}
        </g>
      )}
    </svg>
  )
}
