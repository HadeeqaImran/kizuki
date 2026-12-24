import { useEffect, useState } from 'react'
import { StatusBar, StyleSheet, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { BottomTabs, type AppScreen } from './src/components/BottomTabs'
import { Icon } from './src/components/Icon'
import { AppText as Text } from './src/components/Typography'
import { CoachScreen } from './src/screens/CoachScreen'
import { GoalScreen } from './src/screens/GoalScreen'
import { GrowthScreen } from './src/screens/GrowthScreen'
import { HomeScreen } from './src/screens/HomeScreen'
import { LearnScreen } from './src/screens/LearnScreen'
import { VoiceScreen } from './src/screens/VoiceScreen'
import { WriteScreen } from './src/screens/WriteScreen'
import { colors } from './src/theme'

const tabScreens: AppScreen[] = ['home', 'growth', 'coach', 'learn']

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home')
  const [saved, setSaved] = useState(false)
  const isVoice = screen === 'voice'

  useEffect(() => {
    if (!saved) return undefined
    const timeout = setTimeout(() => setSaved(false), 2600)
    return () => clearTimeout(timeout)
  }, [saved])

  const navigate = (next: AppScreen) => setScreen(next)
  const content = (() => {
    switch (screen) {
      case 'growth': return <GrowthScreen />
      case 'write': return <WriteScreen onNavigate={navigate} onSaved={() => setSaved(true)} />
      case 'voice': return <VoiceScreen onNavigate={navigate} />
      case 'coach': return <CoachScreen />
      case 'learn': return <LearnScreen />
      case 'goal': return <GoalScreen onNavigate={navigate} />
      default: return <HomeScreen onNavigate={navigate} />
    }
  })()

  return (
    <SafeAreaProvider>
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={[styles.safeArea, isVoice && styles.safeAreaDark]}>
        <StatusBar barStyle={isVoice ? 'light-content' : 'dark-content'} />
        <View style={styles.app}>{content}</View>
        {tabScreens.includes(screen) ? <BottomTabs active={screen} onNavigate={navigate} /> : null}
        {saved ? <View style={styles.toast}><Icon name="check" size={18} color="#A9D2BE" strokeWidth={2.5} /><Text style={styles.toastText}>今日の日記を保存しました</Text></View> : null}
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.washi },
  safeAreaDark: { backgroundColor: colors.night },
  app: { flex: 1 },
  toast: { position: 'absolute', left: 24, right: 24, bottom: 104, minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, borderRadius: 18, backgroundColor: colors.ink },
  toastText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
})
