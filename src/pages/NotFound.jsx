import Button from '../components/ui/Button'
import Mascot from '../components/ui/Mascot'
import Sky from '../components/ui/Sky'

export default function NotFound() {
  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
      <Sky />
      <Mascot mood="oops" className="w-36" />
      <p className="mt-6 font-mono text-sm font-bold text-sun">Error 404</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Pipo got lost</h1>
      <p className="mt-4 max-w-md text-slate-200">This island doesn&rsquo;t exist. Let&rsquo;s head back to the map.</p>
      <Button to="/" variant="sun" size="lg" className="mt-8">
        Back to home
      </Button>
    </div>
  )
}
