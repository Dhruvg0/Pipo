import SceneFrame from './SceneFrame'
import WorldScene from './WorldScene'

export default function WorldCanvas(props) {
  return (
    <SceneFrame
      className="relative h-[460px] sm:h-[500px] lg:h-[560px]"
      camera={{ position: [0, 3.2, 13], fov: 40 }}
      label="Interactive 3D map of the six Python worlds. Use the world buttons below to choose one."
    >
      <WorldScene {...props} />
    </SceneFrame>
  )
}
