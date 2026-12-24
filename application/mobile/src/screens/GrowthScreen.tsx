import { useMemo, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, View } from 'react-native'
import Svg, { Circle, Line, Polyline, Text as SvgText } from 'react-native-svg'
import { Card, CoachLabel, Hanko, Pill, ProgressRing, SectionTitle } from '../components/UI'
import { historyHours, weeklyData } from '../data'
import { colors, fonts } from '../theme'
import { AppText as Text } from '../components/Typography'
import { Icon } from '../components/Icon'

type GrowthView = 'weekly' | 'history'

function SegmentedControl({ selected, onChange }: { selected: GrowthView; onChange: (value: GrowthView) => void }) {
  return (
    <View style={styles.segmented}>
      <Pressable onPress={() => onChange('weekly')} style={[styles.segment, selected === 'weekly' && styles.segmentActive]}><Text style={[styles.segmentText, selected === 'weekly' && styles.segmentTextActive]}>週のふりかえり</Text></Pressable>
      <Pressable onPress={() => onChange('history')} style={[styles.segment, selected === 'history' && styles.segmentActive]}><Text style={[styles.segmentText, selected === 'history' && styles.segmentTextActive]}>これまでの歩み</Text></Pressable>
    </View>
  )
}

function WeeklyChart() {
  return (
    <View style={styles.chartCard}>
      <View style={styles.legend}><View style={[styles.legendDot, { backgroundColor: colors.green }]} /><Text style={styles.legendText}>事業に集中</Text><View style={[styles.legendDot, { backgroundColor: colors.lineStrong }]} /><Text style={styles.legendText}>会議・連絡</Text></View>
      <View style={styles.barPlot}>
        {weeklyData.map((item) => (
          <View key={item.day} style={styles.barColumn}>
            <View style={styles.barStack}>
              <View style={[styles.bar, styles.meetingBar, { height: item.meetings * 26 }]} />
              <View style={[styles.bar, item.warning ? styles.warningBar : styles.focusBar, { height: item.focus * 26 }]} />
            </View>
            <Text style={[styles.dayLabel, item.warning && { color: colors.red }]}>{item.day}</Text>
          </View>
        ))}
      </View>
      <View style={styles.chartNote}><Text style={styles.chartNoteIcon}>!</Text><Text style={styles.chartNoteText}>火曜と木曜は会議が多く、集中時間が短くなりました。</Text></View>
    </View>
  )
}

function WeeklyReport() {
  return (
    <>
      <View style={styles.reportHeading}>
        <View><Text style={styles.eyebrow}>10月21日 — 27日</Text><Text style={styles.title}>今週のふりかえり</Text><Text style={styles.subtitle}>記録した7日間を、一緒に眺めてみましょう。</Text></View>
        <Hanko>週</Hanko>
      </View>

      <Card style={styles.summaryCard}>
        <ProgressRing value={76} size={108} label="目標" />
        <View style={styles.summaryCopy}><Text style={styles.summaryLabel}>事業に集中した時間</Text><Text style={styles.summaryValue}>16.0 <Text style={styles.summaryUnit}>/ 21時間</Text></Text><Text style={styles.summaryHint}>先週より +2.5時間</Text></View>
      </Card>

      <View style={styles.sectionGap}><SectionTitle english="YOUR WEEK">時間の使い方</SectionTitle></View>
      <WeeklyChart />

      <Card style={styles.noticedCard}>
        <CoachLabel>気づいたこと</CoachLabel>
        <Text style={styles.insightTitle}>会議のない午前は、深い仕事が約2倍。</Text>
        <Text style={styles.body}>水曜と土曜は、まとまった時間を先に確保できました。あなたの日記にも「午前中にページを仕上げられた」とあります。</Text>
      </Card>

      <View style={styles.twoCards}>
        <Card style={[styles.miniCard, styles.goodCard]}><Text style={styles.goodIcon}>○</Text><Text style={styles.miniLabel}>うまくいったこと</Text><Text style={styles.miniTitle}>朝の英語を5日続けた</Text><Text style={styles.miniBody}>短くても、始める時間が安定しています。</Text></Card>
        <Card style={[styles.miniCard, styles.careCard]}><Text style={styles.careIcon}>△</Text><Text style={styles.miniLabel}>気をつけたいこと</Text><Text style={styles.miniTitle}>午後の集中が落ちやすい</Text><Text style={styles.miniBody}>予定を詰めすぎた日に多い傾向です。</Text></Card>
      </View>

      <Card style={styles.experimentCard}>
        <Pill tone="gold">来週の小さな実験</Pill>
        <Text style={styles.experimentTitle}>火曜と木曜の午前を、会議なしにする</Text>
        <Text style={styles.body}>まずは2日だけ。午前中の集中時間と、終わったあとの気分を記録してみましょう。</Text>
        <View style={styles.checkRow}><View style={styles.check}><Icon name="check" size={15} color="#FFFFFF" strokeWidth={2.5} /></View><Text style={styles.checkText}>来週の焦点に設定しました</Text></View>
      </Card>

      <View style={styles.nextFocus}><Text style={styles.nextFocusLabel}>NEXT FOCUS</Text><Text style={styles.nextFocusTitle}>「やること」より先に、集中する時間を守る。</Text><Text style={styles.nextFocusCopy}>完璧な一週間ではなく、ひとつ確かめられる一週間へ。</Text></View>
    </>
  )
}

function HistoryChart({ range }: { range: number }) {
  const width = 330
  const height = 150
  const points = useMemo(() => {
    const visible = historyHours.slice(Math.max(0, historyHours.length - Math.min(range, historyHours.length)))
    const xStep = (width - 38) / Math.max(visible.length - 1, 1)
    return visible.map((value, index) => `${20 + index * xStep},${height - 18 - ((value - 7) / 10) * 105}`).join(' ')
  }, [range])

  return (
    <View style={styles.historyChartWrap}>
      <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        {[30, 75, 120].map((y) => <Line key={y} x1="18" x2="320" y1={y} y2={y} stroke={colors.line} strokeDasharray="4 5" />)}
        <Polyline points={points} fill="none" stroke={colors.green} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {points.split(' ').map((point) => { const [cx, cy] = point.split(','); return <Circle key={point} cx={cx} cy={cy} r="4" fill={colors.paper} stroke={colors.green} strokeWidth="3" /> })}
        <SvgText x="18" y="145" fontSize="10" fill={colors.ink3}>7月</SvgText><SvgText x="156" y="145" fontSize="10" fill={colors.ink3}>8月</SvgText><SvgText x="294" y="145" fontSize="10" fill={colors.ink3}>10月</SvgText>
      </Svg>
    </View>
  )
}

function HistoryReport() {
  const [range, setRange] = useState(12)
  const days = Array.from({ length: 30 }, (_, index) => index + 1)
  const writtenDays = new Set([1, 2, 3, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 20, 21, 22, 23, 24, 26, 27, 28, 29])
  return (
    <>
      <View style={styles.reportHeading}><View><Text style={styles.eyebrow}>SINCE JULY 2026</Text><Text style={styles.title}>これまでの歩み</Text><Text style={styles.subtitle}>積み重ねてきた小さな変化を、見える形に。</Text></View><Hanko>歩</Hanko></View>
      <View style={styles.rangeRow}>{[4, 12, 52].map((item) => <Pressable key={item} onPress={() => setRange(item)}><Pill tone={range === item ? 'dark' : 'neutral'}>{item === 52 ? '1年' : `${item}週`}</Pill></Pressable>)}</View>

      <Card style={styles.historySummary}>
        <Text style={styles.historyBig}>83<Text style={styles.historyBigUnit}>日</Text></Text><Text style={styles.historyLabel}>日記を書いた日</Text>
        <View style={styles.summaryDivider} />
        <View><Text style={styles.streak}>12日</Text><Text style={styles.historyLabel}>いまの連続記録</Text></View>
      </Card>

      <View style={styles.sectionGap}><SectionTitle english="FOCUS TIME">集中できた時間</SectionTitle></View>
      <Card><View style={styles.metricRow}><View><Text style={styles.metricValue}>16.0<Text style={styles.metricUnit}>h</Text></Text><Text style={styles.metricLabel}>今週</Text></View><Pill tone="green" icon={<Icon name="growth" size={15} color={colors.greenDeep} />}>7月から +88%</Pill></View><HistoryChart range={range} /></Card>

      <View style={styles.sectionGap}><SectionTitle english="JOURNAL RHYTHM">書くリズム</SectionTitle></View>
      <Card>
        <View style={styles.calendarHeader}><Text style={styles.calendarMonth}>2026年 10月</Text><Text style={styles.calendarCount}>24日 / 30日</Text></View>
        <View style={styles.calendarGrid}>{['月','火','水','木','金','土','日'].map((day) => <Text key={day} style={styles.calendarWeek}>{day}</Text>)}{days.map((day) => <View key={day} style={[styles.calendarDay, writtenDays.has(day) && styles.calendarDayWritten]}><Text style={[styles.calendarDayText, writtenDays.has(day) && styles.calendarDayTextWritten]}>{day}</Text></View>)}</View>
      </Card>

      <View style={styles.sectionGap}><SectionTitle english="MILESTONES">変化のしるし</SectionTitle></View>
      {[['7月12日','最初の日記を書きました','「自分の時間を取り戻したい」から始まりました。'],['9月3日','朝の英語が30日を越えました','15分という小ささが、続ける力になりました。'],['10月27日','事業の集中時間が週16時間に','始めた頃の約2倍です。']].map(([date, title, copy], index) => <View style={styles.milestone} key={date}><View style={[styles.milestoneDot, index === 2 && styles.milestoneDotLatest]} /><View style={styles.milestoneCopy}><Text style={styles.milestoneDate}>{date}</Text><Text style={styles.milestoneTitle}>{title}</Text><Text style={styles.milestoneBody}>{copy}</Text></View></View>)}

      <Card style={styles.wordsCard}><CoachLabel>言葉の変化</CoachLabel><Text style={styles.wordsTitle}>「できなかった」から、「試してみる」へ。</Text><Text style={styles.body}>最近の日記では、自分を責める言葉が減り、次にできる小さな行動を書くことが増えています。</Text><View style={styles.quoteCompare}><Text style={styles.oldQuote}>以前　「また時間を無駄にした」</Text><Text style={styles.newQuote}>最近　「明日は午前を空けてみる」</Text></View></Card>
      <View style={styles.strengths}><Text style={styles.strengthLabel}>あなたが育てているもの</Text><View style={styles.strengthPills}><Pill tone="green">継続する力</Pill><Pill tone="blue">ふりかえる力</Pill><Pill tone="gold">試す勇気</Pill></View></View>
    </>
  )
}

export function GrowthScreen() {
  const [view, setView] = useState<GrowthView>('weekly')
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SegmentedControl selected={view} onChange={setView} />
      {view === 'weekly' ? <WeeklyReport /> : <HistoryReport />}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.washi },
  content: { padding: 20, paddingBottom: 44 },
  segmented: { flexDirection: 'row', padding: 4, borderRadius: 999, backgroundColor: '#E9E3D8' },
  segment: { flex: 1, minHeight: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 999 },
  segmentActive: { backgroundColor: colors.paper },
  segmentText: { color: colors.ink3, fontSize: 12, fontWeight: '700' },
  segmentTextActive: { color: colors.ink, fontWeight: '900' },
  reportHeading: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 14, marginTop: 28 },
  eyebrow: { color: colors.greenDeep, fontSize: 10, fontWeight: '800', letterSpacing: 1.7 },
  title: { marginTop: 8, color: colors.ink, fontFamily: fonts.serif, fontSize: 31, lineHeight: 43 },
  subtitle: { maxWidth: 300, marginTop: 10, color: colors.ink2, fontSize: 14, lineHeight: 24 },
  summaryCard: { flexDirection: 'row', alignItems: 'center', gap: 20, marginTop: 24 },
  summaryCopy: { flex: 1 }, summaryLabel: { color: colors.ink3, fontSize: 12, fontWeight: '700' },
  summaryValue: { marginTop: 5, color: colors.ink, fontFamily: fonts.serif, fontSize: 30 }, summaryUnit: { color: colors.ink3, fontSize: 13 },
  summaryHint: { marginTop: 7, color: colors.greenDeep, fontSize: 12, fontWeight: '800' },
  sectionGap: { marginTop: 30, marginBottom: 14 },
  chartCard: { overflow: 'hidden', padding: 20, borderWidth: 1, borderColor: colors.line, borderRadius: 24, backgroundColor: colors.paper },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 7 }, legendDot: { width: 8, height: 8, marginLeft: 6, borderRadius: 4 }, legendText: { color: colors.ink3, fontSize: 11 },
  barPlot: { height: 220, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 12, paddingTop: 10, borderBottomWidth: 1, borderBottomColor: colors.line },
  barColumn: { width: '12%', alignItems: 'center' }, barStack: { height: 184, flexDirection: 'column-reverse', justifyContent: 'flex-start', alignItems: 'center' },
  bar: { width: 18 }, focusBar: { backgroundColor: colors.green, borderTopLeftRadius: 6, borderTopRightRadius: 6 }, warningBar: { backgroundColor: colors.red, borderTopLeftRadius: 6, borderTopRightRadius: 6 }, meetingBar: { backgroundColor: '#D8D0C1' },
  dayLabel: { marginTop: 9, color: colors.ink3, fontSize: 11, fontWeight: '800' },
  chartNote: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 16, padding: 12, borderRadius: 12, backgroundColor: colors.redTint }, chartNoteIcon: { color: colors.red, fontSize: 16, fontWeight: '900' }, chartNoteText: { flex: 1, color: colors.red, fontSize: 11, lineHeight: 18 },
  noticedCard: { marginTop: 18, borderColor: '#C8D3DF', backgroundColor: '#F0F3F5' }, insightTitle: { marginTop: 18, color: colors.blueDeep, fontFamily: fonts.serif, fontSize: 22, lineHeight: 35 },
  body: { marginTop: 12, color: colors.ink2, fontSize: 14, lineHeight: 26 },
  twoCards: { flexDirection: 'row', gap: 12, marginTop: 18 }, miniCard: { flex: 1, padding: 17 }, goodCard: { backgroundColor: '#EFF4ED' }, careCard: { backgroundColor: '#F8F0E1' }, goodIcon: { color: colors.green, fontSize: 24 }, careIcon: { color: colors.goldDeep, fontSize: 23 }, miniLabel: { marginTop: 9, color: colors.ink3, fontSize: 10, fontWeight: '800' }, miniTitle: { marginTop: 8, color: colors.ink, fontFamily: fonts.serif, fontSize: 16, lineHeight: 25 }, miniBody: { marginTop: 7, color: colors.ink2, fontSize: 11, lineHeight: 19 },
  experimentCard: { marginTop: 18, borderColor: '#DFC58E', backgroundColor: '#FBF5E6' }, experimentTitle: { marginTop: 17, color: colors.ink, fontFamily: fonts.serif, fontSize: 22, lineHeight: 34 }, checkRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 18 }, check: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: colors.green }, checkText: { color: colors.greenDeep, fontSize: 12, fontWeight: '800' },
  nextFocus: { marginTop: 22, padding: 24, borderRadius: 24, backgroundColor: colors.greenDeep }, nextFocusLabel: { color: '#B8D5C7', fontSize: 10, fontWeight: '800', letterSpacing: 2 }, nextFocusTitle: { marginTop: 12, color: '#FFFFFF', fontFamily: fonts.serif, fontSize: 22, lineHeight: 35 }, nextFocusCopy: { marginTop: 9, color: '#D7E4DD', fontSize: 12, lineHeight: 21 },
  rangeRow: { flexDirection: 'row', gap: 8, marginTop: 22 },
  historySummary: { flexDirection: 'row', alignItems: 'center', marginTop: 18 }, historyBig: { color: colors.ink, fontFamily: fonts.serif, fontSize: 38 }, historyBigUnit: { fontSize: 16 }, historyLabel: { marginTop: 3, color: colors.ink3, fontSize: 11 }, summaryDivider: { width: 1, alignSelf: 'stretch', marginHorizontal: 26, backgroundColor: colors.line }, streak: { color: colors.greenDeep, fontFamily: fonts.serif, fontSize: 27 },
  metricRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, metricValue: { color: colors.ink, fontFamily: fonts.serif, fontSize: 31 }, metricUnit: { fontSize: 14 }, metricLabel: { color: colors.ink3, fontSize: 11 }, historyChartWrap: { marginTop: 15 },
  calendarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, calendarMonth: { color: colors.ink, fontFamily: fonts.serif, fontSize: 18 }, calendarCount: { color: colors.greenDeep, fontSize: 11, fontWeight: '800' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 18 }, calendarWeek: { width: '14.285%', marginBottom: 10, textAlign: 'center', color: colors.ink3, fontSize: 10 }, calendarDay: { width: '14.285%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' }, calendarDayWritten: { borderRadius: 999, backgroundColor: colors.greenTint, transform: [{ scale: 0.78 }] }, calendarDayText: { color: colors.ink3, fontSize: 11 }, calendarDayTextWritten: { color: colors.greenDeep, fontWeight: '900', transform: [{ scale: 1.25 }] },
  milestone: { flexDirection: 'row', gap: 16, marginLeft: 9, paddingBottom: 25, borderLeftWidth: 1, borderLeftColor: colors.lineStrong }, milestoneDot: { width: 13, height: 13, marginLeft: -7, borderWidth: 3, borderColor: colors.washi, borderRadius: 7, backgroundColor: colors.greenMid }, milestoneDotLatest: { width: 17, height: 17, marginLeft: -9, backgroundColor: colors.red }, milestoneCopy: { flex: 1, marginTop: -3 }, milestoneDate: { color: colors.ink3, fontSize: 10, fontWeight: '700' }, milestoneTitle: { marginTop: 4, color: colors.ink, fontFamily: fonts.serif, fontSize: 17, lineHeight: 26 }, milestoneBody: { marginTop: 5, color: colors.ink2, fontSize: 12, lineHeight: 20 },
  wordsCard: { marginTop: 6, borderColor: '#CBD6E1', backgroundColor: '#F0F3F5' }, wordsTitle: { marginTop: 16, color: colors.blueDeep, fontFamily: fonts.serif, fontSize: 21, lineHeight: 33 }, quoteCompare: { gap: 7, marginTop: 16 }, oldQuote: { padding: 11, borderRadius: 10, color: colors.ink3, backgroundColor: colors.paper, fontSize: 11 }, newQuote: { padding: 11, borderRadius: 10, color: colors.greenDeep, backgroundColor: colors.greenTint, fontSize: 11, fontWeight: '800' },
  strengths: { alignItems: 'center', marginTop: 22, padding: 22 }, strengthLabel: { color: colors.ink3, fontSize: 11, fontWeight: '800' }, strengthPills: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 13 },
})
