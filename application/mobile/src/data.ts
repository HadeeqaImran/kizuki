export const journalText = '今朝は英語を15分。今日は会議がなかったので、午前中に2時間、新しいお茶のページを仕上げられた。午後は少しぼんやりしてしまったけれど、夕方には気持ちが戻った。今週は火曜と木曜に会議が重なって、思うように進まなかった。来週は、集中できる時間を先に決めておきたい。'

export const goals = [
  { title: '事業3時間', value: '16.0 / 21h', progress: 76 },
  { title: '朝の英語', value: '5 / 7日', progress: 71 },
  { title: '運動', value: '3 / 3回', progress: 100 },
]

export const lessons = [
  { id: 'paul', initial: 'P', name: 'Paul Graham', role: 'Y Combinator 共同創業者', title: '作る人の時間割と、管理する人の時間割', body: '管理する人は一日を1時間ごとに区切り、作る人は半日のまとまりで動く。その違いが、ひとつの会議で午後が終わってしまう理由だ、という考え方です。', category: '時間の使い方', source: 'Paul Graham のエッセイ (2009)' },
  { id: 'inamo', initial: '稲', name: '稲盛 和夫', role: '京セラ創業者', title: '毎日、自分をふりかえる', body: '「六つの精進」のひとつに、毎日反省することが挙げられています。一日の終わりに自分を見つめ直す習慣が、成長の土台になるという考え方です。', category: '習慣と内省', source: '京セラフィロソフィ' },
  { id: 'bezos', initial: 'B', name: 'Jeff Bezos', role: 'Amazon 創業者', title: '戻せる決断は、速く決める', body: '決断には、後戻りできるものとできないものがあります。戻せる決断は少人数で素早く、戻せない決断だけを慎重に。', category: '意思決定', source: '株主への手紙 (2015年度)' },
  { id: 'franklin', initial: 'F', name: 'Benjamin Franklin', role: '政治家・著述家', title: '1週間に、ひとつの徳目だけ', body: '自伝には、13の徳目を表にして、週ごとにひとつへ集中し、毎日の出来を記録した様子が描かれています。', category: '習慣と内省', source: '『自伝』' },
]

export const weeklyData = [
  { day: '月', focus: 2.5, meetings: 2 },
  { day: '火', focus: 1.5, meetings: 3, warning: true },
  { day: '水', focus: 3, meetings: 1 },
  { day: '木', focus: 1, meetings: 3.5, warning: true },
  { day: '金', focus: 2.5, meetings: 1.5 },
  { day: '土', focus: 3.5, meetings: 0 },
  { day: '日', focus: 2, meetings: 0 },
]

export const historyHours = [8.5, 9.1, 10.3, 9.4, 11, 12, 11.2, 12.4, 11.6, 12, 12.8, 16]
