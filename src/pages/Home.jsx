import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import CodeQuest from '../components/home/CodeQuest'
import WorldMap from '../components/home/WorldMap'
import HowItWorks from '../components/home/HowItWorks'
import Features from '../components/home/Features'
import Faq from '../components/home/Faq'
import CallToAction from '../components/home/CallToAction'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <CodeQuest />
      <WorldMap />
      <HowItWorks />
      <Features />
      <Faq />
      <CallToAction />
    </>
  )
}
