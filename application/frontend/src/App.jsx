import { useEffect, useState } from 'react'
import { requestAuth, useSession } from './auth.js'
import Sidebar from './components/Sidebar.jsx'
import LandingPage from './pages/LandingPage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import HomePage from './pages/HomePage.jsx'
import WritePage from './pages/WritePage.jsx'
import WeeklyPage from './pages/WeeklyPage.jsx'
import CoachPage from './pages/CoachPage.jsx'
import LearnPage from './pages/LearnPage.jsx'
import GrowthPage from './pages/GrowthPage.jsx'

const pages = {
  home: HomePage,
  write: WritePage,
  weekly: WeeklyPage,
  coach: CoachPage,
  learn: LearnPage,
  growth: GrowthPage,
}

function readRoute() {
  const [path, query] = window.location.hash.split('?')
  const route = path.startsWith('#/') ? path.slice(2) : ''
  const next = new URLSearchParams(query).get('next')
  return {
    page: Object.hasOwn(pages, route) || ['login', 'signup'].includes(route) ? route : 'landing',
    next: Object.hasOwn(pages, next) ? next : 'home',
  }
}

export default function App() {
  const [{ page, next }, setRoute] = useState(readRoute)
  const [toast, setToast] = useState('')
  const [english, setEnglish] = useState(() => {
    try { return localStorage.getItem('kizuki-language') === 'en' }
    catch { return false }
  })
  const [loggingOut, setLoggingOut] = useState(false)
  const { user, setSession } = useSession()
  const CurrentPage = pages[page]
  const home = page === 'home'
  const authPage = page === 'login' || page === 'signup'
  const language = { english, setEnglish }

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    try { localStorage.setItem('kizuki-language', english ? 'en' : 'ja') }
    catch { /* The language switch also works with browser storage disabled. */ }
  }, [english])

  useEffect(() => {
    document.documentElement.lang = (!CurrentPage || home) && english ? 'en' : 'ja'
    const title = {
      login: english ? 'Log in' : 'ログイン',
      signup: english ? 'Sign up' : '新規登録',
      home: english ? 'Home' : 'ホーム',
    }[page]
    document.title = title ? title + ' · KIZUKI' : '気づき — KIZUKI'
  }, [CurrentPage, page, english, home])

  useEffect(() => {
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.content = CurrentPage && !home ? '#f6f2e9' : '#1b1a17'
    // Section anchors on the landing page share the URL with the app's #/ routes.
    const section = page === 'landing' && document.getElementById(window.location.hash.slice(1))
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page, CurrentPage, home])

  useEffect(() => {
    if (authPage && user) window.location.replace('#/' + next)
    if (CurrentPage && user === null) {
      window.location.replace('#/login?next=' + page)
    }
  }, [authPage, CurrentPage, user, page, next])

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const navigate = (nextPage) => {
    if (Object.hasOwn(pages, nextPage)) window.location.hash = '/' + nextPage
  }

  const logout = async () => {
    setLoggingOut(true)
    try {
      await requestAuth('logout', {})
      window.location.replace('#/')
      setRoute(readRoute())
      setToast('')
      setSession(null)
    } catch {
      setToast(home && english
        ? 'Couldn’t log out. Check your connection and try again.'
        : 'ログアウトできませんでした。通信環境を確認して、もう一度お試しください。')
    } finally {
      setLoggingOut(false)
    }
  }

  if (page === 'landing') return <LandingPage {...language} user={user} />

  if (authPage && user === null) {
    return <AuthPage key={page} {...language} mode={page} next={next} onSuccess={setSession} />
  }

  if (!CurrentPage || !user) {
    return <main className="session-check" role="status">{english ? 'One moment…' : '読み込み中…'}</main>
  }

  return (
    <div key={user.id} className={`app-shell app-shell--${page}`}>
      {home ? (
        <HomePage user={user} {...language} onLogout={logout} loggingOut={loggingOut} />
      ) : (
        <>
          <Sidebar page={page} onNavigate={navigate} user={user} onLogout={logout} loggingOut={loggingOut} />
          <main className={`main-content main-content--${page}`}>
            <CurrentPage onNavigate={navigate} notify={setToast} user={user} />
          </main>
        </>
      )}
      <div className={`toast ${toast ? 'toast--visible' : ''}`} role="status">{toast}</div>
    </div>
  )
}
