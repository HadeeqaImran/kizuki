import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native'
import type { AppScreen } from '../components/BottomTabs'
import { ActionButton, Hanko } from '../components/UI'
import { Icon, type IconName } from '../components/Icon'
import { journalText } from '../data'
import { colors, fonts } from '../theme'
import { AppText as Text } from '../components/Typography'

const moods: { icon: IconName; label: string }[] = [{ icon: 'sun', label: '晴れ' }, { icon: 'cloudSun', label: '薄日' }, { icon: 'cloud', label: '曇り' }, { icon: 'drizzle', label: '小雨' }, { icon: 'rain', label: '雨' }]
const prompts = ['できたこと', 'うまくいったこと', 'むずかしかったこと', '時間の使い方']

export function WriteScreen({ onNavigate, onSaved }: { onNavigate: (screen: AppScreen) => void; onSaved: () => void }) {
  const [mood, setMood] = useState('薄日')
  const [text, setText] = useState(journalText)
  const addPrompt = (prompt: string) => setText((value) => `${value}\n\n${prompt}：`)

  return (
    <View style={styles.screen}>
      <View style={styles.header}><Pressable accessibilityRole="button" accessibilityLabel="閉じる" hitSlop={10} onPress={() => onNavigate('home')}><Icon name="close" size={28} color={colors.ink2} /></Pressable><Text style={styles.headerDate}>11月15日(日)</Text><View style={styles.savedRow}><Icon name="check" size={16} color={colors.greenDeep} strokeWidth={2.3} /><Text style={styles.saved}>保存済み</Text></View></View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.moodTitle}>今日の心の天気 <Text style={styles.moodValue}>{mood}</Text></Text>
        <View style={styles.moodRow}>{moods.map((item) => <Pressable key={item.label} accessibilityRole="button" accessibilityLabel={item.label} accessibilityState={{ selected: mood === item.label }} onPress={() => setMood(item.label)} style={[styles.mood, mood === item.label && styles.moodActive]}><Icon name={item.icon} size={27} color={mood === item.label ? colors.goldDeep : colors.ink3} /></Pressable>)}</View>
        <View style={styles.paper}>
          <View style={styles.paperDate}><Text style={styles.verticalDate}>十{`\n`}一{`\n`}月{`\n`}十{`\n`}五{`\n`}日</Text><Hanko /></View>
          <View pointerEvents="none" style={styles.paperLines}>{Array.from({ length: 13 }, (_, index) => <View key={index} style={styles.paperLine} />)}</View>
          <TextInput value={text} onChangeText={setText} multiline textAlignVertical="top" selectionColor={colors.green} style={styles.input} placeholder="今日はどんな一日でしたか?" placeholderTextColor={colors.ink3} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.promptRow}>{prompts.map((prompt) => <Pressable key={prompt} onPress={() => addPrompt(prompt)} style={styles.prompt}><Text style={styles.promptText}>＋ {prompt}</Text></Pressable>)}</ScrollView>
      </ScrollView>
      <View style={styles.footer}><Pressable accessibilityRole="button" accessibilityLabel="声で書く" onPress={() => onNavigate('voice')} style={styles.mic}><Icon name="mic" size={24} color={colors.greenDeep} /></Pressable><View style={styles.autoTags}><View style={styles.autoTag}><Text style={styles.autoTagText}>事業 2.0h</Text></View><View style={styles.autoTag}><Text style={styles.autoTagText}>英語 15分</Text></View></View><ActionButton tone="primary" icon={<Icon name="check" size={20} color="#FFFFFF" strokeWidth={2.4} />} onPress={() => { onSaved(); onNavigate('home') }} style={styles.done}>完了</ActionButton></View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.washi },
  header: { minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: colors.line },
  savedRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  headerDate: { color: colors.ink, fontSize: 16, fontWeight: '800' },
  saved: { color: colors.greenDeep, fontSize: 12, fontWeight: '700' },
  content: { padding: 20, paddingBottom: 32 },
  moodTitle: { color: colors.ink2, fontSize: 15, fontWeight: '800' },
  moodValue: { color: colors.goldDeep },
  moodRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15, marginBottom: 22 },
  mood: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line, borderRadius: 26, backgroundColor: colors.paper },
  moodActive: { borderWidth: 2, borderColor: colors.gold, backgroundColor: colors.goldTint },
  paper: { minHeight: 570, flexDirection: 'row', borderWidth: 1, borderColor: colors.line, borderRadius: 24, backgroundColor: colors.paper, overflow: 'hidden' },
  paperDate: { width: 58, alignItems: 'center', gap: 18, paddingTop: 26, borderRightWidth: 1, borderRightColor: colors.line },
  verticalDate: { color: colors.ink, fontFamily: fonts.serif, fontSize: 25, lineHeight: 31, textAlign: 'center' },
  paperLines: { position: 'absolute', top: 62, left: 76, right: 18, gap: 35 },
  paperLine: { height: 1, backgroundColor: colors.line },
  input: { flex: 1, minHeight: 570, paddingHorizontal: 17, paddingVertical: 28, color: colors.ink, fontFamily: fonts.serif, fontSize: 20, lineHeight: 36, letterSpacing: 0.5, backgroundColor: 'transparent' },
  promptRow: { gap: 8, paddingTop: 18, paddingRight: 20 },
  prompt: { minHeight: 42, justifyContent: 'center', paddingHorizontal: 16, borderWidth: 1, borderColor: colors.lineStrong, borderRadius: 999, backgroundColor: colors.paper },
  promptText: { color: colors.ink2, fontSize: 13, fontWeight: '700' },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 12, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.paper },
  mic: { width: 50, height: 50, alignItems: 'center', justifyContent: 'center', borderRadius: 25, backgroundColor: colors.greenTint },
  autoTags: { flex: 1, flexDirection: 'row', gap: 6 },
  autoTag: { paddingHorizontal: 10, paddingVertical: 9, borderRadius: 999, backgroundColor: colors.blueTint },
  autoTagText: { color: colors.blueDeep, fontSize: 11, fontWeight: '700' },
  done: { minHeight: 48, paddingHorizontal: 18 },
})
