import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native'
import { Card, CoachLabel, Enso, Pill } from '../components/UI'
import { Icon } from '../components/Icon'
import { colors, fonts } from '../theme'
import { AppText as Text } from '../components/Typography'

type Message = { from: 'user' | 'coach'; text: string }

export function CoachScreen() {
  const [input, setInput] = useState('')
  const [switches, setSwitches] = useState([true, true])
  const [messages, setMessages] = useState<Message[]>([])
  const send = (value = input) => {
    const text = value.trim()
    if (!text) return
    setMessages((current) => [...current, { from: 'user', text }, { from: 'coach', text: 'わかりました。まず、動かせそうな予定をひとつだけ選んでみましょう。小さく整えるだけで十分です。' }])
    setInput('')
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}><View style={styles.coachAvatar}><Enso size={38} /></View><View><Text style={styles.title}>コーチ</Text><Text style={styles.subtitle}>日記71日分を読んでいます</Text></View><View style={{ marginLeft: 'auto' }}><Pill tone="blue" icon={<Icon name="growth" size={15} color={colors.blueDeep} />}>今週の報告</Pill></View></View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.coachMessage}><Enso size={27} /><View style={styles.messageCopy}><Text style={styles.messageText}>今週のふりかえり、読みました。いちばん気になったのは、火曜と木曜です。少しお話ししてもいいですか?</Text><Text style={styles.time}>21:48</Text></View></View>
        <View style={styles.userMessage}><Text style={styles.userMessageText}>うん。会議が多すぎる気がしてる。でも、断りにくくて。</Text></View>
        <View style={styles.coachMessage}><Enso size={27} /><View style={styles.messageCopy}><Text style={styles.messageText}>断りにくい、という気持ちは日記にも出てきていました(11/10、11/12)。会議の中に<Text style={styles.highlight}>「あなたがいなくても進むもの」</Text>がないか、一緒に見てみませんか。</Text></View></View>
        <Card style={styles.meetingCard}>
          <View style={styles.meetingHead}><Text style={styles.meetingTitle}>火・木の会議 合計6.5時間</Text><Text style={styles.meetingHint}>なくても進みそう</Text></View>
          {['社内共有','電話対応'].map((meeting, index) => <View style={styles.meetingRow} key={meeting}><Text style={styles.day}>{index ? '木' : '火'}</Text><Text style={styles.meetingName}>{meeting}</Text><Text style={styles.hours}>1.0h</Text><Pressable accessibilityRole="switch" accessibilityLabel={`${meeting}を整理候補にする`} accessibilityState={{ checked: Boolean(switches[index]) }} onPress={() => setSwitches((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value))} style={[styles.switch, switches[index] && styles.switchActive]}><View style={[styles.knob, switches[index] && styles.knobActive]} /></Pressable></View>)}
          <View style={styles.savings}><Text style={styles.savingsText}>週に2時間ほど取り戻せそうです。</Text></View>
        </Card>
        {messages.map((message, index) => message.from === 'user' ? <View key={index} style={styles.userMessage}><Text style={styles.userMessageText}>{message.text}</Text></View> : <View key={index} style={styles.coachMessage}><Enso size={27} /><View style={styles.messageCopy}><Text style={styles.messageText}>{message.text}</Text></View></View>)}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.promptRow}>{['会議の整理を手伝って','断り方を考えたい','別の方法はある？'].map((prompt) => <Pressable key={prompt} onPress={() => send(prompt)}><Pill tone="blue">{prompt}</Pill></Pressable>)}</ScrollView>
      <View style={styles.composer}><TextInput value={input} onChangeText={setInput} onSubmitEditing={() => send()} placeholder="コーチに話しかける…" placeholderTextColor={colors.ink3} style={styles.composerInput} /><Pressable accessibilityRole="button" accessibilityLabel="音声で話す" hitSlop={8}><Icon name="mic" size={21} color={colors.ink2} /></Pressable><Pressable accessibilityRole="button" accessibilityLabel="送信" onPress={() => send()} style={styles.send}><Icon name="send" size={20} color="#FFFFFF" /></Pressable></View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.washi },
  header: { minHeight: 78, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: colors.line },
  coachAvatar: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: colors.blueTint },
  title: { color: colors.ink, fontFamily: fonts.serifSemibold, fontSize: 22 },
  subtitle: { marginTop: 2, color: colors.ink3, fontSize: 10 },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 14 },
  coachMessage: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 24 },
  messageCopy: { flex: 1 },
  messageText: { color: colors.ink, fontSize: 16, lineHeight: 30 },
  time: { marginTop: 8, color: colors.ink3, fontSize: 10 },
  highlight: { backgroundColor: '#F3DCA0' },
  userMessage: { alignSelf: 'flex-end', maxWidth: '82%', marginBottom: 24, padding: 18, borderWidth: 1, borderColor: colors.line, borderRadius: 20, backgroundColor: colors.paper },
  userMessageText: { color: colors.ink, fontFamily: fonts.serif, fontSize: 17, lineHeight: 29 },
  meetingCard: { marginBottom: 24, padding: 16 },
  meetingHead: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, paddingBottom: 12 },
  meetingTitle: { color: colors.ink2, fontSize: 13, fontWeight: '800' },
  meetingHint: { color: colors.ink3, fontSize: 10 },
  meetingRow: { flexDirection: 'row', alignItems: 'center', gap: 9, minHeight: 54, borderTopWidth: 1, borderTopColor: colors.line },
  day: { color: colors.ink3, fontSize: 13, fontWeight: '800' },
  meetingName: { flex: 1, color: colors.ink, fontSize: 14, fontWeight: '700' },
  hours: { color: colors.ink2, fontSize: 12 },
  switch: { width: 42, height: 25, justifyContent: 'center', paddingHorizontal: 3, borderRadius: 13, backgroundColor: colors.lineStrong },
  switchActive: { backgroundColor: colors.green },
  knob: { width: 19, height: 19, borderRadius: 10, backgroundColor: colors.paper },
  knobActive: { alignSelf: 'flex-end' },
  savings: { marginTop: 12, padding: 12, borderRadius: 12, backgroundColor: colors.goldTint },
  savingsText: { color: colors.goldDeep, fontSize: 12 },
  promptRow: { gap: 8, paddingHorizontal: 20, paddingVertical: 8 },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 20, marginBottom: 12, padding: 6, paddingLeft: 16, borderWidth: 1, borderColor: colors.lineStrong, borderRadius: 999, backgroundColor: colors.paper },
  composerInput: { flex: 1, minHeight: 42, color: colors.ink, fontFamily: fonts.sans, fontSize: 14 },
  send: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: colors.green },
})
