import { Calendar } from 'lucide-react'
import './landing-report.css'

const week = [
  { day: '月', name: 'Mon', focus: 2.5, meetings: 2 },
  { day: '火', name: 'Tue', focus: 1.5, meetings: 3 },
  { day: '水', name: 'Wed', focus: 3, meetings: 1 },
  { day: '木', name: 'Thu', focus: 1, meetings: 3.5 },
  { day: '金', name: 'Fri', focus: 2.5, meetings: 1.5 },
  { day: '土', name: 'Sat', focus: 3.5, meetings: 0 },
  { day: '日', name: 'Sun', focus: 2, meetings: 0 },
]

export default function LandingReport({ english = false }) {
  const focusLabel = english ? 'Business hours' : '事業の時間'
  const meetingsLabel = english ? 'Meetings' : '会議の時間'

  return (
    <article className="landing-report">
      <header className="landing-report__header">
        <h3>{english ? 'Week in review' : '今週のふりかえり'}</h3>
        <span>{english ? 'Mon, Nov 9 – Sun, Nov 15' : '11月9日(月) 〜 15日(日)'}</span>
      </header>

      <div className="landing-report__chart">
        <div className="landing-report__goal">{english ? 'Goal 3h' : '目標 3h'}</div>
        <dl aria-label={english ? 'Daily hours' : '曜日ごとの時間'}>
          {week.map(({ day, name, focus, meetings }) => (
            <div key={day} className="landing-report__day">
              <dt className={meetings >= 3 ? 'is-busy' : undefined}>{english ? name : day}</dt>
              <dd className={focus >= 3 ? 'is-on-target' : undefined} style={{ '--hours': focus }}>
                <span className="landing-report__sr">{focusLabel} </span>
                <span className="landing-report__value">{focus.toFixed(1)}</span>
              </dd>
              <dd style={{ '--hours': meetings }}>
                <span className="landing-report__sr">{meetingsLabel} </span>
                {meetings ? meetings.toFixed(1) : '0'}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="landing-report__legend">
        <span>{focusLabel}</span>
        <span>{meetingsLabel}</span>
        <span>{english ? '3h+ of meetings' : '会議 3時間以上'}</span>
      </div>

      <div className="landing-report__next">
        <strong>{english ? 'One thing for next week' : '来週のひとつ'}</strong>
        <p>{english ? 'Block out Tuesday and Thursday mornings for focused work.' : '火曜と木曜の午前を、「集中ブロック」にする。'}</p>
        <div>
          <Calendar size={13} aria-hidden="true" />
          {english ? 'We’ll share the results next Sunday.' : '来週の日曜に、結果をお知らせします。'}
        </div>
      </div>
    </article>
  )
}
