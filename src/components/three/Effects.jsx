import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'

// Cinematic finish: glow on emissive parts, gentle vignette, filmic tone mapping.
// Skipped on low-quality devices, which use the renderer's built-in tone mapping instead.
export default function Effects({ quality }) {
  if (quality === 'low') return null
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.9} luminanceThreshold={1.0} luminanceSmoothing={0.25} mipmapBlur radius={0.75} />
      <Vignette eskil={false} offset={0.25} darkness={0.65} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  )
}
