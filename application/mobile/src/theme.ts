export const colors = {
  washi: '#F6F2E9',
  paper: '#FCFAF4',
  ink: '#26231F',
  ink2: '#4F4A42',
  ink3: '#6C665B',
  line: '#E2DBCD',
  lineStrong: '#CFC6B4',
  green: '#3F6B57',
  greenDeep: '#2F5444',
  greenMid: '#6A9A82',
  greenTint: '#E4ECE1',
  blue: '#3C5A7A',
  blueDeep: '#2E4863',
  blueTint: '#E6ECF2',
  gold: '#D99A2B',
  goldDeep: '#8A5A0B',
  goldTint: '#F8EBCB',
  red: '#B8432B',
  redTint: '#F6E2DC',
  night: '#171815',
  nightMuted: '#AAA399',
} as const

export const fonts = {
  serif: 'ShipporiMinchoB1-Regular',
  serifMedium: 'ShipporiMinchoB1-Medium',
  serifSemibold: 'ShipporiMinchoB1-Medium',
  serifBold: 'ShipporiMinchoB1-Medium',
  sans: 'ZenKakuGothicNew-Regular',
  sansMedium: 'ZenKakuGothicNew-Medium',
  sansBold: 'ZenKakuGothicNew-Bold',
  sansBlack: 'ZenKakuGothicNew-Bold',
} as const

export const shadows = {
  soft: {
    shadowColor: '#26231F',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
} as const
