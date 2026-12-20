import {useProgress} from '../context/useProgress'
import {modules} from '../data/curriculum'
import WorldMap from '../components/home/WorldMap'
export default function Atlas(){
 const progress=useProgress()
 if(progress.loading)return <div role="status" className="player-loading">Loading world atlas…</div>
 let unlocked=1
 while(unlocked<modules.length&&progress.isWorldUnlocked(unlocked+1))unlocked++
 return <div className="atlas-page"><div className="atlas-page-head"><div><h1>World atlas</h1><p>Explore the learning circuit and unlock the next station.</p></div><span>{Object.values(progress.worldsDone).filter(Boolean).length} / {modules.length} completed</span></div><WorldMap unlockedCount={unlocked} showHeading={false}/></div>
}
