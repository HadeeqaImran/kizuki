import { useEffect, useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import type { AppScreen } from '../components/BottomTabs'
import { Enso } from '../components/UI'
import { Icon } from '../components/Icon'
import { colors, fonts } from '../theme'
import { AppText as Text } from '../components/Typography'

export function VoiceScreen({ onNavigate }: { onNavigate: (screen: AppScreen) => void }) {
  const [seconds, setSeconds] = useState(84)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return undefined
    const interval = setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => clearInterval(interval)
  }, [paused])
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0')
  const rest = (seconds % 60).toString().padStart(2, '0')
  const waves = [18,32,24,45,28,38,51,31,43,26,36,48,30,41,22,36,29,43,31,24]

  return (
    <View style={styles.screen}>
      <View style={styles.header}><Pressable accessibilityRole="button" accessibilityLabel="閉じる" hitSlop={10} onPress={() => onNavigate('write')}><Icon name="close" size={28} color="#D8D3C8" /></Pressable><Text style={styles.title}>声で書く</Text><View style={{ width: 28 }} /></View>
      <View style={styles.ensoWrap}><View style={styles.outerRing}><View style={styles.middleRing}><View style={styles.ensoCore}><Enso size={145} dark /></View></View></View></View>
      <Text style={styles.timer}>{minutes}:{rest}</Text>
      <Text style={styles.listening}><Text style={styles.listeningDot}>●</Text> 聞いています</Text>
      <Text style={styles.transcript}>今日は会議がなくて、午前中に新しいお茶のページを仕上げられた。<Text style={styles.transcriptLive}> 午後は少しぼんやりして</Text></Text>
      <View style={styles.wave}>{waves.map((height, index) => <View key={index} style={[styles.waveBar, { height }, index > 13 && styles.waveBarLive]} />)}</View>
      <View style={styles.controls}><Pressable accessibilityRole="button" accessibilityLabel={paused ? '録音を再開' : '録音を一時停止'} onPress={() => setPaused((value) => !value)} style={styles.sideControl}><View style={styles.sideIcon}><Icon name={paused ? 'play' : 'pause'} size={22} color="#F1ECE1" /></View><Text style={styles.controlLabel}>{paused ? '再開' : '一時停止'}</Text></Pressable><Pressable accessibilityRole="button" accessibilityLabel="録音を完了" onPress={() => onNavigate('write')} style={styles.done}><View style={styles.check}><Icon name="check" size={35} color={colors.night} strokeWidth={2.1} /></View><Text style={styles.doneLabel}>完了</Text></Pressable><Pressable accessibilityRole="button" accessibilityLabel="文字で続ける" onPress={() => onNavigate('write')} style={styles.sideControl}><View style={styles.sideIcon}><Icon name="edit" size={23} color="#F1ECE1" /></View><Text style={styles.controlLabel}>文字で続ける</Text></Pressable></View>
      <Text style={styles.note}>話した内容は、あとで文章に整えます。いつでも編集できます。</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', paddingHorizontal: 24, backgroundColor: colors.night },
  header: { width: '100%', minHeight: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: '#F1ECE1', fontFamily: fonts.serif, fontSize: 24 },
  ensoWrap: { marginTop: 28, alignItems: 'center', justifyContent: 'center' },
  outerRing: { width: 240, height: 240, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#35433B', borderRadius: 120 },
  middleRing: { width: 186, height: 186, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#496153', borderRadius: 93 },
  ensoCore: { width: 138, height: 138, alignItems: 'center', justifyContent: 'center', borderRadius: 69, backgroundColor: '#21362C' },
  timer: { marginTop: 22, color: '#F1ECE1', fontFamily: fonts.serif, fontSize: 48 },
  listening: { marginTop: 6, color: '#D8D3C8', fontSize: 13, fontWeight: '700' },
  listeningDot: { color: '#F09A7D' },
  transcript: { marginTop: 22, color: colors.nightMuted, fontFamily: fonts.serif, fontSize: 19, lineHeight: 35, textAlign: 'center' },
  transcriptLive: { color: '#F1ECE1' },
  wave: { height: 58, flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 18 },
  waveBar: { width: 3, borderRadius: 3, backgroundColor: '#4F7765' },
  waveBarLive: { backgroundColor: '#91C3AC' },
  controls: { width: '100%', flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-around', marginTop: 34 },
  sideControl: { width: 92, alignItems: 'center', gap: 9 },
  sideIcon: { width: 62, height: 62, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#5A564F', borderRadius: 31 },
  controlLabel: { color: '#D8D3C8', fontSize: 12, fontWeight: '700', textAlign: 'center' },
  done: { width: 96, alignItems: 'center', gap: 7 },
  check: { width: 78, height: 78, alignItems: 'center', justifyContent: 'center', borderRadius: 39, backgroundColor: '#91C3AC' },
  doneLabel: { color: '#F1ECE1', fontSize: 13, fontWeight: '800' },
  note: { marginTop: 34, color: colors.nightMuted, fontSize: 12, lineHeight: 21, textAlign: 'center' },
})
