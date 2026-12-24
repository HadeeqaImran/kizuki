import { BarChart3, BookOpen, Home, PenLine, LogOut, Sparkle, TrendingUp } from 'lucide-react'
import { Brand } from './Brand.jsx'

export const navItems = [
  { id: 'home', jp: 'ホーム', en: 'Home', icon: Home },
  { id: 'write', jp: '書く', en: 'Write', icon: PenLine },
  { id: 'weekly', jp: '週次レポート', en: 'Weekly', icon: BarChart3 },
  { id: 'coach', jp: 'コーチ', en: 'Coach', icon: Sparkle },
  { id: 'learn', jp: '学び', en: 'Learn', icon: BookOpen },
  { id: 'growth', jp: '歩み', en: 'Growth', icon: TrendingUp },
]

export default function Sidebar({ page, onNavigate, user, onLogout, loggingOut }) {
  const logoutButton = (
    <button className="logout-button" onClick={onLogout} disabled={loggingOut}>
      <LogOut aria-hidden="true" size={17} />
      {loggingOut ? 'ログアウト中…' : 'ログアウト'}
    </button>
  )

  return (
    <>
      <aside className="sidebar">
        <a className="brand-link" href="#/" aria-label="気づき トップへ"><Brand /></a>
        <nav className="sidebar__nav" aria-label="メインナビゲーション">
          {navItems.map(({ id, jp, en, icon: Icon }) => (
            <button key={id} className={page === id ? 'active' : ''} onClick={() => onNavigate(id)}>
              <Icon size={21} strokeWidth={1.8} />
              <span>{jp}</span>
              <small>{en}</small>
            </button>
          ))}
        </nav>
        <div className="sidebar__profile">
          <span className="profile-seal" aria-hidden="true">{[...user.name][0]}</span>
          <div><strong>{user.name}さん</strong><small title={user.email}>{user.email}</small></div>
        </div>
        {logoutButton}
      </aside>

      <header className="mobile-header">
        <a className="brand-link" href="#/" aria-label="気づき トップへ"><Brand compact /></a>
        {logoutButton}
      </header>
      <nav className="mobile-nav" aria-label="モバイルナビゲーション">
        {navItems.map(({ id, jp, icon: Icon }) => (
          <button key={id} className={page === id ? 'active' : ''} onClick={() => onNavigate(id)}>
            <Icon size={21} />
            <span>{jp}</span>
          </button>
        ))}
      </nav>
    </>
  )
}
