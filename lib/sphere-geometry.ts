const C = 200
const R = 138
const round = (n: number) => Math.round(n * 10) / 10

export const SPHERE = { C, R, origin: `${C} ${C}` }

export const meridianRadii = Array.from({ length: 12 }, (_, i) =>
  round(Math.abs(Math.cos((i / 12) * Math.PI)) * R),
).filter((rx) => rx > 1 && rx < R)

export const parallels = [-60, -40, -20, 0, 20, 40, 60].map((deg) => {
  const phi = (deg * Math.PI) / 180
  const rx = R * Math.cos(phi)
  return { cy: round(C + R * Math.sin(phi)), rx: round(rx), ry: round(rx * 0.24) }
})

/** Guilloché band: interlaced sine rings around the sphere, like banknote engraving */
export function rosettePath(phase: number, base = R + 24, amp = 6, lobes = 40, steps = 480) {
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const r = base + amp * Math.sin(lobes * t + phase)
    d += `${i === 0 ? 'M' : 'L'}${round(C + r * Math.cos(t))} ${round(C + r * Math.sin(t))}`
  }
  return `${d}Z`
}

export const rosettePhases = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3]

export const ORBIT = { rx: 186, ry: 50, tilt: -16 }

function orbitPoint(a: number) {
  const th = (ORBIT.tilt * Math.PI) / 180
  const x = ORBIT.rx * Math.cos(a)
  const y = ORBIT.ry * Math.sin(a)
  return {
    x: round(C + x * Math.cos(th) - y * Math.sin(th)),
    y: round(C + x * Math.sin(th) + y * Math.cos(th)),
  }
}

/** Front half of the orbit, drawn over the sphere so the ring reads as passing in front */
export const orbitFrontPath = (() => {
  const steps = 60
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const p = orbitPoint((i / steps) * Math.PI)
    d += `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`
  }
  return d
})()

export const orbitNodes = Array.from({ length: 5 }, (_, k) => {
  const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5 + 0.3
  return { ...orbitPoint(a), front: Math.sin(a) > 0 }
})
