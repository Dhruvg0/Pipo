import {motion,useReducedMotion} from 'framer-motion'
import {Link,useLocation} from 'react-router-dom'
import {ArrowUpRight,BookOpen,Map,ShieldCheck} from 'lucide-react'
import Companion from '../ui/Companion'
export default function AuthCard({title,subtitle,children,footer}){
 const reduced=useReducedMotion(),location=useLocation()
 const switchable=(location.pathname==='/login'&&title==='Welcome back')||(location.pathname==='/signup'&&title==='Create your account')
 return <div className="auth-v8">
  <motion.div className="auth-v8-shell" initial={reduced?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.35}}>
   <aside className="auth-v8-art">
    <div className="auth-v8-art-top"><span className="auth-v8-brand"><img src="/pipo-favicon.svg" width="30" height="30" alt=""/> Pipo</span></div>
    <div className="auth-v8-orbit" aria-hidden="true"><i/><i/><i/></div>
    <div className="auth-v8-companion"><Companion interactive={false}/></div>
    <div className="auth-v8-art-bottom"><h2>Make progress.<br/>Keep it yours.</h2><ul><li><Map size={17}/> Unlock new worlds</li><li><BookOpen size={17}/> Track your learning</li><li><ShieldCheck size={17}/> Personal account</li></ul></div>
   </aside>
   <div className="auth-v8-content account-content">
    {switchable&&<nav className="auth-switch" aria-label="Account action"><Link to="/login" state={location.state} aria-current={location.pathname==='/login'?'page':undefined}>Sign in</Link><Link to="/signup" state={location.state} aria-current={location.pathname==='/signup'?'page':undefined}>Create account</Link></nav>}
    <h1>{title}</h1><p className="account-subtitle">{subtitle}</p>
    {children}
    {switchable?<Link to="/demo" className="auth-guest-link">Try the demo instead <ArrowUpRight size={15}/></Link>:footer&&<p className="account-footer">{footer}</p>}
   </div>
  </motion.div>
 </div>
}
