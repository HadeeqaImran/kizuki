import { StyleSheet, Text as NativeText, type TextProps, type TextStyle } from 'react-native'
import { fonts } from '../theme'

function weightValue(weight: TextStyle['fontWeight']) {
  if (weight === 'bold') return 700
  if (weight === 'normal' || weight == null) return 400
  const parsed = Number(weight)
  return Number.isFinite(parsed) ? parsed : 400
}

export function AppText({ style, ...props }: TextProps) {
  const flat = StyleSheet.flatten(style)
  const weight = weightValue(flat?.fontWeight)
  const family = weight >= 900 ? fonts.sansBlack : weight >= 700 ? fonts.sansBold : weight >= 500 ? fonts.sansMedium : fonts.sans
  const resolvedFont = flat?.fontFamily ? undefined : { fontFamily: family, fontWeight: 'normal' as const }
  return <NativeText {...props} style={[style, resolvedFont]} />
}
