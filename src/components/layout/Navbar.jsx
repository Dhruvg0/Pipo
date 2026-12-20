import {useState} from 'react'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import {ArrowUpRight,Menu,X,LayoutGrid,Map,Gamepad2,Swords,Trophy,LogOut,Zap,Flame,BookOpen,ChevronRight} from 'lucide-react'
import Logo from '../ui/Logo'
import SoundToggle from '../ui/SoundToggle'
import {useAuth} from '../../context/useAuth'
import {useProgress} from '../../context/useProgress'
import {rankFor} from '../../lib/ranks'

const playerLinks=[
 {label:'HQ',title:'Mission control',to:'/dashboard',icon:LayoutGrid},
 {label:'Worlds',title:'World atlas',to:'/worlds',icon:Map},
 {label:'Trail',title:'Jelly Trail',to:'/play',icon:Gamepad2},
 {label:'Arena',title:'Battle Arena',to:'/arena',icon:Swords},
 {label:'Notes',title:'Pattern notebook',to:'/patterns',icon:BookOpen},
 {label:'Trophies',title:'Trophy shelf',to:'/trophies',icon:Trophy},
]
const guestLinks=[{label:'Play',to:'/#play'},{label:'Worlds',to:'/#worlds'},{label:'Arena',to:'/arena'},{label:'Notes',to:'/patterns'}]
function current(path,to){return path===to||(to==='/worlds'&&path.startsWith('/learn/'))}
export function PlayerNav(){
 const {user,logout}=useAuth(),p=useProgress(),loc=useLocation(),navigate=useNavigate()
 const [busy,setBusy]=useState(false),[error,setError]=useState('')
 const {rank,next,progress}=rankFor(p.xp)
 const active=loc.pathname==='/profile'?{title:'Your profile'}:playerLinks.find(l=>current(loc.pathname,l.to))
 async function signOut(){setBusy(true);setError('');try{await logout();navigate('/',{replace:true})}catch{setError('Could not log out. Retry.')}finally{setBusy(false)}}
 return <>
  <aside className="player-rail">
   <Logo to="/dashboard" className="rail-logo"/>
   <nav aria-label="Player navigation" className="rail-links">
     {playerLinks.map(({title,to,icon:Icon})=><Link key={to} to={to} aria-current={current(loc.pathname,to)?'page':undefined} className={current(loc.pathname,to)?'rail-active':''}><Icon size={21}/><span>{title}</span></Link>)}
   </nav>
   <div className="rail-bottom">
    <div className="rail-rank"><span className="rail-rank-dot" style={{background:rank.color}}/><strong>{rank.name}</strong><div className="rail-xp-track"><span style={{width:progress*100+'%'}}/></div><small>{next?next.xp-p.xp+' XP to '+next.name:'Max rank'}</small></div>
    <Link to="/profile" aria-label="Open profile" aria-current={loc.pathname==='/profile'?'page':undefined} className="rail-profile"><span className="player-avatar">{user.username?.slice(0,2).toUpperCase()||'P'}</span><span className="rail-username">{user.username}</span><ChevronRight className="rail-profile-arrow" size={17}/></Link>
    <button type="button" onClick={signOut} disabled={busy} className="rail-logout"><LogOut size={19}/>{busy?'Logging out…':'Log out'}</button>
    {error&&<p role="alert" className="rail-error">{error}</p>}
   </div>
  </aside>
  <header className="player-topbar">
    <Logo to="/dashboard" className="player-mobile-logo"/>
    <span className="player-top-title">{active?.title||'Adventure'}</span>
    <div className="player-top-actions">
      <span className="hud-stat"><Zap size={17} fill="currentColor"/>{p.xp} XP</span>
      <span className="hud-stat streak-stat"><Flame size={17}/>{p.streak}</span>
      <SoundToggle className="player-sound"/>
      <Link to="/profile" aria-label="Open profile" aria-current={loc.pathname==='/profile'?'page':undefined} className="top-profile"><span className="player-avatar">{user.username?.slice(0,2).toUpperCase()||'P'}</span></Link>
      <button onClick={signOut} disabled={busy} className="player-mobile-logout" aria-label="Log out"><LogOut size={20}/></button>
    </div>
    {error&&<p role="alert" className="mobile-logout-error">{error}</p>}
  </header>
  <nav aria-label="Mobile player navigation" className="player-dock">
    {playerLinks.map(({label,to,icon:Icon})=><Link key={to} to={to} aria-current={current(loc.pathname,to)?'page':undefined} className={current(loc.pathname,to)?'dock-active':''}><Icon size={22}/><span>{label}</span></Link>)}
  </nav>
 </>
}
export default function Navbar(){
 const {loading}=useAuth(),location=useLocation()
 const [openKey,setOpenKey]=useState(null)
 const open=openKey===location.key
 const authPage=['/login','/signup','/forgot-password','/reset-password'].includes(location.pathname)
 if(authPage)return <header className="guest-header compact-auth-header"><nav className="guest-nav" aria-label="Account navigation"><Logo/><Link to="/" className="guest-login">Back to home</Link></nav></header>
 return <header className="guest-header">
  <nav aria-label="Main" className="guest-nav">
    <Logo/>
    <div className="guest-links">{guestLinks.map(l=><Link key={l.to} to={l.to}>{l.label}</Link>)}</div>
    <div className="guest-actions"><SoundToggle/>{!loading&&<><Link className="guest-login" to="/login">Log in</Link><Link className="guest-start" to="/signup">Get started <ArrowUpRight size={18}/></Link></>}</div>
    <button type="button" className="guest-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpenKey(open?null:location.key)}>{open?<X/>:<Menu/>}</button>
  </nav>
  {open&&<div className="guest-mobile-menu">{guestLinks.map(l=><Link key={l.to} to={l.to}>{l.label}</Link>)}<Link to="/login">Log in</Link><Link to="/signup" className="guest-start">Get started <ArrowUpRight size={18}/></Link></div>}
 </header>
}
