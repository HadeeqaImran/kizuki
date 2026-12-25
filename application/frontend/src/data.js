export const journalText = `今朝は英語を15分。今日は会議がなかったので、午前中に2時間、新しいお茶のページを仕上げられた。午後は少しぼんやりしてしまったけれど、夕方には気持ちが戻った。今週は火曜と木曜に会議が重なって、思うように進まなかった。来週は、集中できる時間を先に決めておきたい。`

export const week = [
  { day: '月', name: 'Mon', focus: 2.5, meetings: 2 },
  { day: '火', name: 'Tue', focus: 1.5, meetings: 3 },
  { day: '水', name: 'Wed', focus: 3, meetings: 1 },
  { day: '木', name: 'Thu', focus: 1, meetings: 3.5 },
  { day: '金', name: 'Fri', focus: 2.5, meetings: 1.5 },
  { day: '土', name: 'Sat', focus: 3.5, meetings: 0 },
  { day: '日', name: 'Sun', focus: 2, meetings: 0 },
]

export const goals = [
  { title: '事業に毎日3時間', value: '16.0', unit: '/ 21 時間', progress: 76, note: '先週より +2.5時間。これまでで一番の週です。' },
  { title: '毎朝15分の英語', value: '5', unit: '/ 7 日', progress: 71, note: '先週は3日。2日増えました。' },
  { title: '週3回の運動', value: '3', unit: '/ 3 回', progress: 100, note: '月・水・土に実行しました。' },
]

export const lessons = [
  {
    id: 'paul', initial: 'P', name: 'Paul Graham', role: 'Y Combinator 共同創業者',
    title: '作る人の時間割と、管理する人の時間割',
    body: '管理する人は一日を1時間ごとに区切り、作る人は半日のまとまりで動く。その違いが、ひとつの会議で午後が終わってしまう理由だ、という考え方です。',
    category: '時間の使い方', source: 'エッセイ (2009)', why: '今週の日記に「会議で一日が終わった」と書かれていました。',
  },
  {
    id: 'inamo', initial: '稲', name: '稲盛 和夫', role: '京セラ創業者',
    title: '毎日、自分をふりかえる',
    body: '「六つの精進」のひとつに、毎日反省することが挙げられています。一日の終わりに自分を見つめ直す習慣が、成長の土台になるという考え方です。',
    category: '習慣と内省', source: '京セラフィロソフィ', why: '日記を続けているあなたの習慣に近い考え方です。',
  },
  {
    id: 'bezos', initial: 'B', name: 'Jeff Bezos', role: 'Amazon 創業者',
    title: '戻せる決断は、速く決める',
    body: '決断には、後戻りできるものとできないものがあります。戻せる決断は少人数で素早く、戻せない決断だけを慎重に。',
    category: '意思決定', source: '株主への手紙 (2015年度)', why: '迷いを小さくして、動き出すための視点です。',
  },
  {
    id: 'yanai', initial: '柳', name: '柳井 正', role: 'ファーストリテイリング',
    title: '失敗を前提に、小さく試す',
    body: '新しい挑戦に失敗はつきもの。小さく試して、早く見直す姿勢が、自らの経験とともに語られています。',
    category: '失敗から学ぶ', source: '『一勝九敗』(2003)', why: '今週の小さな実験に合う考え方です。',
  },
  {
    id: 'matsushita', initial: '松', name: '松下 幸之助', role: 'パナソニック創業者',
    title: 'ダムのように、余裕を持つ',
    body: 'ダムが水をためて流れを安定させるように、時間や資金に余裕を持つことで、変化に耐えられるという考え方です。',
    category: '時間の使い方', source: '講演『ダム経営』', why: '予定に余白をつくるヒントになります。',
  },
  {
    id: 'franklin', initial: 'F', name: 'Benjamin Franklin', role: '政治家・著述家',
    title: '1週間に、ひとつの徳目だけ',
    body: '13の徳目を表にして、週ごとにひとつへ集中し、毎日の出来を記録した様子が描かれています。',
    category: '習慣と内省', source: '『自伝』', why: '来週の「ひとつの焦点」と同じ考え方です。',
  },
]

export const weeklyHours = [8.5, 9.1, 10.3, 9.4, 11, 12, 11.2, 12.4, 11.6, 12, 12.8, 16]
