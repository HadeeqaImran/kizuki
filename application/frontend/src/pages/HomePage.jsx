import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, BookOpen, BriefcaseBusiness, Check, ChevronDown, CloudSun,
  Footprints, LogOut, PenLine, TrendingUp,
} from 'lucide-react'
import { Brand, Enso } from '../components/Brand.jsx'
import LanguageSwitch from '../components/LanguageSwitch.jsx'
import { navItems } from '../components/Sidebar.jsx'
import { goals, journalText, lessons, week } from '../data.js'
import './home.css'

function AccountMenu({ user, english, loggingOut, onLogout }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    if (!open) return
    const closeOutside = event => {
      if (!menu.current.contains(event.target)) setOpen(false)
    }
    const escape = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <div className="home-account" ref={menu}>
      <button ref={trigger} className="home-profile-toggle" aria-expanded={open}
        aria-label={english ? 'Account' : 'アカウント'} aria-controls="account-panel" onClick={() => setOpen(!open)}>
        <span>{[...user.name][0].toUpperCase()}</span>
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div id="account-panel" hidden={!open}>
        <strong>{user.name}</strong>
        <small>{user.email}</small>
        <button className="logout-button" onClick={onLogout} disabled={loggingOut}>
          <LogOut size={16} aria-hidden="true" />
          {english ? 'Log out' : 'ログアウト'}
        </button>
      </div>
    </div>
  )
}

function HomeHeader({ english, setEnglish, ...account }) {
  return (
    <header className="home-header home-width">
      <a className="brand-link" href="#/" aria-label={english ? 'About Kizuki' : '気づきについて'}><Brand compact /></a>
      <nav aria-label={english ? 'Main navigation' : 'メインナビゲーション'}>
        {navItems.map(({ id, jp, en, icon: Icon }) => (
          <a key={id} href={'#/' + id} aria-current={id === 'home' ? 'page' : undefined}
            onClick={id === 'home' ? () => window.scrollTo({ top: 0 }) : undefined}>
            <Icon size={21} aria-hidden="true" />
            {english ? en : jp}
          </a>
        ))}
      </nav>
      <div className="home-tools">
        <LanguageSwitch english={english} setEnglish={setEnglish} />
        <AccountMenu english={english} {...account} />
      </div>
    </header>
  )
}

function Greeting({ user, english }) {
  return (
    <div className="home-greeting home-width">
      <div className="home-date">
        {english ? 'Sunday, November 15' : '11月15日（日）'}
        <span>{english ? 'Early winter' : '立冬のころ'}</span>
      </div>
      <h1>
        {english ? 'Good evening, ' : 'こんばんは、'}<wbr />
        <span className="home-name">{user.name}{!english && 'さん'}<span>{english ? '.' : '。'}</span></span>
      </h1>
      <p>{english ? 'Take a moment to look back on your day.' : '今日も一日、おつかれさまでした。'}</p>
      <a className="home-write" href="#/write">
        <PenLine size={18} aria-hidden="true" />
        {english ? 'Open today’s journal' : '今日の日記を開く'}
        <ArrowRight size={18} aria-hidden="true" />
      </a>
    </div>
  )
}

const entryEn = 'I studied English for 15 minutes this morning. With no meetings today, I had two hours to finish the new tea page. I felt a little foggy in the afternoon, but my energy came back by evening. Meetings piled up on Tuesday and Thursday. Next week, I want to set aside time to focus before my calendar fills up.'

function Today({ english }) {
  const activities = english ? ['Business 2h', 'Meetings 0h', 'English 15m'] : ['事業 2.0時間', '会議 0時間', '英語 15分']
  const feelings = english ? ['Satisfied', 'A little tired'] : ['手応え', '少し疲れ']

  return (
    <article className="home-entry home-paper">
      <div className="entry-spine" aria-hidden="true">
        <span className="entry-seal" lang="ja">日</span>
        <span lang="ja">十一月十五日</span>
      </div>
      <div className="entry-page">
        <div className="home-row">
          <h2><a href="#/write">{english ? 'Today’s journal' : '今日の日記'}</a></h2>
          <div className="entry-status">
            <span><CloudSun size={16} aria-hidden="true" />{english ? 'Hazy' : '薄日'}</span>
            <span><Check size={15} aria-hidden="true" />{english ? 'Saved 21:42' : '21:42 保存済み'}</span>
          </div>
        </div>
        <p className="entry-text">{english ? entryEn : journalText}</p>
        <div className="entry-tags">
          <ul aria-label={english ? 'Activities' : '活動'}>
            {activities.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          <ul aria-label={english ? 'Feelings' : '気分'}>
            {feelings.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
      </div>
      <footer className="entry-week">
        <div className="entry-stamps" aria-hidden="true">
          {week.map(({ day, name }) => <span key={day}>{english ? name.slice(0, 1) : day}</span>)}
        </div>
        <div>
          <strong>{english ? 'You wrote all 7 days this week' : '今週は7日すべて書きました'}</strong>
          <small>{english ? '13 days in November · 71 in 12 weeks' : '11月は13日・12週で71日分'}</small>
        </div>
      </footer>
    </article>
  )
}

function WeeklyReview({ english }) {
  return (
    <article className="home-review home-paper">
      <div className="home-row">
        <h2>{english ? 'Week in review' : '今週のふりかえり'}</h2>
        <span>{english ? 'Nov 9 – 15' : '11月9日〜15日'}</span>
      </div>
      <div className="review-summary">
        <span>{english ? 'Time on your business' : '事業に使った時間'}</span>
        <div>
          <strong>{goals[0].value}</strong> {english ? 'hours' : '時間'}
          <span><TrendingUp size={16} aria-hidden="true" />{english ? '+2.5h this week' : '先週より +2.5時間'}</span>
        </div>
      </div>
      <figure className="review-chart" aria-label={english ? 'Business hours per day' : '1日ごとの事業時間'}>
        <figcaption>{english ? 'Goal 3h' : '目標 3h'}</figcaption>
        <dl>
          {week.map(({ day, name, focus }) => (
            <div key={day}>
              <dt>{english ? name : day}</dt>
              <dd className={focus >= 3 ? 'at-goal' : ''} style={{ '--hours': focus }}>
                <span>{focus.toFixed(1)}</span>
              </dd>
            </div>
          ))}
        </dl>
      </figure>
      <a href="#/weekly" className="home-link">{english ? 'Read weekly report' : '週次レポートを読む'}<ArrowRight /></a>
    </article>
  )
}

const goalDetails = [
  { icon: BriefcaseBusiness, title: '3 hours a day on my business', unit: '/ 21 hours', note: 'Up 2.5 hours. Your best week yet.' },
  { icon: BookOpen, title: '15 minutes of English each morning', unit: '/ 7 days', note: 'Two more mornings than last week.' },
  { icon: Footprints, title: 'Exercise three times a week', unit: '/ 3 sessions', note: 'Monday, Wednesday and Saturday.' },
]

function Goals({ english }) {
  return (
    <section className="home-goals">
      <div className="home-row">
        <h2>{english ? 'This week’s goals' : '今週の目標'}</h2>
        <a href="#/growth" className="home-link">{english ? 'View progress' : '歩みを見る'}<ArrowRight /></a>
      </div>
      <div className="goals-list">
        {goals.map((goal, i) => {
          const details = goalDetails[i]
          const Icon = details.icon
          const { title, unit, note } = english ? details : goal
          return (
            <article key={goal.title}>
              <h3><Icon size={18} aria-hidden="true" />{title}</h3>
              <div>
                <strong>{goal.value}</strong> {unit}
                <small>
                  {goal.progress === 100 ? <><Check size={15} />{english ? 'Done' : '達成'}</> : goal.progress + '%'}
                  {i === 0 && <span>{english ? '+12 pts' : '先週比 +12pt'}</span>}
                </small>
              </div>
              <progress max="100" value={goal.progress} aria-label={title} />
              <p>{note}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Reflections({ english }) {
  const lesson = lessons[0]
  return (
    <section className="home-reflections">
      <div className="home-width">
        <article>
          <h2>{english ? 'Coach’s note' : 'コーチの気づき'}</h2>
          <div>
            <Enso size={32} />
            <p>{english
              ? <>On days with three or more hours of meetings, you spent <mark>1.3 hours</mark> on your business. On other days, you averaged <mark>2.7 hours.</mark></>
              : <>会議が3時間以上の日は、事業に使えた時間が<mark>平均1.3時間</mark>でした。それ以外の日は<mark>2.7時間</mark>です。</>}
            </p>
            <div className="reflection-links">
              <a className="home-link" href="#/coach">{english ? 'Talk to your coach' : 'コーチと話す'}<ArrowRight /></a>
              <a href="#/weekly">{english ? 'View chart' : 'グラフで見る'}</a>
            </div>
          </div>
        </article>
        <article>
          <h2>{english ? 'Suggested reading' : '今日の学び'}</h2>
          <div>
            <div className="home-author">{lesson.name}<span>{english ? 'Y Combinator cofounder' : lesson.role}</span></div>
            <p>{english ? 'Maker’s Schedule, Manager’s Schedule' : lesson.title}</p>
            <small>{english ? 'You wrote that meetings took up your whole day. Graham explains how one meeting can split an afternoon in two.' : '「会議で一日が終わった」と書いたあなたへ。ひとつの会議で午後のまとまった時間が途切れる理由を考えます。'}</small>
            <a className="home-link" href="#/learn">{english ? 'Read the lesson' : '学びを読む'}<ArrowRight /></a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default function HomePage(props) {
  const { english, user } = props
  return (
    <div className="page--home">
      <div className="home-hero">
        <HomeHeader {...props} />
        <Greeting user={user} english={english} />
      </div>
      <main className="main-content--home">
        <div className="home-width">
          <div className="home-spread">
            <Today english={english} />
            <WeeklyReview english={english} />
          </div>
          <Goals english={english} />
        </div>
        <Reflections english={english} />
      </main>
    </div>
  )
}
