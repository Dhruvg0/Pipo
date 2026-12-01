import SceneFrame from './SceneFrame'
import HeroScene from './HeroScene'

export default function HeroCanvas({ eventSource }) {
  return (
    <SceneFrame
      className="relative -mx-6 h-[380px] sm:h-[480px] lg:mx-0 lg:h-[640px] [mask-image:radial-gradient(ellipse_closest-side,#000_78%,transparent)]"
      camera={{ position: [0, 2.2, 12], fov: 40 }}
      eventSource={eventSource}
      label="A 3D floating island where Pipo, the mascot, waves hello"
    >
      <HeroScene />
    </SceneFrame>
  )
}
