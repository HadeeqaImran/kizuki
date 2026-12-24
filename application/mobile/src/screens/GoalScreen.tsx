import { useState } from 'react'
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native'
import { ActionButton, CoachLabel, Enso, Pill } from '../components/UI'
import type { AppScreen } from '../components/BottomTabs'
import { colors, fonts } from '../theme'
import { AppText as Text } from '../components/Typography'
import { Icon, type IconName } from '../components/Icon'

const categories: { icon: IconName; title: string; english: string }[] = [
  { icon: 'flag', title: '仕事・事業', english: 'WORK' },
  { icon: 'growth', title: '習慣', english: 'HABITS' },
  { icon: 'book', title: '学び', english: 'LEARNING' },
  { icon: 'sun', title: '健康', english: 'HEALTH' },
  { icon: 'calendar', title: 'お金', english: 'MONEY' },
  { icon: 'coach', title: '人との関係', english: 'PEOPLE' },
]

const schedules = ['毎日', '平日だけ', '週3回', '週1回']

export function GoalScreen({ onNavigate }: { onNavigate: (screen: AppScreen) => void }) {
  const [step, setStep] = useState(1)
  const [category, setCategory] = useState('仕事・事業')
  const [goal, setGoal] = useState('毎日3時間、事業のために集中する')
  const [schedule, setSchedule] = useState('毎日')
  const [measure, setMeasure] = useState('3時間')

  const next = () => {
    if (step < 3) setStep((value) => value + 1)
    else onNavigate('home')
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}><Pressable accessibilityRole="button" accessibilityLabel="戻る" onPress={() => step === 1 ? onNavigate('home') : setStep((value) => value - 1)} style={styles.back}><Icon name="chevronLeft" size={25} color={colors.ink2} /></Pressable><View style={styles.brand}><Enso size={27} /><Text style={styles.brandText}>目標をつくる</Text></View><Pressable accessibilityRole="button" accessibilityLabel="目標設定をあとで行う" onPress={() => onNavigate('home')}><Text style={styles.skip}>あとで</Text></Pressable></View>
      <View style={styles.progress}>{[1, 2, 3].map((item) => <View key={item} style={[styles.progressBar, item <= step && styles.progressActive]} />)}</View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <Text style={styles.step}>STEP {step} OF 3</Text>
        {step === 1 ? <>
          <View style={styles.ensoIntro}><Enso size={52} /></View>
          <Text style={styles.title}>いま、どんな自分に{`\n`}近づきたいですか？</Text>
          <Text style={styles.subtitle}>ひとつからで大丈夫。あとで、いつでも変えられます。</Text>
          <View style={styles.categories}>{categories.map((item) => { const selected = category === item.title; return <Pressable accessibilityRole="button" accessibilityState={{ selected }} accessibilityLabel={item.title} key={item.title} onPress={() => setCategory(item.title)} style={[styles.category, selected && styles.categorySelected]}><View style={[styles.categoryIcon, selected && styles.categoryIconSelected]}><Icon name={item.icon} size={21} color={selected ? colors.greenDeep : colors.ink3} /></View><View style={styles.categoryCopy}><Text style={styles.categoryTitle}>{item.title}</Text><Text style={styles.categoryEnglish}>{item.english}</Text></View>{selected ? <View style={styles.categoryCheck}><Icon name="check" size={17} color={colors.greenDeep} strokeWidth={2.3} /></View> : null}</Pressable> })}</View>
          <Text style={styles.quickLabel}>あなたのことばで</Text>
          <View style={styles.quickInputWrap}><TextInput value={goal} onChangeText={setGoal} style={styles.quickInput} placeholder="事業に、毎日3時間使いたい" placeholderTextColor={colors.ink3} /></View>
          <View style={styles.coachNote}><CoachLabel>日記から自動で読み取ります</CoachLabel><Text style={styles.coachCopy}>時間を細かく入力しなくても大丈夫。日々の言葉から、変化を一緒に見つけます。</Text></View>
        </> : null}

        {step === 2 ? <>
          <Text style={styles.title}>できたとき、どんな状態に{`\n`}なっていますか？</Text>
          <Text style={styles.subtitle}>自分の言葉で、なるべく具体的に書いてみましょう。あとからいつでも変えられます。</Text>
          <View style={styles.inputCard}><Text style={styles.inputLabel}>わたしの目標</Text><TextInput multiline value={goal} onChangeText={setGoal} style={styles.goalInput} placeholder="例：毎日15分、英語に触れる" placeholderTextColor={colors.ink3} /><Text style={styles.counter}>{goal.length} / 100</Text></View>
          <View style={styles.coachNote}><CoachLabel>AIコーチからのヒント</CoachLabel><Text style={styles.coachCopy}>「何を、どれくらい、いつするか」が入ると、毎日のふりかえりが具体的になります。</Text></View>
          <View style={styles.example}><Text style={styles.exampleLabel}>たとえば</Text><Text style={styles.exampleOld}>×　仕事をもっと頑張る</Text><Text style={styles.exampleNew}>○　平日の午前に、事業へ3時間集中する</Text></View>
        </> : null}

        {step === 3 ? <>
          <Text style={styles.title}>どんなリズムなら、{`\n`}続けられそうですか？</Text>
          <Text style={styles.subtitle}>最初から完璧を目指さず、無理のない基準を決めましょう。</Text>
          <Text style={styles.fieldLabel}>取り組むペース</Text><View style={styles.options}>{schedules.map((item) => <Pressable key={item} onPress={() => setSchedule(item)}><Pill tone={schedule === item ? 'dark' : 'neutral'} style={styles.optionPill}>{item}</Pill></Pressable>)}</View>
          <Text style={styles.fieldLabel}>1回の目安</Text><View style={styles.measureRow}><Pressable onPress={() => setMeasure('15分')}><Pill tone={measure === '15分' ? 'green' : 'neutral'}>15分</Pill></Pressable><Pressable onPress={() => setMeasure('1時間')}><Pill tone={measure === '1時間' ? 'green' : 'neutral'}>1時間</Pill></Pressable><Pressable onPress={() => setMeasure('3時間')}><Pill tone={measure === '3時間' ? 'green' : 'neutral'}>3時間</Pill></Pressable></View>
          <View style={styles.preview}><Text style={styles.previewLabel}>YOUR GOAL</Text><Text style={styles.previewCategory}>{category}</Text><Text style={styles.previewGoal}>{goal || '目標を入力してください'}</Text><View style={styles.previewMeta}><Text style={styles.previewMetaText}>↻ {schedule}</Text><Text style={styles.previewMetaText}>◷ {measure}</Text></View></View>
          <View style={styles.encourage}><Text style={styles.encourageMark}>○</Text><Text style={styles.encourageText}>まずは一週間。この目標と、日々の記録から一緒に学んでいきます。</Text></View>
        </> : null}
      </ScrollView>
      <View style={styles.footer}>{step === 1 ? <View style={styles.coachTogether}><Icon name="coach" size={18} color={colors.blueDeep} /><Text style={styles.coachTogetherText}>コーチと一緒に整える</Text></View> : null}<ActionButton icon={<Icon name={step === 3 ? 'check' : 'chevronRight'} size={19} color="#FFFFFF" strokeWidth={2.3} />} onPress={next}>{step === 3 ? 'この目標ではじめる' : 'つぎへ'}</ActionButton></View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.washi },
  header: { minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: colors.line },
  back: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 }, brandText: { color: colors.ink, fontFamily: fonts.serifBold, fontSize: 16 }, skip: { color: colors.ink3, fontSize: 12, fontWeight: '700' },
  progress: { flexDirection: 'row', gap: 5, paddingHorizontal: 20, paddingTop: 14 }, progressBar: { flex: 1, height: 3, borderRadius: 3, backgroundColor: colors.line }, progressActive: { backgroundColor: colors.green },
  content: { padding: 24, paddingBottom: 140 }, step: { color: colors.greenDeep, fontSize: 10, fontWeight: '900', letterSpacing: 2 },
  ensoIntro: { marginTop: 18 },
  title: { marginTop: 15, color: colors.ink, fontFamily: fonts.serif, fontSize: 29, lineHeight: 44 }, subtitle: { marginTop: 12, color: colors.ink2, fontSize: 14, lineHeight: 25 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 26 }, category: { width: '48.5%', minHeight: 112, flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, borderWidth: 1, borderColor: colors.line, borderRadius: 20, backgroundColor: colors.paper }, categorySelected: { borderWidth: 2, borderColor: colors.green, backgroundColor: colors.greenTint }, categoryIcon: { width: 43, height: 43, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: colors.washi }, categoryIconSelected: { backgroundColor: colors.paper }, categoryCopy: { flex: 1 }, categoryTitle: { color: colors.ink, fontSize: 15, fontWeight: '800' }, categoryEnglish: { marginTop: 4, color: colors.ink3, fontSize: 10, fontWeight: '700', letterSpacing: 1.5 }, categoryCheck: { position: 'absolute', top: 9, right: 9 },
  quickLabel: { marginTop: 27, marginBottom: 9, color: colors.ink2, fontSize: 13, fontWeight: '800' }, quickInputWrap: { minHeight: 66, justifyContent: 'center', paddingHorizontal: 18, borderWidth: 2, borderColor: colors.green, borderRadius: 18, backgroundColor: colors.paper }, quickInput: { color: colors.ink, fontFamily: fonts.serif, fontSize: 18 },
  inputCard: { marginTop: 27, padding: 20, borderWidth: 2, borderColor: colors.green, borderRadius: 22, backgroundColor: colors.paper }, inputLabel: { color: colors.greenDeep, fontSize: 11, fontWeight: '900', letterSpacing: 1 }, goalInput: { minHeight: 125, marginTop: 12, color: colors.ink, fontFamily: fonts.serif, fontSize: 21, lineHeight: 34, textAlignVertical: 'top' }, counter: { alignSelf: 'flex-end', color: colors.ink3, fontSize: 10 },
  coachNote: { marginTop: 18, padding: 18, borderRadius: 18, backgroundColor: colors.blueTint }, coachCopy: { marginTop: 12, color: colors.blueDeep, fontSize: 12, lineHeight: 22 }, example: { gap: 9, marginTop: 22, padding: 18, borderRadius: 18, backgroundColor: '#ECE7DD' }, exampleLabel: { color: colors.ink3, fontSize: 10, fontWeight: '800' }, exampleOld: { color: colors.ink3, fontSize: 12, textDecorationLine: 'line-through' }, exampleNew: { color: colors.greenDeep, fontSize: 12, fontWeight: '800' },
  fieldLabel: { marginTop: 26, marginBottom: 12, color: colors.ink, fontSize: 13, fontWeight: '900' }, options: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 }, optionPill: { minHeight: 42 }, measureRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  preview: { marginTop: 28, padding: 22, borderWidth: 1, borderColor: colors.line, borderRadius: 23, backgroundColor: colors.paper }, previewLabel: { color: colors.greenDeep, fontSize: 9, fontWeight: '900', letterSpacing: 2 }, previewCategory: { marginTop: 12, color: colors.ink3, fontSize: 11, fontWeight: '700' }, previewGoal: { marginTop: 8, color: colors.ink, fontFamily: fonts.serif, fontSize: 21, lineHeight: 34 }, previewMeta: { flexDirection: 'row', gap: 18, marginTop: 18, paddingTop: 15, borderTopWidth: 1, borderTopColor: colors.line }, previewMetaText: { color: colors.greenDeep, fontSize: 12, fontWeight: '800' },
  encourage: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 18 }, encourageMark: { color: colors.red, fontSize: 28 }, encourageText: { flex: 1, color: colors.ink2, fontSize: 12, lineHeight: 21 },
  footer: { paddingHorizontal: 22, paddingTop: 10, paddingBottom: 14, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.paper }, coachTogether: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 9 }, coachTogetherText: { color: colors.blueDeep, fontSize: 12, fontWeight: '800' },
})
