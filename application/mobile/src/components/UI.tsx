import type { PropsWithChildren, ReactNode } from 'react'
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native'
import Svg, { Circle, G } from 'react-native-svg'
import { colors, fonts } from '../theme'
import { AppText as Text } from './Typography'

export function Enso({ size = 28, dark = false }: { size?: number; dark?: boolean }) {
  const stroke = dark ? '#91C3AC' : colors.blue
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <G rotation="-35" origin="24,24">
        <Circle cx="24" cy="24" r="18" stroke={stroke} strokeWidth="3.2" fill="none" strokeDasharray="92 24" strokeLinecap="round" />
      </G>
      <Circle cx="40" cy="21" r="2.7" fill={colors.red} />
    </Svg>
  )
}

export function Brand() {
  return (
    <View style={styles.brand}>
      <Enso size={38} />
      <View>
        <Text style={styles.brandJapanese}>気づき</Text>
        <Text style={styles.brandEnglish}>KIZUKI</Text>
      </View>
    </View>
  )
}

export function Card({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[styles.card, style]}>{children}</View>
}

export function Pill({ children, tone = 'neutral', icon, style }: PropsWithChildren<{ tone?: 'neutral' | 'green' | 'blue' | 'gold' | 'red' | 'dark'; icon?: ReactNode; style?: StyleProp<ViewStyle> }>) {
  return <View style={[styles.pill, styles[`pill_${tone}`], style]}>{icon}<Text style={[styles.pillText, styles[`pillText_${tone}`]]}>{children}</Text></View>
}

export function ActionButton({ children, onPress, tone = 'primary', icon, style }: PropsWithChildren<{ onPress?: () => void; tone?: 'primary' | 'coach' | 'secondary' | 'plain'; icon?: ReactNode; style?: StyleProp<ViewStyle> }>) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.button, styles[`button_${tone}`], style, pressed && styles.pressed]}>
      {icon}
      <Text style={[styles.buttonText, styles[`buttonText_${tone}`]]}>{children}</Text>
    </Pressable>
  )
}

export function SectionTitle({ children, english, action, onAction }: PropsWithChildren<{ english?: string; action?: string; onAction?: () => void }>) {
  return (
    <View style={styles.sectionTitleRow}>
      <View style={styles.sectionTitleCopy}><Text style={styles.sectionTitle}>{children}</Text>{english ? <Text style={styles.sectionEnglish}>{english}</Text> : null}</View>
      {action ? <Pressable onPress={onAction}><Text style={styles.sectionAction}>{action}</Text></Pressable> : null}
    </View>
  )
}

export function ProgressRing({ value, size = 92, label }: { value: number; size?: number; label?: string }) {
  const radius = (size - 13) / 2
  const circumference = 2 * Math.PI * radius
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={styles.ringSvg}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke={colors.line} strokeWidth="10" fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke={colors.green} strokeWidth="10" fill="none" strokeDasharray={`${circumference * (value / 100)} ${circumference}`} strokeLinecap="round" rotation="-90" origin={`${size / 2},${size / 2}`} />
      </Svg>
      <View style={styles.ringLabel}><Text style={[styles.ringValue, { fontSize: size * 0.25 }]}>{value === 100 ? '済' : `${value}%`}</Text>{label ? <Text style={styles.ringCaption}>{label}</Text> : null}</View>
    </View>
  )
}

export function Hanko({ children = '日', small = false }: PropsWithChildren<{ small?: boolean }>) {
  return <View style={[styles.hanko, small && styles.hankoSmall]}><Text style={[styles.hankoText, small && styles.hankoTextSmall]}>{children}</Text></View>
}

export function CoachLabel({ children, dark = false }: PropsWithChildren<{ dark?: boolean }>) {
  return <View style={styles.coachLabel}><Enso size={24} dark={dark} /><Text style={[styles.coachLabelText, dark && { color: '#D8D3C8' }]}>{children}</Text></View>
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandJapanese: { color: colors.ink, fontFamily: fonts.serifSemibold, fontSize: 25, letterSpacing: 1 },
  brandEnglish: { marginTop: 1, color: colors.ink3, fontSize: 9, letterSpacing: 3 },
  card: { borderWidth: 1, borderColor: colors.line, borderRadius: 24, backgroundColor: colors.paper, padding: 22 },
  pill: { minHeight: 34, flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', justifyContent: 'center', gap: 6, paddingHorizontal: 14, borderWidth: 1, borderColor: colors.lineStrong, borderRadius: 999, backgroundColor: colors.paper },
  pill_neutral: {},
  pill_green: { borderColor: colors.greenTint, backgroundColor: colors.greenTint },
  pill_blue: { borderColor: colors.blueTint, backgroundColor: colors.blueTint },
  pill_gold: { borderColor: colors.goldTint, backgroundColor: colors.goldTint },
  pill_red: { borderColor: colors.redTint, backgroundColor: colors.redTint },
  pill_dark: { borderColor: colors.ink, backgroundColor: colors.ink },
  pillText: { color: colors.ink2, fontSize: 13, fontWeight: '700' },
  pillText_neutral: { color: colors.ink2 }, pillText_green: { color: colors.greenDeep }, pillText_blue: { color: colors.blueDeep }, pillText_gold: { color: colors.goldDeep }, pillText_red: { color: colors.red }, pillText_dark: { color: colors.paper },
  button: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, paddingHorizontal: 22, borderRadius: 999, borderWidth: 1 },
  button_primary: { borderColor: colors.green, backgroundColor: colors.green },
  button_coach: { borderColor: colors.blue, backgroundColor: colors.blue },
  button_secondary: { borderColor: colors.lineStrong, backgroundColor: colors.paper },
  button_plain: { borderColor: 'transparent', backgroundColor: 'transparent' },
  buttonText: { fontSize: 16, fontWeight: '800' },
  buttonText_primary: { color: '#FFFFFF' }, buttonText_coach: { color: '#FFFFFF' }, buttonText_secondary: { color: colors.ink }, buttonText_plain: { color: colors.greenDeep },
  pressed: { opacity: 0.75, transform: [{ scale: 0.985 }] },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  sectionTitleCopy: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: 10 },
  sectionTitle: { color: colors.ink2, fontSize: 17, fontWeight: '800', letterSpacing: 0.5 },
  sectionEnglish: { color: colors.ink3, fontSize: 11, fontWeight: '600', letterSpacing: 2 },
  sectionAction: { color: colors.greenDeep, fontSize: 14, fontWeight: '800' },
  ringSvg: { position: 'absolute' },
  ringLabel: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  ringValue: { color: colors.ink, fontFamily: fonts.serifSemibold },
  ringCaption: { marginTop: 1, color: colors.ink3, fontSize: 10, fontWeight: '700' },
  hanko: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: colors.red, transform: [{ rotate: '-2deg' }] },
  hankoSmall: { width: 34, height: 34, borderRadius: 8 },
  hankoText: { color: '#FFFFFF', fontFamily: fonts.serif, fontSize: 22 },
  hankoTextSmall: { fontSize: 17 },
  coachLabel: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  coachLabelText: { color: colors.blueDeep, fontSize: 14, fontWeight: '800' },
})
