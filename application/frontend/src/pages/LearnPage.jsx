import { useMemo, useState } from 'react'
import { Bookmark, BookOpen, ExternalLink, Flag, Search } from 'lucide-react'
import { lessons } from '../data.js'
import { PageIntro, SectionLabel } from '../components/UI.jsx'
import { Enso } from '../components/Brand.jsx'

const categories = ['すべて', '時間の使い方', '意思決定', '失敗から学ぶ', '習慣と内省']

function LessonPerson({ lesson }) {
  return <div className="person"><span>{lesson.initial}</span><div><strong>{lesson.name}</strong><small>{lesson.role}</small></div></div>
}

export default function LearnPage({ notify }) {
  const [category, setCategory] = useState('すべて')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('paul')
  const [saved, setSaved] = useState(new Set())

  const filteredLessons = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return lessons.filter((lesson) => (category === 'すべて' || lesson.category === category) && (!normalized || `${lesson.name} ${lesson.title} ${lesson.body}`.toLowerCase().includes(normalized)))
  }, [category, query])
  const selected = lessons.find((lesson) => lesson.id === selectedId) ?? lessons[0]

  const toggleSaved = (id) => setSaved((current) => {
    const next = new Set(current)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return next
  })

  return (
    <div className="page page--learn">
      <div className="learn-intro-row"><PageIntro eyebrow="学び　 LEARN FROM OTHERS" title="先人の知恵" description="あなたの今の状況に近い、人たちの考え方と選択を。" /><label className="search-box"><Search size={22} /><input placeholder="テーマや人物で探す" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
      <div className="filter-row">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <div className="source-banner"><BookOpen size={19} />すべてのレッスンは、著作・講演・手紙などの一次資料にもとづく要約です。引用ではありません。原典もあわせてご確認ください。</div>

      <section className="featured-lesson card">
        <div className="featured-lesson__content">
          <div className="featured-labels"><span className="chip chip--gold"><Enso size={18} />今のあなたに</span><span className="chip">{selected.category}</span></div>
          <LessonPerson lesson={selected} />
          <h2>{selected.title}</h2>
          <p>{selected.body}</p>
          <div className="why-now"><strong>なぜ今この学び?</strong><br />{selected.why}</div>
          <div className="featured-lesson__actions"><button className="button button--primary" onClick={() => notify('来週の実験として追加しました')}><Flag size={18} />来週の実験にする</button><button className="button button--secondary" onClick={() => notify('原典リンクはプロトタイプでは開きません')}><ExternalLink size={18} />原典を開く</button><span>出典: {selected.source}</span></div>
        </div>
        <div className="how-to-read"><SectionLabel english="HOW TO READ IT">この学びのつかみ方</SectionLabel><div><small>1 状況</small><p>作る仕事は、まとまった時間がないと進みにくい。</p></div><div><small>2 考え方</small><p>会議ひとつが、半日のまとまりを二つに分けてしまうことがある。</p></div><div><small>3 あなたなら</small><p>火曜と木曜の午前を、会議を入れない「集中ブロック」にしてみる。</p></div><div><small>4 原典</small><p>{selected.name}, {selected.source}</p></div></div>
      </section>

      <SectionLabel english="MORE LESSONS">そのほかの学び</SectionLabel>
      <section className="lesson-grid">
        {filteredLessons.map((lesson) => <article className={`card lesson-card ${selected.id === lesson.id ? 'selected' : ''}`} key={lesson.id} onClick={() => { setSelectedId(lesson.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><div className="lesson-card__head"><LessonPerson lesson={lesson} /><button aria-label="保存" className={saved.has(lesson.id) ? 'saved' : ''} onClick={(event) => { event.stopPropagation(); toggleSaved(lesson.id) }}><Bookmark size={20} fill={saved.has(lesson.id) ? 'currentColor' : 'none'} /></button></div><h3>{lesson.title}</h3><p>{lesson.body}</p><div className="lesson-card__tags"><span className="chip">{lesson.category}</span>{lesson.id === 'franklin' ? <span className="chip chip--green"><Enso size={17} />来週の焦点と同じ考え方</span> : null}</div><div className="lesson-card__source"><BookOpen size={16} />出典: {lesson.source}</div></article>)}
      </section>
      {filteredLessons.length === 0 ? <div className="empty-state">条件に合う学びはまだありません。別の言葉で探してみてください。</div> : null}
    </div>
  )
}
