import { useMemo, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native'
import { ActionButton, Card, CoachLabel, Pill, SectionTitle } from '../components/UI'
import { Icon } from '../components/Icon'
import { lessons } from '../data'
import { colors, fonts } from '../theme'
import { AppText as Text } from '../components/Typography'

const categories = ['すべて', '時間の使い方', '意思決定', '習慣と内省']

export function LearnScreen() {
  const [category, setCategory] = useState('すべて')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('paul')
  const selected = lessons.find((item) => item.id === selectedId) ?? lessons[0]!
  const filtered = useMemo(() => lessons.filter((item) => (category === 'すべて' || item.category === category) && (!query.trim() || `${item.name}${item.title}`.toLowerCase().includes(query.trim().toLowerCase()))), [category, query])

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <SectionTitle english="LEARN FROM OTHERS">学び</SectionTitle>
      <Text style={styles.title}>先人の知恵</Text>
      <Text style={styles.subtitle}>あなたの今の状況に近い、人たちの考え方と選択を。</Text>
      <View style={styles.search}><Icon name="search" size={23} color={colors.ink3} /><TextInput value={query} onChangeText={setQuery} placeholder="テーマや人物で探す" placeholderTextColor={colors.ink3} style={styles.searchInput} /></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)}><Pill tone={category === item ? 'dark' : 'neutral'}>{item}</Pill></Pressable>)}</ScrollView>
      <View style={styles.sourceNotice}><Icon name="source" size={20} color={colors.ink3} /><Text style={styles.sourceNoticeText}>すべてのレッスンは、著作・講演・手紙などの一次資料にもとづく要約です。引用ではありません。</Text></View>

      <Card style={styles.featured}>
        <View style={styles.featuredTop}><View style={styles.nowPill}><CoachLabel>今のあなたに</CoachLabel></View><Pill>{selected.category}</Pill></View>
        <View style={styles.person}><View style={styles.initial}><Text style={styles.initialText}>{selected.initial}</Text></View><View><Text style={styles.personName}>{selected.name}</Text><Text style={styles.personRole}>{selected.role}</Text></View></View>
        <Text style={styles.lessonTitle}>{selected.title}</Text>
        <Text style={styles.body}>{selected.body}</Text>
        <View style={styles.why}><Text style={styles.whyTitle}>なぜ今この学び?</Text><Text style={styles.whyText}>今週の日記に「会議で一日が終わった」と書かれていました。</Text></View>
        {[['状況','作る仕事は、まとまった時間がないと進みにくい。'],['考え方','会議ひとつが、半日のまとまりを二つに分けてしまうことがある。'],['あなたなら','火曜と木曜の午前を、会議を入れない「集中ブロック」にしてみる。']].map(([label, copy]) => <View style={styles.readRow} key={label}><Text style={styles.readLabel}>{label}</Text><Text style={styles.readCopy}>{copy}</Text></View>)}
        <ActionButton tone="primary" icon={<Icon name="flag" size={19} color="#FFFFFF" />}>来週の実験にする</ActionButton>
        <ActionButton tone="secondary" icon={<Icon name="external" size={19} color={colors.ink} />} style={{ marginTop: 10 }}>原典を開く</ActionButton>
        <View style={styles.source}><Icon name="source" size={16} color={colors.ink3} /><Text style={styles.sourceText}>出典: {selected.source}</Text></View>
      </Card>

      <View style={styles.more}><SectionTitle english="MORE LESSONS">そのほかの学び</SectionTitle></View>
      {filtered.filter((item) => item.id !== selected.id).map((lesson) => <Pressable accessibilityRole="button" accessibilityLabel={`${lesson.name}のレッスンを読む`} key={lesson.id} onPress={() => setSelectedId(lesson.id)}><Card style={styles.lessonCard}><View style={styles.person}><View style={[styles.initial, lesson.initial === '稲' && { backgroundColor: colors.greenTint }, lesson.initial === 'B' && { backgroundColor: colors.goldTint }]}><Text style={styles.initialText}>{lesson.initial}</Text></View><View><Text style={styles.personName}>{lesson.name}</Text><Text style={styles.personRole}>{lesson.role}</Text></View><View style={styles.bookmark}><Icon name="bookmark" size={22} color={colors.ink3} /></View></View><Text style={styles.smallLessonTitle}>{lesson.title}</Text><Text style={styles.body}>{lesson.body}</Text><View style={styles.lessonTags}><Pill>{lesson.category}</Pill>{lesson.id === 'franklin' ? <Pill tone="green" icon={<Icon name="coach" size={15} color={colors.greenDeep} />}>来週の焦点と同じ</Pill> : null}</View><View style={styles.source}><Icon name="source" size={16} color={colors.ink3} /><Text style={styles.sourceText}>出典: {lesson.source}</Text></View></Card></Pressable>)}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.washi },
  content: { padding: 20, paddingBottom: 44 },
  title: { marginTop: 8, color: colors.ink, fontFamily: fonts.serif, fontSize: 36, lineHeight: 48 },
  subtitle: { marginTop: 12, color: colors.ink2, fontSize: 15, lineHeight: 26 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20, paddingHorizontal: 16, borderWidth: 1, borderColor: colors.lineStrong, borderRadius: 999, backgroundColor: colors.paper },
  searchInput: { flex: 1, minHeight: 52, color: colors.ink, fontFamily: fonts.sans, fontSize: 15 },
  filters: { gap: 8, paddingTop: 18, paddingBottom: 16, paddingRight: 20 },
  sourceNotice: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 18, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.lineStrong, borderRadius: 18, backgroundColor: colors.paper },
  sourceNoticeText: { flex: 1, color: colors.ink2, fontSize: 12, lineHeight: 22 },
  featured: { marginTop: 20 },
  featuredTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  nowPill: { minHeight: 36, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.goldTint },
  person: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 22 },
  initial: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 15, backgroundColor: colors.blueTint },
  initialText: { color: colors.blueDeep, fontFamily: fonts.serifBold, fontSize: 27 },
  personName: { color: colors.ink, fontSize: 16, fontWeight: '800' },
  personRole: { marginTop: 3, color: colors.ink3, fontSize: 12 },
  lessonTitle: { marginTop: 24, color: colors.ink, fontFamily: fonts.serif, fontSize: 28, lineHeight: 45 },
  body: { marginTop: 14, color: colors.ink2, fontSize: 15, lineHeight: 28 },
  why: { marginTop: 18, padding: 15, borderRadius: 14, backgroundColor: colors.goldTint },
  whyTitle: { color: colors.goldDeep, fontSize: 12, fontWeight: '800' },
  whyText: { marginTop: 6, color: colors.goldDeep, fontSize: 12, lineHeight: 21 },
  readRow: { flexDirection: 'row', gap: 18, paddingVertical: 18, borderTopWidth: 1, borderTopColor: colors.line },
  readLabel: { width: 62, color: colors.ink3, fontSize: 12, fontWeight: '800' },
  readCopy: { flex: 1, color: colors.ink, fontFamily: fonts.serif, fontSize: 15, lineHeight: 27 },
  source: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 18, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.line },
  sourceText: { flex: 1, color: colors.ink3, fontSize: 11 },
  more: { marginTop: 30, marginBottom: 14 },
  lessonCard: { marginBottom: 16 },
  bookmark: { marginLeft: 'auto' },
  smallLessonTitle: { marginTop: 20, color: colors.ink, fontFamily: fonts.serif, fontSize: 23, lineHeight: 37 },
  lessonTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 16 },
})
