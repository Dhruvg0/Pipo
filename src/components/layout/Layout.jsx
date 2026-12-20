import {useRef} from 'react'
import {Outlet,useLocation} from 'react-router-dom'
import Navbar,{PlayerNav} from './Navbar'
import Footer from './Footer'
import {useAuth} from '../../context/useAuth'
export default function Layout(){
 const mainRef=useRef(null)
 const {pathname}=useLocation()
 const {user,recovery}=useAuth()
 const authPage=['/login','/signup','/forgot-password','/reset-password'].includes(pathname)
 const home=pathname==='/'
 const player=!!user&&!recovery&&!['/login','/signup','/forgot-password','/reset-password'].includes(pathname)
 return <div className={`jelly-shell ${pathname==='/'?'jelly-home':'jelly-app'} ${player?'player-shell':'guest-shell'} ${home?'compact-landing':''} ${authPage?'compact-auth':''}`}>
  <a href="#main" onClick={e=>{e.preventDefault();mainRef.current?.focus();mainRef.current?.scrollIntoView()}} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-pipo-teal focus:px-4 focus:py-2">Skip to content</a>
  {player?<PlayerNav/>:<Navbar/>}
  <main id="main" ref={mainRef} tabIndex={-1} className={player?'player-main outline-none':'guest-main outline-none'}><Outlet/></main>
  {!player&&!authPage&&<Footer/>}
 </div>
}
