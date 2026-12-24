import { useState } from 'react'
import { Check, ChevronLeft, Cloud, CloudRain, CloudSun, Leaf, Mic, Pencil, Sun } from 'lucide-react'
import { journalText } from '../data.js'
import { CoachMark } from '../components/UI.jsx'

const moods = [
  { id: 'sunny', label: '晴れ', icon: Sun },
  { id: 'light', label: '薄日', icon: CloudSun },
  { id: 'cloudy', label: '曇り', icon: Cloud },
  { id: 'shower', label: '小雨', icon: CloudRain },
]

const prompts = ['できたこと', 'うまくいったこと', 'むずかしかったこと', '時間の使い方']

export default function WritePage({ onNavigate, notify }) {
  const [text, setText] = useState(journalText)
  const [mood, setMood] = useState('light')
  const [focus, setFocus] = useState(false)
  const [memoVisible, setMemoVisible] = useState(true)

  const addPrompt = (prompt) => setText((current) => `${current}${current.endsWith('\n') ? '' : '\n\n'}${prompt}：`)

  const save = () => {
    notify('11月15日の日記を保存しました')
    onNavigate('home')
  }

  return (
    <div className={`write-page ${focus ? 'write-page--focus' : ''}`}>
      <div className="write-toolbar">
        <button className="text-button" onClick={() => onNavigate('home')}><ChevronLeft size={20} />ホームへ</button>
        <div><span>自動保存 21:34</span><button className={`button button--secondary button--compact ${focus ? 'active' : ''}`} onClick={() => setFocus((value) => !value)}><Leaf size={17} />集中モード</button><button className="button button--primary" onClick={save}><Check size={19} />完了して保存</button></div>
      </div>

      <div className="write-layout">
        <section className="journal-sheet">
          <div className="journal-sheet__date"><span>十一月十五日</span><small>日曜日</small></div>
          <div className="journal-sheet__main">
            <div className="mood-picker">
              <strong>今日の心の天気</strong>
              {moods.map(({ id, label, icon: Icon }) => <button key={id} className={mood === id ? 'active' : ''} onClick={() => setMood(id)} title={label}><Icon size={22} /></button>)}
              <span>{moods.find((item) => item.id === mood)?.label}</span>
            </div>
            <label className="journal-question" htmlFor="journal">今日はどんな一日でしたか?</label>
            <textarea id="journal" value={text} onChange={(event) => setText(event.target.value)} autoFocus spellCheck="false" />
            <div className="prompt-area"><strong>書くヒント <span>タップで問いを足せます</span></strong><div className="chip-row">{prompts.map((prompt) => <button className="chip" key={prompt} onClick={() => addPrompt(prompt)}>＋ {prompt}</button>)}</div></div>
            <div className="journal-footer"><button className="voice-button" onClick={() => notify('音声入力のデモを開始しました')}><Mic size={20} />声で書く</button><small>{text.length}字</small></div>
          </div>
        </section>

        {memoVisible ? <aside className="coach-memo">
          <div className="coach-memo__head"><CoachMark label="気づきのメモ" /><button className="text-button" onClick={() => setMemoVisible(false)}>隠す</button></div>
          <p>書いている間は静かにしています。手を止めたときだけ、読み取れたことを淡く見せます。</p>
          <h3>時間の使い方</h3>
          {[['事業のしごと','2.0時間',67],['会議','0時間',0],['英語','15分',100],['運動','—',0]].map(([label,value,progress]) => <div className="meter" key={label}><div><strong>{label}</strong><span>{value} <Pencil size={14} /></span></div><div className="meter__track"><span style={{ width: `${progress}%` }} /></div></div>)}
          <h3>気持ち</h3><div className="chip-row"><span className="chip chip--gold">手応え</span><span className="chip">少し疲れ</span></div>
          <div className="goal-link"><strong>目標とのつながり</strong><p>事業に毎日3時間: 今日は <b>2.0 / 3.0時間</b></p><div className="meter__track"><span style={{ width: '67%' }} /></div></div>
          <div className="coach-memo__answer"><span>合っていますか?</span><button className="button button--secondary button--compact">合っている</button></div>
          <button className="text-button">直す</button>
        </aside> : <button className="show-memo" onClick={() => setMemoVisible(true)}><CoachMark label="メモを表示" /></button>}
      </div>
    </div>
  )
}
