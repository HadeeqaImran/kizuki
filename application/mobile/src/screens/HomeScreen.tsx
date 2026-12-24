import { Pressable, ScrollView, StyleSheet, View } from 'react-native'
import type { AppScreen } from '../components/BottomTabs'
import { ActionButton, Brand, Card, CoachLabel, Hanko, Pill, ProgressRing, SectionTitle } from '../components/UI'
import { Icon } from '../components/Icon'
import { goals, journalText, lessons } from '../data'
import { colors, fonts } from '../theme'
import { AppText as Text } from '../components/Typography'

export function HomeScreen({ onNavigate }: { onNavigate: (screen: AppScreen) => void }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.topbar}><Brand /><Pressable accessibilityRole="button" accessibilityLabel="目標とプロフィール" onPress={() => onNavigate('goal')} style={styles.profile}><Text style={styles.profileText}>美</Text></Pressable></View>
      <Text style={styles.date}>11月15日(日)　立冬のころ</Text>
      <Text style={styles.greeting}>こんばんは、美咲さん。</Text>
      <Text style={styles.subcopy}>今日も一日、おつかれさまでした。</Text>

      <Card style={styles.journalCard}>
        <View style={styles.cardHead}><View><Text style={styles.cardTitle}>今日の日記</Text><Text style={styles.cardEnglish}>TODAY</Text></View><View style={styles.pills}><Pill tone="gold" icon={<Icon name="cloudSun" size={16} color={colors.goldDeep} />}>薄日</Pill><Pill tone="green" icon={<Icon name="check" size={15} color={colors.greenDeep} strokeWidth={2.3} />}>保存済み</Pill></View></View>
        <Text numberOfLines={5} style={styles.journalText}>{journalText}</Text>
        <View style={styles.tags}><Pill tone="green">事業 2.0時間</Pill><Pill tone="green">英語 15分</Pill><Pill tone="gold">手応え</Pill></View>
        <View style={styles.divider} />
        <View style={styles.stamps}>{['月','火','水','木','金','土','日'].map((day) => <View key={day} style={styles.stampDay}><Hanko small /><Text style={styles.dayLabel}>{day}</Text></View>)}</View>
        <View style={styles.journalFooter}><Text style={styles.weekCopy}>今週は7日すべて書きました</Text><ActionButton tone="secondary" icon={<Icon name="edit" size={18} color={colors.ink} />} onPress={() => onNavigate('write')} style={styles.addButton}>追記する</ActionButton></View>
      </Card>

      <View style={styles.weeklyTeaser}>
        <CoachLabel>週次レポート</CoachLabel>
        <View style={styles.weeklyBody}><ProgressRing value={76} size={92} /><View style={styles.weeklyCopy}><Text style={styles.weeklyTitle}>今週のふりかえりが届きました</Text><View style={styles.weeklyActions}><ActionButton tone="coach" icon={<Icon name="chevronRight" size={18} color="#FFFFFF" />} onPress={() => onNavigate('growth')} style={styles.readButton}>読む</ActionButton><Text style={styles.plus}>先週より +12pt</Text></View></View></View>
      </View>

      <View style={styles.section}><SectionTitle english="GOALS" action="すべて見る" onAction={() => onNavigate('goal')}>目標</SectionTitle></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.goalRow}>
        {goals.map((goal) => <Pressable key={goal.title} onPress={() => onNavigate('goal')}><Card style={styles.goalCard}><ProgressRing value={goal.progress} size={78} /><Text style={styles.goalTitle}>{goal.title}</Text><Text style={styles.goalValue}>{goal.value}</Text></Card></Pressable>)}
      </ScrollView>

      <View style={styles.coachCard}>
        <CoachLabel>コーチの気づき</CoachLabel>
        <Text style={styles.insight}>会議が3時間を超えた日は、事業に使えた時間が<Text style={styles.highlight}>平均1.3時間</Text>でした。それ以外の日は<Text style={styles.highlight}>2.7時間</Text>です。</Text>
        <Text style={styles.evidence}>根拠: 火曜・木曜の日記と会議の記録</Text>
        <ActionButton tone="coach" icon={<Icon name="coach" size={21} color="#FFFFFF" />} onPress={() => onNavigate('coach')}>コーチと話す</ActionButton>
      </View>

      <Pressable onPress={() => onNavigate('learn')}>
        <Card style={styles.lessonCard}>
          <SectionTitle english="LEARN">今のあなたに合う学び</SectionTitle>
          <View style={styles.person}><View style={styles.initial}><Text style={styles.initialText}>{lessons[0]?.initial}</Text></View><View><Text style={styles.personName}>{lessons[0]?.name}</Text><Text style={styles.personRole}>{lessons[0]?.role}</Text></View><View style={styles.chevron}><Icon name="chevronRight" size={24} color={colors.ink3} /></View></View>
          <Text style={styles.lessonTitle}>{lessons[0]?.title}</Text>
        </Card>
      </Pressable>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.washi },
  content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 42 },
  topbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 },
  profile: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 23, backgroundColor: colors.redTint },
  profileText: { color: colors.red, fontFamily: fonts.serif, fontSize: 24 },
  date: { color: colors.ink2, fontSize: 13, fontWeight: '700', letterSpacing: 0.6 },
  greeting: { marginTop: 12, color: colors.ink, fontFamily: fonts.serif, fontSize: 31, lineHeight: 44, letterSpacing: 1 },
  subcopy: { marginTop: 8, marginBottom: 24, color: colors.ink2, fontSize: 16, lineHeight: 26 },
  journalCard: { padding: 20 },
  cardHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  cardTitle: { color: colors.ink2, fontSize: 15, fontWeight: '800' },
  cardEnglish: { marginTop: 4, color: colors.ink3, fontSize: 10, letterSpacing: 2 },
  pills: { flexDirection: 'row', gap: 6 },
  journalText: { marginTop: 22, color: colors.ink, fontFamily: fonts.serif, fontSize: 19, lineHeight: 34, letterSpacing: 0.5 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 18 },
  divider: { height: 1, marginVertical: 18, backgroundColor: colors.line },
  stamps: { flexDirection: 'row', justifyContent: 'space-between' },
  stampDay: { alignItems: 'center', gap: 6 },
  dayLabel: { color: colors.ink3, fontSize: 11, fontWeight: '700' },
  journalFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 20 },
  weekCopy: { flex: 1, color: colors.ink, fontSize: 13, fontWeight: '800' },
  addButton: { minHeight: 42, paddingHorizontal: 16 },
  weeklyTeaser: { marginTop: 22, padding: 22, borderRadius: 24, backgroundColor: colors.blueTint },
  weeklyBody: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 15 },
  weeklyCopy: { flex: 1 },
  weeklyTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 22, lineHeight: 34 },
  weeklyActions: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  readButton: { minHeight: 42, paddingHorizontal: 20 },
  plus: { color: colors.greenDeep, fontSize: 12, fontWeight: '800' },
  section: { marginTop: 30, marginBottom: 14 },
  goalRow: { gap: 12, paddingRight: 20 },
  goalCard: { width: 136, alignItems: 'center', padding: 16 },
  goalTitle: { marginTop: 12, color: colors.ink, fontSize: 14, fontWeight: '800' },
  goalValue: { marginTop: 4, color: colors.ink3, fontSize: 12 },
  coachCard: { marginTop: 24, padding: 24, borderRadius: 24, backgroundColor: colors.blueTint },
  insight: { marginVertical: 22, color: colors.ink, fontFamily: fonts.serif, fontSize: 22, lineHeight: 42 },
  highlight: { backgroundColor: '#F3DCA0' },
  evidence: { marginBottom: 20, color: colors.ink3, fontSize: 12 },
  lessonCard: { marginTop: 24 },
  person: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 20 },
  initial: { width: 50, height: 50, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: colors.blueTint },
  initialText: { color: colors.blueDeep, fontFamily: fonts.serifBold, fontSize: 27 },
  personName: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  personRole: { marginTop: 4, color: colors.ink3, fontSize: 12 },
  chevron: { marginLeft: 'auto' },
  lessonTitle: { marginTop: 18, color: colors.ink, fontFamily: fonts.serif, fontSize: 22, lineHeight: 36 },
})
