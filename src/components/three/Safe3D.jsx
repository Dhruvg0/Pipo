import { Component, Suspense, useState } from 'react'
import { supportsWebGL } from './webgl'

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

// Renders lazy 3D content with graceful fallbacks (no WebGL, load error, still loading).
export default function Safe3D({ children, fallback, loading }) {
  const [webgl] = useState(supportsWebGL)
  if (!webgl) return fallback
  return (
    <Boundary fallback={fallback}>
      <Suspense fallback={loading ?? fallback}>{children}</Suspense>
    </Boundary>
  )
}
