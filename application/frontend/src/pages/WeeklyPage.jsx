import { useState } from 'react'
import { BarChart3, CalendarDays, Check, Download, Flag, Sparkles } from 'lucide-react'
import { CoachMark, ExperimentBadge, PageIntro, ProgressRing, SectionLabel, SourceNote } from '../components/UI.jsx'

const days = [
  { day: '月', focus: 2.5, meetings: 2 }, { day: '火', focus: 1.5, meetings: 3, warning: true },
  { day: '水', focus: 3, meetings: 1 }, { day: '木', focus: 1, meetings: 3.5, warning: true },
  { day: '金', focus: 2.5, meetings: 1.5 }, { day: '土', focus: 3.5, meetings: 0 }, { day: '日', focus: 2, meetings: 0 },
]

export default function WeeklyPage({ onNavigate, notify }) {
  const [experimentAdded, setExperimentAdded] = useState(false)

  return (
    <div className="page page--weekly">
      <PageIntro eyebrow="週次レポート　 WEEKLY REPORT · WEEK 46" title="今週のふりかえり" description="11月9日(月) 〜 11月15日(日)" action={<div className="intro-actions"><button className="text-button" onClick={() => notify('PDF保存は次の開発段階で利用できます')}><Download size={18} />PDFで保存</button><button className="button button--coach" onClick={() => onNavigate('coach')}><Sparkles size={18} />コーチに相談</button></div>} />

      <section className="card report-summary">
        <div>
          <p className="report-lede">今週は、事業に<span className="highlight">16時間</span>を使えました。先週より2.5時間多く、これまでで一番の週です。いっぽう、<span className="highlight">火曜と木曜</span>は会議が長く、集中できる時間が短くなりました。</p>
          <div className="report-stats">
            <div><small>事業に使った時間</small><strong>16.0 <span>時間</span></strong><b>先週より +2.5</b></div>
            <div><small>会議の時間</small><strong>11.0 <span>時間</span></strong><b>火・木に集中</b></div>
            <div><small>日記を書いた日</small><strong>7 <span>/ 7 日</span></strong><b>今週はすべて</b></div>
          </div>
        </div>
        <div className="report-score"><ProgressRing value={76} size={150} label="目標の達成度" /><span className="badge badge--green">先週より +12pt</span></div>
      </section>

      <section className="weekly-chart-grid">
        <article className="card bar-chart-card">
          <SectionLabel english="FOCUS ABOVE, MEETINGS BELOW">1日ごとの事業時間</SectionLabel>
          <div className="chart-legend"><span><i className="legend-green" />事業</span><span><i className="legend-gray" />会議</span><span><i className="legend-gold" />会議 3時間以上</span></div>
          <div className="bar-chart" aria-label="1日ごとの事業時間と会議時間">
            <div className="bar-chart__goal">目標 3h</div>
            {days.map((item) => <div className="bar-day" key={item.day}><div className="bar-top"><span style={{ height: `${item.focus * 40}px` }}><b>{item.focus.toFixed(1)}</b></span></div><strong className={item.warning ? 'warning' : ''}>{item.day}</strong><div className={`bar-bottom ${item.warning ? 'bar-bottom--warning' : ''}`}><span style={{ height: `${item.meetings * 32}px` }}>{item.meetings ? item.meetings.toFixed(1) : '0'}</span></div></div>)}
          </div>
        </article>
        <article className="noticed-card">
          <CoachMark label="気づき" />
          <p>会議が3時間以上の日は、事業の時間が半分以下でした。</p>
          <div className="comparison"><strong>会議3時間以上の日</strong><b>1.3h</b><div className="meter__track meter__track--gold"><span style={{ width: '43%' }} /></div></div>
          <div className="comparison"><strong>それ以外の5日</strong><b>2.7h</b><div className="meter__track"><span style={{ width: '90%' }} /></div></div>
        </article>
      </section>

      <section className="reflection-grid">
        <article className="reflection-card reflection-card--good"><h2>うまくいったこと</h2><ul><li><Check /> <div><strong>土曜は3.5時間、しっかり集中できました。</strong><p>会議のない日でした。</p><blockquote>「午前中ずっと静かで、ページが一気に進んだ」</blockquote></div></li><li><Check /><div><strong>英語が7日中5日。先週の3日から増えました。</strong><p>朝の15分を先に置いた週でした。</p></div></li><li><Check /><div><strong>運動は週3回、目標どおりでした。</strong></div></li></ul></article>
        <article className="reflection-card reflection-card--care"><h2>気をつけたいこと</h2><ul><li><Flag /><div><strong>会議が3時間以上の日は、事業の時間が減りがちです。</strong><p>火曜は会議3.0時間で事業1.5時間。木曜は会議3.5時間で事業1.0時間でした。</p></div></li><li><Flag /><div><strong>日記に「断りにくい」という気持ちが2回ありました。</strong><blockquote>「頼まれると、つい引き受けてしまう」</blockquote></div></li></ul></article>
      </section>

      <section className="card experiment-result">
        <div><SectionLabel english="LAST WEEK'S EXPERIMENT">先週の実験の結果</SectionLabel><h2>朝いちばんの30分を、最重要タスクに</h2><div className="experiment-days">{['月','火','水','木','金','土','日'].map((day, index) => <span className={[0,2,4,5].includes(index) ? 'done' : ''} key={day}>{day}</span>)}<strong>4 / 7 日 実行できました</strong></div><div className="comparison"><strong>実行した日の事業時間(平均)</strong><b>2.9h</b><div className="meter__track"><span style={{ width: '96%' }} /></div></div><div className="comparison"><strong>しなかった日</strong><b>1.5h</b><div className="meter__track meter__track--gray"><span style={{ width: '50%' }} /></div></div></div>
        <div className="experiment-verdict"><ExperimentBadge /><p>実行した日は、しなかった日の約2倍の時間を事業に使えていました。続けてみる価値がありそうです。</p><div className="chip-row"><button className="button button--primary button--compact" onClick={() => notify('来週も実験を続けます')}>来週も続ける</button><button className="text-button">やめる</button></div></div>
      </section>

      <section className="next-focus">
        <CoachMark label="来週のひとつの焦点　ONE FOCUS" />
        <h2>火曜と木曜の午前を、<br />「集中ブロック」にする</h2>
        <div className="focus-steps"><div><b>1</b><strong>先に予定を置く</strong><p>火・木の9時〜12時に「事業の時間」を入れて、会議より先に守ります。</p></div><div><b>2</b><strong>断らずに、ずらす</strong><p>「午後なら大丈夫です」と返す。断りにくいときの、やさしい言い方です。</p></div><div><b>3</b><strong>夜の日記で確かめる</strong><p>その日の集中の感じを、ひとこと書くだけで十分です。</p></div></div>
        <div className="chip-row"><button className="button button--primary" onClick={() => { setExperimentAdded(true); notify('来週の実験に追加しました') }}><Flag size={18} />{experimentAdded ? '来週の目標に追加済み' : '来週の目標に入れる'}</button><button className="button button--secondary" onClick={() => onNavigate('coach')}>コーチと相談する</button></div>
        <SourceNote>この提案は、あなたの日記7日分だけから作られています。</SourceNote>
      </section>
    </div>
  )
}
