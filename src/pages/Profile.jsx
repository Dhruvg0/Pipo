import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, BookOpen, Check, Flame, KeyRound, LogOut, Map, Trophy, User, Zap } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { useProgress } from '../context/useProgress'
import { totals } from '../data/curriculum'
import { rankFor } from '../lib/ranks'
import { ACHIEVEMENTS } from '../lib/achievements'
import { validateUsername } from '../lib/validation'
import TextField from '../components/auth/TextField'
import Button from '../components/ui/Button'

function AccountSettings({ user }) {
  const { mode, updateUsername, sendAccountReset, logout } = useAuth()
  const navigate = useNavigate()
  const [draft, setDraft] = useState(null)
  const [nameError, setNameError] = useState('')
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const [reset, setReset] = useState({ busy: false, message: '', error: false })
  const [signout, setSignout] = useState({ busy: false, error: '' })
  const username = draft ?? user.username ?? ''

  async function save(e) {
    e.preventDefault()
    setSaved(false)
    const problem = validateUsername(username)
    setNameError(problem)
    if (problem || busy) return
    setBusy(true)
    try { await updateUsername(username); setDraft(null); setSaved(true) }
    catch (error) { setNameError(error.message) }
    finally { setBusy(false) }
  }
  async function sendReset() {
    setReset({ busy: true, message: '', error: false })
    try { await sendAccountReset(); setReset({ busy: false, message: 'Reset link sent. Open your email to choose a new password.', error: false }) }
    catch (error) { setReset({ busy: false, message: error.message, error: true }) }
  }
  async function signOut() {
    setSignout({ busy: true, error: '' })
    try { await logout(); navigate('/', {replace: true}) }
    catch { setSignout({ busy: false, error: 'Could not log out. Please try again.' }) }
  }

  return <section className="profile-settings panel" id="account-settings" aria-labelledby="settings-heading">
    <h2 id="settings-heading">Account settings</h2>
    <form onSubmit={save} noValidate className="profile-edit-form">
      <TextField id="profile-username" label="Username" icon={User} autoComplete="username" value={username} disabled={busy}
        onChange={e => {setDraft(e.target.value); setNameError(''); setSaved(false)}} error={nameError}
        hint="3–20 letters, numbers or underscores." />
      <div className="profile-email"><span>Email address</span><strong>{user.email}</strong><small>{mode === 'supabase' ? 'Your account email' : 'Local demo account'}</small></div>
      <div className="profile-save-row"><Button type="submit" size="sm" disabled={busy || username.trim() === user.username}>{busy ? 'Saving…' : 'Save changes'}</Button>
        {saved && <span className="profile-success" role="status"><Check size={17}/> Username saved</span>}</div>
    </form>
    <div className="profile-setting-row"><div><h3><KeyRound size={18}/> Password</h3><p>{mode === 'demo' ? 'Demo accounts have no stored password.' : 'Send a secure password reset link to your account email.'}</p></div>
      {mode === 'supabase' && <Button type="button" size="sm" variant="cream" disabled={reset.busy} onClick={sendReset}>{reset.busy ? 'Sending…' : 'Send reset link'}</Button>}
    </div>
    {reset.message && <p className={reset.error?'profile-error':'profile-success'} role={reset.error?'alert':'status'}>{reset.message}</p>}
    <div className="profile-setting-row"><div><h3><LogOut size={18}/> Session</h3><p>Sign out of Pipo on this device.</p></div><Button type="button" size="sm" variant="cream" disabled={signout.busy} onClick={signOut}>{signout.busy ? 'Signing out…' : 'Log out'}</Button></div>
    {signout.error && <p role="alert" className="profile-error">{signout.error}</p>}
  </section>
}

export default function Profile() {
  const {user,mode}=useAuth(), p=useProgress()
  const {rank,next,progress}=rankFor(p.xp)
  const snapshot={xp:p.xp,exercises:p.exercisesDone,lessonsDone:p.lessonsDone,bestStreak:p.bestStreak,worldsDone:p.worldsDone}
  const trophyCount=ACHIEVEMENTS.filter(a=>a.test(snapshot)).length
  const worldCount=Object.values(p.worldsDone).filter(Boolean).length
  const stats=[{label:'Total XP',value:p.xp,icon:Zap},{label:'Day streak',value:p.streak,icon:Flame},{label:'Lessons',value:`${p.lessonsDone}/${totals.lessons}`,icon:BookOpen},{label:'Worlds cleared',value:`${worldCount}/${totals.modules}`,icon:Map}]
  return <div className="profile-page">
    <Link className="profile-back" to="/dashboard"><ArrowLeft size={18}/> Mission control</Link>
    <h1>Your profile</h1>
    <div className="profile-grid">
      <div className="profile-overview">
        <section className="profile-hero">
          <div className="profile-identity"><span className="profile-avatar" aria-hidden="true">{user.username?.slice(0,2).toUpperCase()||'P'}</span>
            <div><h2>{user.username || 'Learner'}</h2><p>{mode === 'demo' ? 'Demo learner' : 'Pipo learner'}</p></div></div>
          {p.loading ? <p role="status">Loading progress…</p> : <><div className="profile-rank-line"><Trophy size={21}/><strong>{rank.name}</strong><span>{p.xp} XP</span></div>
          <div className="profile-level-track" role="progressbar" aria-label="Progress toward next rank" aria-valuenow={Math.round(progress*100)}><span style={{width:progress*100+'%'}}/></div>
          <p className="profile-rank-caption">{next ? `${next.xp-p.xp} XP until ${next.name}` : 'Highest rank reached'}</p></>}
        </section>
        {p.syncError ? <p role="alert" className="profile-error">Progress could not be synchronized. Refresh to try again.</p> : !p.loading && <section className="profile-learning panel" aria-labelledby="profile-stats-heading"><h2 id="profile-stats-heading">Learning stats</h2>
          <div className="profile-stats-grid">{stats.map(({label,value,icon:Icon})=><div key={label}><Icon size={20}/><strong>{value}</strong><span>{label}</span></div>)}</div>
          <Link to="/trophies" className="profile-trophies"><Trophy size={22}/><span><strong>Achievements</strong><small>{trophyCount} of {ACHIEVEMENTS.length} unlocked</small></span><ArrowUpRight size={20}/></Link>
        </section>}
      </div>
      <AccountSettings key={user.id} user={user}/>
    </div>
  </div>
}
