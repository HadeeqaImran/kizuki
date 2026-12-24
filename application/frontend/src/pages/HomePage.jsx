import { ArrowRight, Check, CloudSun, PenLine, Sparkles } from 'lucide-react'
import { goals, journalText, lessons } from '../data.js'
import { CoachMark, Hanko, ProgressRing, SectionLabel } from '../components/UI.jsx'

function GoalCard({ goal }) {
  return (
    <article className="card goal-card">
      <div className="goal-card__head"><h3>{goal.title}</h3>{goal.progress === 100 ? <span className="badge badge--red">達成</span> : null}</div>
      <div className="goal-card__body">
        {goal.progress < 100 ? <ProgressRing value={goal.progress} size={94} label="今週" /> : <div className="completed-stamps"><Hanko small>済</Hanko><Hanko small>済</Hanko><Hanko small>済</Hanko></div>}
        <div><strong className="large-value">{goal.value}</strong> <span>{goal.unit}</span></div>
      </div>
      <p>{goal.note}</p>
    </article>
  )
}

export default function HomePage({ onNavigate, user }) {
  return (
    <div className="page page--home">
      <section className="home-hero">
        <div className="home-hero__copy">
          <div className="eyebrow">11月15日(日)　立冬のころ</div>
          <h1>こんばんは、{user.name}さん。</h1>
          <p>今日も一日、おつかれさまでした。</p>
        </div>
        <button className="button button--primary" onClick={() => onNavigate('write')}><PenLine size={19} />今日の日記を開く</button>
      </section>

      <section className="home-top-grid">
        <article className="card today-card">
          <div className="today-card__date"><span>十一月十五日</span><Hanko /></div>
          <div className="today-card__content">
            <div className="today-card__head">
              <div><strong>今日の日記</strong><small>TODAY'S PAGE</small></div>
              <div className="chip-row"><span className="chip chip--gold"><CloudSun size={17} />薄日</span><span className="chip chip--green"><Check size={17} />21:42 保存済み</span></div>
            </div>
            <p className="journal-preview">{journalText}</p>
            <h4>コーチが読み取ったこと</h4>
            <div className="chip-row">
              <span className="chip chip--green">事業 2.0時間</span><span className="chip">会議 0時間</span><span className="chip chip--green">英語 15分</span><span className="chip chip--gold">手応え</span><span className="chip">少し疲れ</span>
            </div>
            <div className="week-stamps">
              {['月','火','水','木','金','土','日'].map((day) => <div key={day}><Hanko small /><small>{day}</small></div>)}
              <div className="week-stamps__copy"><strong>今週は7日すべて書きました</strong><small>11月は13日・12週で71日分</small></div>
            </div>
          </div>
        </article>

        <article className="weekly-teaser">
          <CoachMark label="週次レポート" />
          <h2>今週のふりかえりが<br />届きました</h2>
          <div className="weekly-teaser__score"><ProgressRing value={76} size={104} /><div><strong>先週より +12pt</strong><span>11月9日〜15日<br />日記7日分から作成</span></div></div>
          <button className="button button--coach" onClick={() => onNavigate('weekly')}><ArrowRight size={20} />レポートを読む</button>
        </article>
      </section>

      <div className="section-head"><SectionLabel english="GOALS">目標</SectionLabel><button className="text-button" onClick={() => onNavigate('growth')}>すべて見る <ArrowRight size={16} /></button></div>
      <section className="goal-grid">{goals.map((goal) => <GoalCard key={goal.title} goal={goal} />)}</section>

      <section className="home-bottom-grid">
        <article className="coach-insight">
          <CoachMark />
          <p>会議が3時間を超えた日は、事業に使えた時間が<span className="highlight">平均1.3時間</span>でした。それ以外の日は<span className="highlight">2.7時間</span>です。</p>
          <div className="chip-row"><button className="button button--coach" onClick={() => onNavigate('coach')}><Sparkles size={18} />コーチと話す</button><button className="button button--secondary" onClick={() => onNavigate('weekly')}>グラフで見る</button></div>
        </article>
        <article className="card lesson-teaser">
          <div><SectionLabel english="LEARN FROM OTHERS">今のあなたに合う学び</SectionLabel>
            <div className="person"><span>P</span><div><strong>{lessons[0].name}</strong><small>{lessons[0].role}</small></div></div>
            <h2>{lessons[0].title}</h2><p>ひとつの会議が、午後まるごとの作業時間を分けてしまう理由が書かれています。</p>
            <div className="why-now">なぜ今？ 7週の日記に「会議で一日が終わった」とあるため。</div>
          </div>
          <button className="button button--secondary" onClick={() => onNavigate('learn')}>読む <ArrowRight size={17} /></button>
        </article>
      </section>
    </div>
  )
}
