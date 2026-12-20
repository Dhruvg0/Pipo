import { Color, LatheGeometry, MathUtils, SplineCurve, Vector2 } from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { makeNoise } from './noise'

// Procedural floating island: a mossy top, a worn rim and a craggy, layered underside.
// Colours are baked into vertex colours, so the whole island is a single mesh.
export function buildIsland({ radius: R = 1.6, seed = 1, grass = '#3f9d6b' }) {
  const D = R * 1.5
  const profile = [
    [0, 0.34], [0.5, 0.36], [0.82, 0.32], [0.97, 0.22], [1, 0.08], [0.96, -0.1], [0.86, -0.35],
    [0.72, -0.75], [0.55, -1.25], [0.38, -1.8], [0.2, -2.3], [0.08, -2.7], [0, -3],
  ].map(([r, y]) => new Vector2(r * R, y < 0 ? y * (D / 3) : y * R * 0.5))
  const points = new SplineCurve(profile).getPoints(44).reverse() // bottom tip → centre: faces point outwards

  let geo = new LatheGeometry(points, 72)
  geo.deleteAttribute('uv')
  geo.deleteAttribute('normal')
  geo = mergeVertices(geo, 1e-3)

  const pos = geo.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const { fbm, noise } = makeNoise(seed)
  const top = new Color(grass)
  const moss = new Color(grass).multiplyScalar(0.72)
  const rim = new Color('#6a5b4e')
  const rockDark = new Color('#262c44')
  const rockWarm = new Color('#5c4a42')
  const c = new Color()

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    const r0 = Math.hypot(x, z) / R
    const y0 = y
    const low = MathUtils.smoothstep(-y0, 0.05 * R, D * 0.85)
    const n = fbm(x * 0.8 + seed, y0 * 0.8, z * 0.8 + seed, 4)
    const push = n * (0.05 * R + 0.38 * R * low)
    const ang = Math.atan2(z, x)
    x += Math.cos(ang) * push
    z += Math.sin(ang) * push
    y += n * 0.1 * R * low
    if (y0 > 0.05 * R) y += noise(x * 2.2, 0.5, z * 2.2) * 0.045 * R
    pos.setXYZ(i, x, y, z)

    const topW = MathUtils.smoothstep(y0, 0.02 * R, 0.09 * R)
    const mossy = moss.clone().lerp(top, MathUtils.smoothstep(1 - r0, 0, 0.7))
    mossy.offsetHSL(noise(x * 3, 1.5, z * 3) * 0.02, 0, noise(x * 4, 3, z * 4) * 0.05)
    const depth = MathUtils.clamp(-y0 / D, 0, 1)
    const band = 0.5 + 0.5 * Math.sin(y0 * 9 + n * 3)
    const rock = rockDark.clone().lerp(rockWarm, band * 0.65).multiplyScalar(1 - 0.35 * depth)
    c.copy(rock).lerp(rim, MathUtils.smoothstep(y0, -0.12 * R, 0.0) * (1 - topW) * 0.9).lerp(mossy, topW)
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }
  geo.setAttribute('color', new pos.constructor(colors, 3))
  geo.computeVertexNormals()
  return geo
}

// Positions of grass tufts and glowing crystal veins for an island
export function scatter({ radius: R, seed, tufts = 46, veins = 5 }) {
  const { rnd } = makeNoise(seed + 99)
  const tuftList = []
  for (let i = 0; i < tufts; i++) {
    const a = rnd() * Math.PI * 2
    const r = Math.sqrt(rnd()) * 0.86 * R
    tuftList.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y: 0.17 * R - 0.15 * R * (r / R) ** 2, s: 0.7 + rnd() * 0.8, ry: rnd() * 6 })
  }
  const veinList = []
  for (let k = 0; k < veins; k++) {
    const a = seed + k * 1.27
    const t = 0.25 + k * 0.14
    veinList.push({ x: Math.cos(a) * R * (0.9 - k * 0.12), z: Math.sin(a) * R * (0.9 - k * 0.12), y: -t * R, s: 0.1 + rnd() * 0.07 })
  }
  return { tuftList, veinList }
}
