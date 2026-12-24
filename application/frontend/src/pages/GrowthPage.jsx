import { useState } from 'react'
import { CalendarDays, PenLine, Sun } from 'lucide-react'
import { weeklyHours } from '../data.js'
import { CoachMark, PageIntro, SectionLabel } from '../components/UI.jsx'

const milestones = [
  { date: '11/15', week: 'W46', title: '週の達成度が76%に', body: 'これまでで一番の週でした。', color: 'green', tag: '記録' },
  { date: '11/9', week: 'W46', title: '実験「朝いちばんの30分」', body: '4 / 7日 実行。実行した日は事業時間が約2倍でした。', color: 'red', tag: '効果あり' },
  { date: '10/12', week: 'W42', title: '実験「英語を朝の15分に」', body: '週5日に定着しました。', color: 'red' },
  { date: '9/28', week: 'W40', title: '初めて、週に12時間を超えた', body: '会議のない日が重なった週でした。', color: 'green' },
  { date: '9/14', week: 'W38', title: '実験「夜のSNSは10分まで」', body: '日記の中の「疲れた」が少しずつ減りました。', color: 'red' },
  { date: '8/24', week: 'W35', title: '目標をつくった', body: '「事業に毎日3時間」', color: 'blue' },
]

function LineChart({ range }) {
  const base = range === 4 ? weeklyHours.slice(-4) : range === 12 ? weeklyHours : [...weeklyHours.map((value) => value - 1.2), ...weeklyHours, ...weeklyHours.map((value) => value + 1.1), ...weeklyHours.map((value) => value + 1.7), ...weeklyHours.slice(0, 4).map((value) => value + 2.2)]
  const width = 720
  const height = 300
  const padding = 24
  const max = 22
  const points = base.map((value, index) => ({ x: padding + (index * (width - padding * 2)) / Math.max(base.length - 1, 1), y: height - padding - (value / max) * (height - padding * 2), value }))
  const line = points.map((point) => `${point.x},${point.y}`).join(' ')
  const area = `${padding},${height - padding} ${line} ${width - padding},${height - padding}`

  return (
    <div className="line-chart-wrap">
      <svg className="line-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${range}週間の事業時間の推移`}>
        {[0, 7, 14, 21].map((value) => { const y = height - padding - (value / max) * (height - padding * 2); return <g key={value}><line x1={padding} y1={y} x2={width-padding} y2={y} className={value === 21 ? 'goal-line' : 'grid-line'} /><text x={0} y={y + 4}>{value}h</text></g> })}
        <polygon points={area} className="chart-area" />
        <polyline points={line} className="chart-line" />
        {points.map((point, index) => <circle key={index} cx={point.x} cy={point.y} r={index === points.length - 1 ? 7 : 4} className={index === points.length - 1 || index === 3 || index === 7 ? 'experiment-point' : ''} />)}
        <text x={points[0].x} y={points[0].y - 14} className="value-label">{points[0].value.toFixed(1)}h</text>
        <text x={points.at(-1).x - 32} y={points.at(-1).y - 14} className="value-label">{points.at(-1).value.toFixed(1)}h</text>
      </svg>
    </div>
  )
}

export default function GrowthPage() {
  const [range, setRange] = useState(12)

  return (
    <div className="page page--growth">
      <div className="growth-intro-row"><PageIntro eyebrow="歩み　 YOUR GROWTH" title="これまでの歩み" description="書いてきた日々が、どう変わってきたか。" /><div className="range-switch">{[[4,'4週'],[12,'12週'],[52,'1年']].map(([value,label]) => <button key={value} className={range === value ? 'active' : ''} onClick={() => setRange(value)}>{label}</button>)}</div></div>

      <section className="card growth-summary"><p>{range}週間で、事業に使う時間は、1日平均 <span className="highlight">1.2時間</span> から <span className="highlight">2.3時間</span> へ。</p><div className="growth-summary__stats"><div><strong>71</strong><small>日</small><span>書いた日</span></div><div><strong>6</strong><small>回</small><span>試した実験</span></div><div><strong>76</strong><small>%</small><span>今週の達成度</span></div></div></section>

      <section className="growth-grid">
        <article className="card history-chart"><div className="section-head"><SectionLabel english="WEEKLY HOURS ON YOUR BUSINESS">週ごとの事業時間</SectionLabel><span className="experiment-legend"><i />新しい実験を始めた週</span></div><LineChart range={range} /><div className="chart-notes"><span>9/14 夜のSNSは10分まで</span><span>10/12 英語を朝の15分に</span><span>11/9 朝いちばんの30分</span></div></article>
        <article className="card calendar-card"><SectionLabel english="DAYS WRITTEN">11月の足あと</SectionLabel><div className="calendar-total"><strong>13</strong><span>日 書きました</span></div><div className="calendar-weekdays">{['月','火','水','木','金','土','日'].map((day) => <b key={day}>{day}</b>)}</div><div className="calendar-grid">{Array.from({ length: 30 }, (_, index) => index + 1).map((day) => <span className={day <= 15 && ![4,7].includes(day) ? 'written' : day <= 15 ? 'rest' : ''} key={day}>{day}</span>)}</div><p>書けなかった日は、点線のままで大丈夫です。</p></article>
      </section>

      <section className="growth-lower-grid">
        <article className="card milestones"><SectionLabel english="MILESTONES">歩みの記録</SectionLabel><div className="timeline">{milestones.map((item) => <div className="timeline-item" key={`${item.date}-${item.title}`}><div className="timeline-date"><strong>{item.date}</strong><small>{item.week}</small></div><i className={`timeline-dot timeline-dot--${item.color}`} /><div><h3>{item.title}</h3><p>{item.body}</p>{item.tag ? <span className="badge badge--green">{item.tag}</span> : null}</div></div>)}</div></article>
        <div className="growth-side">
          <article className="card word-change"><CoachMark label="ことばの変化　THE WORDS YOU USE" /><small>3か月前 (8〜9月)</small><div className="word-cloud word-cloud--old"><span>忙しい</span><span>疲れた</span><span>間に合わない</span></div><small>最近 (11月)</small><div className="word-cloud"><span>集中できた</span><span>進んだ</span><span>整えた</span></div><p><span className="highlight">「忙しい」から「進んだ」へ。</span> ことばが、少しずつ変わってきています。</p></article>
          <article className="card strengths"><SectionLabel english="STRENGTHS AND ROOM TO GROW">あなたの強みと伸びしろ</SectionLabel><div><span><Sun /></span><p><strong>午前中の集中</strong><br />午前に作業した日は、事業の時間が平均 +0.8時間になっています。</p></div><div><span><PenLine /></span><p><strong>書き続ける力</strong><br />12週で71日。書けなかった日のあとも、また戻ってきています。</p></div><div><span className="gold"><CalendarDays /></span><p><strong>会議の多い日の守り方</strong><br />会議が3時間を超える日は、時間が減りがちです。来週の焦点にしています。</p></div></article>
        </div>
      </section>
    </div>
  )
}
