import { useState } from 'react'
import SceneFrame from './SceneFrame'
import HeroScene from './HeroScene'
import { detectQuality } from './quality'

export default function HeroCanvas({ eventSource, diving, onPortalClick }) {
  const [quality] = useState(detectQuality)
  return (
    <SceneFrame
      className="absolute inset-0"
      camera={{ position: [0, 4.2, 13], fov: 38 }}
      eventSource={eventSource}
      quality={quality}
      label="A 3D floating island with a glowing portal where Pipo, the mascot, hovers"
    >
      <HeroScene quality={quality} diving={diving} onPortalClick={onPortalClick} />
    </SceneFrame>
  )
}
