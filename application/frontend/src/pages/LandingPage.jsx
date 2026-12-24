import { BookOpen, Calendar, Mic, Pencil, Sun } from 'lucide-react'
import { Brand, Enso } from '../components/Brand.jsx'
import { lessons } from '../data.js'
import LanguageSwitch from '../components/LanguageSwitch.jsx'
import LandingReport from '../components/LandingReport.jsx'
import '../fonts/fonts.css'
import './landing.css'

const chapters = [
  {
    id: 'write', label: '一・書く', name: 'Write',
    title: 'ひとこと、書く。', titleEn: 'Write a few words.',
    body: '最初に決めるのは、目標をひとつだけ。たとえば「事業に、毎日3時間」。あとは一日の終わりに、思ったことを自由に書くか、声で話すだけです。形式も、文字数もありません。',
    bodyEn: 'Pick one goal, like spending three hours a day on your business. At the end of the day, write down what’s on your mind or say it out loud. There’s no format or word limit.',
    caption: '日記の例', captionEn: 'A sample entry', Sample: Entry,
  },
  {
    id: 'notice', label: '二・気づく', name: 'Notice',
    title: 'そっと、気づく。', titleEn: 'Notice a pattern.',
    body: '書いたものをAIが読み、時間の使い方や気分の流れ、くり返しているパターンを、そっと返します。点数をつけたり、責めたりはしません。',
    bodyEn: 'AI reads your entries and points out patterns in how you spend your time and how you feel. It does this gently, without scoring or judging you.',
    caption: 'AIが返す気づきの例', captionEn: 'A sample insight', Sample: Insight,
  },
  {
    id: 'learn', label: '三・学ぶ', name: 'Learn',
    title: '先人に、学ぶ。', titleEn: 'Learn from others.',
    body: '気づきに合わせて、起業家やリーダーたちが実際に使ってきた考え方を、短い要約と出典つきでお届けします。引用ではなく、あなたの状況に引き寄せた要約です。',
    bodyEn: 'Explore ideas that founders and leaders have used in situations like yours. Each short summary includes its source and explains how the idea relates to your journal.',
    caption: '学びの例', captionEn: 'A sample lesson', Sample: Lesson,
  },
  {
    id: 'try', label: '四・試す', name: 'Try',
    title: 'ひとつ、試す。', titleEn: 'Try one change.',
    body: '学んだことから、来週ためすのはひとつだけ。翌週のレポートが、うまくいったかどうかを、いっしょに振り返ります。うまくいかなければ、また別のやり方を。',
    bodyEn: 'Choose one idea to try next week. Your next weekly report will help you see how it went. If it didn’t work, you can try another approach.',
    caption: '週のレポートの例', captionEn: 'A sample weekly report', Sample: LandingReport,
  },
]

function WriteLink({ user }) {
  return (
    <a className="lp-write" href={user ? '#/write' : '#/signup?next=write'}>
      <span lang="ja">書く</span>
      <small lang="en">Start writing</small>
    </a>
  )
}

function Hero({ english, setEnglish, user }) {
  return (
    <section className="lp-hero" id="top" data-enter>
      <a className="lp-skip" href="#write">{english ? 'How it works' : '使い方へスキップ'}</a>
      <header className="lp-header">
        <Brand compact />
        <LanguageSwitch english={english} setEnglish={setEnglish} />
        {user ? (
          <a className="lp-login" href="#/home">{english ? 'Dashboard' : 'ホーム'}</a>
        ) : (
          <>
            <a className="lp-login" href="#/login">{english ? 'Log in' : 'ログイン'}</a>
            <a className="lp-login lp-signup" href="#/signup">{english ? 'Sign up' : '新規登録'}</a>
          </>
        )}
      </header>
      {english ? (
        <h1 className="lp-headline-en">What you notice<br />each day helps<br />you grow.</h1>
      ) : (
        <h1 className="lp-headline">
          <span>日々の<em>気づき</em>が、</span><span>あなたを育てる。</span>
        </h1>
      )}
      <WriteLink user={user} />
      <div className="lp-hero-base">
        <i lang="en">Daily noticing grows you.</i>
        <a href="#write" aria-label={english ? 'How it works' : '使い方を見る'} />
        <span>{english ? 'A journal with AI.' : 'AIと書く、成長日記。'}</span>
      </div>
    </section>
  )
}

function Entry({ english }) {
  return (
    <div className="lp-sample lp-entry">
      <div className="lp-entry-date">
        <span className="lp-day">{english ? 'S' : '日'}</span>
        {english ? 'Sunday, Nov 15' : '11月15日(日)'}
        <span className="lp-pill lp-amber"><Sun size={15} />{english ? 'Sunny' : '晴れ'}</span>
      </div>
      <p>{english
        ? 'I studied English for 15 minutes this morning. With no meetings today, I had two hours to finish the new tea page. I felt a little foggy in the afternoon, but my energy came back by evening.'
        : '今朝は英語を15分。今日は会議がなかったので、午前中に2時間、新しいお茶のページを仕上げられた。午後は少しぼんやりしてしまったけれど、夕方には気持ちが戻った。'}</p>
      <div className="lp-pills">
        <span className="lp-pill lp-green"><Pencil size={13} />{english ? 'Business · 3h a day' : '事業に毎日3時間'}</span>
        <span className="lp-pill"><Mic size={14} />{english ? 'Voice entry' : '声でも書ける'}</span>
      </div>
    </div>
  )
}

function Insight({ english }) {
  return (
    <div className="lp-sample lp-insight">
      <div className="lp-insight-mark"><Enso size={23} /></div>
      <div>
        <p>{english
          ? <>Long meetings on <mark>Tuesday and Thursday</mark> left you less time for your business this week.</>
          : <>今週は、<mark>火曜と木曜</mark>の会議が長く、事業に使える時間が短くなっていました。</>}</p>
        <p>{english
          ? 'On days with over three hours of meetings, you spent 1.3 hours on your business on average. On other days, you spent 2.7 hours.'
          : '会議が3時間を超えた日は、事業に使えた時間が平均1.3時間。それ以外の日は2.7時間です。'}</p>
        <div className="lp-comparison">
          <div>{english ? 'Over 3h of meetings (Tue, Thu)' : '会議が3時間を超えた日(火・木)'}<b>1.3h</b></div>
          <div>{english ? 'Other days' : 'それ以外の日'}<b>2.7h</b></div>
        </div>
      </div>
      <small><Calendar size={13} />{english ? 'Based on 7 days of entries' : '日記7日分から作成'}</small>
    </div>
  )
}

function Lesson({ english }) {
  return (
    <div className="lp-sample lp-lesson">
      <div className="lp-pills">
        <span className="lp-pill lp-green">{english ? 'Summary' : '要約'}</span>
        <span className="lp-pill"><BookOpen size={14} />{english ? 'Source included' : '出典つき'}</span>
      </div>
      <h3>{english ? 'One meeting can split a half day in two.' : '会議ひとつが、半日のまとまりを二つに分けてしまう。'}</h3>
      <p>{english
          ? 'Managers divide their day into hours. Makers need half a day at a time. That difference explains why one meeting can make an entire afternoon feel over.'
          : lessons.find(lesson => lesson.id === 'paul').body}</p>
      <div className="lp-reason">
        <strong>{english ? 'Why this lesson now?' : 'なぜ今この学び?'}</strong>
        {english
          ? 'In your entries on Nov 10 and 12, you wrote that meetings took up the whole day.'
          : '今週(11/10・11/12)の日記に「会議で一日が終わった」と書かれていました。'}
      </div>
    </div>
  )
}

function Chapter({ chapter, english }) {
  const { id, label, name, title, titleEn, body, bodyEn, caption, captionEn, Sample } = chapter
  return (
    <section className="lp-chapter" id={id} aria-labelledby={id + '-title'}>
      <div className="lp-spread">
        <div className="lp-copy">
          <div className="lp-index">{!english && label}<span lang="en">{name}</span></div>
          <h2 id={id + '-title'}>{english ? titleEn : title}</h2>
          <p>{english ? bodyEn : body}</p>
        </div>
        <figure>
          <Sample english={english} />
          <figcaption>{!english && caption + ' · '}<span lang="en">{captionEn}</span></figcaption>
        </figure>
      </div>
    </section>
  )
}

export default function LandingPage({ english, setEnglish, user }) {
  return (
    <div className={english ? 'lp lp-en' : 'lp'}>
      <main>
        <Hero english={english} setEnglish={setEnglish} user={user} />
        {chapters.map(chapter => <Chapter key={chapter.id} chapter={chapter} english={english} />)}
      </main>
      <footer className="lp-footer">
        <nav aria-label={english ? 'How it works' : '使い方'}>
          {chapters.map(({ id, label, name }) => (
            <a key={id} href={'#' + id}>{english ? name : label.split('・')[1]}</a>
          ))}
        </nav>
        <h2>{english ? 'Start with one line today.' : '今日の一行から、はじめよう。'}</h2>
        <WriteLink user={user} />
        <div className="lp-footer-base">
          <a href="#top" aria-label={english ? 'Back to top' : 'ページの先頭へ'}><Brand compact /></a>
          <i lang="en">Daily noticing grows you.</i>
        </div>
      </footer>
    </div>
  )
}
