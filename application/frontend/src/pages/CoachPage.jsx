import { useState } from 'react'
import { BarChart3, Check, Flag, Mic, SendHorizontal } from 'lucide-react'
import { lessons } from '../data.js'
import { CoachMark, ExperimentBadge } from '../components/UI.jsx'
import { Enso } from '../components/Brand.jsx'

const prompts = ['会議の整理を手伝って', '断り方を考えたい', '別の方法はある？']

export default function CoachPage({ notify }) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [toggles, setToggles] = useState([false, false, true, false, true])

  const send = (message) => {
    const clean = message.trim()
    if (!clean) return
    setMessages((current) => [...current, { from: 'user', text: clean }, { from: 'coach', text: 'もちろんです。いちばん負担の大きい予定から、静かに整理してみましょう。まず、動かせそうな会議はどれですか？' }])
    setInput('')
  }

  const toggleItem = (index) => setToggles((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value))

  return (
    <div className="coach-page">
      <section className="coach-chat">
        <header className="coach-header"><div className="coach-header__title"><span><Enso size={38} /></span><div><h1>コーチ</h1><p>あなたの日記71日分を読んでいます</p></div></div><span className="chip chip--blue"><BarChart3 size={17} />今週のレポートについて</span></header>

        <div className="conversation">
          <div className="coach-message"><Enso size={30} /><div><p>今週のふりかえり、読みました。いちばん気になったのは、火曜と木曜です。少しお話ししてもいいですか?</p><time>21:48</time></div></div>
          <div className="user-message">うん。会議が多すぎる気がしてる。でも、断りにくくて。</div>
          <div className="coach-message"><Enso size={30} /><div><p>断りにくい、という気持ちは日記にも出てきていました(11/10、11/12)。まず、その会議の中に<span className="highlight">「あなたがいなくても進むもの」</span>がないか、一緒に見てみませんか。</p></div></div>

          <article className="card meeting-review"><div className="meeting-review__head"><strong>火曜・木曜の会議</strong><span>日記と予定から読み取りました</span></div><h4>火 11/10 · 3.0時間</h4>{['取引先との定例','仕入れ先との打ち合わせ','社内共有'].map((item, index) => <div className="meeting-row" key={item}><strong>{item}</strong><span>{index === 2 ? '1.0h' : '1.0h'}</span><small>なくても進みそう</small><button role="switch" aria-checked={toggles[index]} className={toggles[index] ? 'switch active' : 'switch'} onClick={() => toggleItem(index)}><span /></button></div>)}<h4>木 11/12 · 3.5時間</h4>{['定例','撮影の打ち合わせ'].map((item, index) => <div className="meeting-row" key={item}><strong>{item}</strong><span>{index ? '1.5h' : '1.0h'}</span><small>なくても進みそう</small><button role="switch" aria-checked={toggles[index + 3]} className={toggles[index + 3] ? 'switch active' : 'switch'} onClick={() => toggleItem(index + 3)}><span /></button></div>)}<div className="meeting-savings">この2つを別の方法にできれば、週に2時間ほど取り戻せそうです。</div></article>

          <div className="coach-message"><Enso size={30} /><div><p>ひとつの考え方として、Paul Graham は、作る人と管理する人では時間の使い方がちがう、と書いています。</p></div></div>
          <article className="card inline-lesson"><span className="person-avatar">P</span><div><small>{lessons[0].name} · {lessons[0].role}</small><h3>{lessons[0].title}</h3><p>出典: {lessons[0].source}</p></div><button className="button button--secondary button--compact" onClick={() => notify('要約を表示するデモです')}>要約を読む</button></article>

          {messages.map((message, index) => message.from === 'user' ? <div className="user-message" key={`${message.from}-${index}`}>{message.text}</div> : <div className="coach-message" key={`${message.from}-${index}`}><Enso size={30} /><div><p>{message.text}</p></div></div>)}
        </div>

        <div className="prompt-chips">{prompts.map((prompt) => <button className="chip chip--blue" key={prompt} onClick={() => send(prompt)}>{prompt}</button>)}</div>
        <form className="coach-input" onSubmit={(event) => { event.preventDefault(); send(input) }}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="コーチに話しかける…" aria-label="コーチへのメッセージ" /><button type="button" aria-label="音声で入力" onClick={() => notify('音声入力のデモを開始しました')}><Mic /></button><button type="submit" className="send-button" aria-label="送信"><SendHorizontal /></button></form>
      </section>

      <aside className="coach-memory">
        <h2>コーチが知っていること <small>WHAT THE COACH KNOWS</small></h2>
        <section><h3>目標</h3><ul className="memory-list">{['事業に毎日3時間','毎朝15分の英語','週3回の運動'].map((item) => <li key={item}><Flag />{item}</li>)}</ul></section>
        <section><h3>いま見えているパターン</h3><ul className="memory-list memory-list--coach">{['午前中は集中しやすい','会議のあとは、夕方まで進みにくい','頼まれると、断りにくい'].map((item) => <li key={item}><Enso size={18} />{item}</li>)}</ul></section>
        <section><h3>今週の実験</h3><div className="memory-experiment"><strong>朝いちばんの30分</strong><ExperimentBadge /></div></section>
        <section><h3>記憶と読み取り範囲</h3><button className="memory-select">読む期間: 直近12週 <span>⌄</span></button><p className="privacy-note">日記の扱いは、いつでも変えられます。</p><button className="text-button">コーチの記憶を見直す →</button></section>
      </aside>
    </div>
  )
}
