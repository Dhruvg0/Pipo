// CSS portrait matches the original V5 jelly creature. WebGL-free and lightweight.
export default function Mascot({className='',mood='happy',float=true}){
 return <div role="img" aria-label={`Pipo, ${mood==='cheer'?'celebrating':mood}`} className={`jelly-mascot pipo-v5 jelly-${mood} ${float?'jelly-float':''} ${className}`}>
  <div className="jelly-shadow"/>
  <div className="jelly-body">
    <span className="pipo-ear pipo-ear-left"/><span className="pipo-ear pipo-ear-right"/>
    <span className="pipo-arm pipo-arm-left"/><span className="pipo-arm pipo-arm-right"/>
    <span className="pipo-foot pipo-foot-left"/><span className="pipo-foot pipo-foot-right"/>
    <span className="jelly-eye jelly-eye-left"><i/></span><span className="jelly-eye jelly-eye-right"><i/></span>
    <span className="jelly-cheek jelly-cheek-left"/><span className="jelly-cheek jelly-cheek-right"/><span className="jelly-mouth"/>
  </div>
 </div>
}
