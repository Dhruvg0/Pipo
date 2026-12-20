import {useProgress} from '../context/useProgress'
import TrophyShelf from '../components/home/TrophyShelf'
export default function Trophies(){
 const p=useProgress()
 if(p.loading)return <div role="status" className="player-loading">Loading trophies…</div>
 return <div className="atlas-page"><div className="atlas-page-head"><div><h1>Your collection</h1><p>Achievements earned by completing real coding challenges.</p></div></div><TrophyShelf snapshot={{xp:p.xp,exercises:p.exercisesDone,lessonsDone:p.lessonsDone,bestStreak:p.bestStreak,worldsDone:p.worldsDone}}/></div>
}
