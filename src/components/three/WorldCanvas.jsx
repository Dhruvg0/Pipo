import { useState } from 'react'
import SceneFrame from './SceneFrame'
import WorldScene from './WorldScene'
import { detectQuality } from './quality'

export default function WorldCanvas(props) {
  const [quality] = useState(detectQuality)
  return (
    <SceneFrame
      className="atlas-canvas"
      camera={{ position: [0, 3.2, 13], fov: 40 }}
      quality={quality}
      label="Interactive 3D map of the Pipo campaign worlds. Use the world buttons below to choose one."
    >
      <WorldScene {...props} quality={quality} />
    </SceneFrame>
  )
}
