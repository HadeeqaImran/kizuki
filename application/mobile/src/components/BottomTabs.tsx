import { Pressable, StyleSheet, View } from 'react-native'
import { colors } from '../theme'
import { AppText as Text } from './Typography'
import { Icon, type IconName } from './Icon'

export type AppScreen = 'home' | 'growth' | 'write' | 'voice' | 'coach' | 'learn' | 'goal'

const tabs: { id: AppScreen; label: string; icon: IconName }[] = [
  { id: 'home', label: 'ホーム', icon: 'home' },
  { id: 'growth', label: '歩み', icon: 'growth' },
  { id: 'write', label: '書く', icon: 'edit' },
  { id: 'coach', label: 'コーチ', icon: 'coach' },
  { id: 'learn', label: '学び', icon: 'book' },
]

export function BottomTabs({ active, onNavigate }: { active: AppScreen; onNavigate: (screen: AppScreen) => void }) {
  return (
    <View style={styles.tabs}>
      {tabs.map((tab) => {
        const selected = active === tab.id
        const raised = tab.id === 'write'
        return (
          <Pressable key={tab.id} accessibilityRole="tab" accessibilityLabel={tab.label} accessibilityState={{ selected }} onPress={() => onNavigate(tab.id)} style={({ pressed }) => [styles.tab, raised && styles.raisedTab, pressed && { opacity: 0.7 }]}>
            <View style={[styles.iconWrap, raised && styles.raisedIcon, selected && !raised && styles.iconActive]}><Icon name={tab.icon} size={raised ? 29 : 25} color={raised ? '#FFFFFF' : selected ? colors.greenDeep : colors.ink3} strokeWidth={raised ? 2 : 1.8} /></View>
            <Text style={[styles.label, selected && styles.activeText]}>{tab.label}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  tabs: { minHeight: 78, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', paddingHorizontal: 6, paddingBottom: 8, paddingTop: 6, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.paper },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 3 },
  raisedTab: { marginTop: -34 },
  iconWrap: { width: 34, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  iconActive: { backgroundColor: colors.greenTint },
  raisedIcon: { width: 64, height: 64, borderWidth: 5, borderColor: colors.paper, borderRadius: 32, backgroundColor: colors.green },
  label: { color: colors.ink3, fontSize: 10, fontWeight: '800' },
  activeText: { color: colors.greenDeep },
})
