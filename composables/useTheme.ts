import { useDark } from '@vueuse/core'

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: 'light',
})

const toggleTheme = () => {
  isDark.value = !isDark.value
}

export function useTheme() {
  return { isDark, toggleTheme }
}
