import {Link} from 'react-router-dom'
import {ArrowUpRight,BookOpen,Swords} from 'lucide-react'
import Hero from '../components/home/Hero'
import CodeQuest from '../components/home/CodeQuest'
import WorldMap from '../components/home/WorldMap'
import Faq from '../components/home/Faq'
import {patterns} from '../data/patterns'
import {interviewBank} from '../data/interviews'
export default function Home(){
 return <>
  <Hero/>
  <CodeQuest/>
  <WorldMap/>
  <section className="home-practice" id="practice">
   <div className="practice-heading"><h2>Learn the pattern.<br/>Then put it to work.</h2><p>Review the essentials or challenge yourself with real Python interview exercises.</p></div>
   <div className="practice-links">
    <Link to="/patterns" className="practice-tile practice-notes"><div className="practice-gem"><BookOpen size={30}/></div><div><h3>Pattern notebook</h3><p>{patterns.length} study cards with code examples, notes and common pitfalls.</p></div><ArrowUpRight size={22}/></Link>
    <Link to="/arena" className="practice-tile practice-arena"><div className="practice-gem"><Swords size={30}/></div><div><h3>Interview arena</h3><p>{interviewBank.length} practice questions, filter by topic, difficulty or company.</p></div><ArrowUpRight size={22}/></Link>
   </div>
  </section>
  <Faq/>
 </>
}
