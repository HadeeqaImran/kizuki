import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg'

export type IconName = 'home' | 'growth' | 'edit' | 'coach' | 'book' | 'close' | 'check' | 'mic' | 'search' | 'flag' | 'external' | 'bookmark' | 'source' | 'send' | 'pause' | 'play' | 'sun' | 'cloudSun' | 'cloud' | 'drizzle' | 'rain' | 'chevronLeft' | 'chevronRight' | 'calendar'

export function Icon({ name, size = 24, color = 'currentColor', strokeWidth = 1.8 }: { name: IconName; size?: number; color?: string; strokeWidth?: number }) {
  const common = { fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const shapes = (() => {
    switch (name) {
      case 'home': return <><Path {...common} d="M3 11.5 12 4l9 7.5" /><Path {...common} d="M5.5 10.5V20h13v-9.5" /></>
      case 'growth': return <><Path {...common} d="M3 18c4.2 0 4.5-6.3 8.2-6.3 3.5 0 3.5-6.2 8.8-6.2" /><Circle cx="20" cy="5.5" r="1.4" fill={color} /></>
      case 'edit': return <><Path {...common} d="m4 20 4.2-1 10.9-11a2.1 2.1 0 0 0-3-3L5.2 16Z" /><Line {...common} x1="14.8" y1="6.5" x2="17.8" y2="9.5" /></>
      case 'coach': return <><Circle {...common} cx="12" cy="12" r="8.2" strokeDasharray="39 14" transform="rotate(-38 12 12)" /><Circle cx="20" cy="9" r="1.35" fill="#B8432B" stroke="none" /></>
      case 'book': return <><Path {...common} d="M4 5.5h5.2A2.8 2.8 0 0 1 12 8.3V20a3.2 3.2 0 0 0-3.2-3.2H4Z" /><Path {...common} d="M20 5.5h-5.2A2.8 2.8 0 0 0 12 8.3V20a3.2 3.2 0 0 1 3.2-3.2H20Z" /></>
      case 'close': return <><Line {...common} x1="5" y1="5" x2="19" y2="19" /><Line {...common} x1="19" y1="5" x2="5" y2="19" /></>
      case 'check': return <Polyline {...common} points="4,12.5 9.2,17.5 20,6.5" />
      case 'mic': return <><Rect {...common} x="8" y="3" width="8" height="13" rx="4" /><Path {...common} d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" /></>
      case 'search': return <><Circle {...common} cx="10.5" cy="10.5" r="6.5" /><Line {...common} x1="15.5" y1="15.5" x2="21" y2="21" /></>
      case 'flag': return <><Path {...common} d="M5 21V4" /><Path {...common} d="M5 5h11l-2.2 3L16 11H5" /></>
      case 'external': return <><Path {...common} d="M14 4h6v6M20 4l-9 9" /><Path {...common} d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /></>
      case 'bookmark': return <Path {...common} d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4Z" />
      case 'source': return <><Path {...common} d="M4 5.5h6.2A1.8 1.8 0 0 1 12 7.3V20a2.5 2.5 0 0 0-2.5-2.5H4Z" /><Path {...common} d="M20 5.5h-6.2A1.8 1.8 0 0 0 12 7.3" /></>
      case 'send': return <><Path {...common} d="m3 11 18-8-7.5 18-2.2-7.2Z" /><Path {...common} d="m11.3 13.8 4.5-4.5" /></>
      case 'pause': return <><Line {...common} x1="9" y1="6" x2="9" y2="18" /><Line {...common} x1="15" y1="6" x2="15" y2="18" /></>
      case 'play': return <Path {...common} d="m8 5 11 7-11 7Z" />
      case 'sun': return <><Circle {...common} cx="12" cy="12" r="4" /><Path {...common} d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
      case 'cloudSun': return <><Circle {...common} cx="8" cy="8" r="3" /><Path {...common} d="M8 2v2M2 8h2M3.8 3.8l1.4 1.4M12 6.8a5.2 5.2 0 0 1 2.5 3.4A4 4 0 1 1 15 18H7a3.5 3.5 0 0 1-.2-7" /></>
      case 'cloud': return <Path {...common} d="M6.5 18a4.5 4.5 0 0 1-.2-9A6 6 0 0 1 17.7 11 3.5 3.5 0 0 1 17.5 18Z" />
      case 'drizzle': return <><Path {...common} d="M6.5 15a4.5 4.5 0 0 1-.2-9A6 6 0 0 1 17.7 8 3.5 3.5 0 0 1 17.5 15Z" /><Line {...common} x1="9" y1="18" x2="8" y2="21" /><Line {...common} x1="15" y1="18" x2="14" y2="21" /></>
      case 'rain': return <><Path {...common} d="M6.5 14a4.5 4.5 0 0 1-.2-9A6 6 0 0 1 17.7 7 3.5 3.5 0 0 1 17.5 14Z" /><Line {...common} x1="8" y1="17" x2="7" y2="21" /><Line {...common} x1="13" y1="17" x2="12" y2="21" /><Line {...common} x1="18" y1="17" x2="17" y2="21" /></>
      case 'chevronLeft': return <Polyline {...common} points="15,4 7,12 15,20" />
      case 'chevronRight': return <Polyline {...common} points="9,4 17,12 9,20" />
      case 'calendar': return <><Rect {...common} x="3.5" y="5" width="17" height="15" rx="2" /><Line {...common} x1="7.5" y1="3" x2="7.5" y2="7" /><Line {...common} x1="16.5" y1="3" x2="16.5" y2="7" /><Line {...common} x1="3.5" y1="10" x2="20.5" y2="10" /></>
    }
  })()
  return <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden>{shapes}</Svg>
}
