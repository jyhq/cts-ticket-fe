import { ref } from 'vue'

export function useButtonLock<T extends unknown[], R>(defaultTimeout = 3) {
  const isLocked = ref(false)
  let timeoutId: number | null = null

  const withButtonLock = async (asyncFunc: (...args: T) => Promise<R>, ...args: T): Promise<R> => {
    isLocked.value = true

    timeoutId = setTimeout(() => {
      isLocked.value = false
    }, defaultTimeout * 1000)

    try {
      const result = await asyncFunc(...args)
      if (timeoutId) clearTimeout(timeoutId)
      isLocked.value = false
      return result
    } catch (error) {
      if (timeoutId) clearTimeout(timeoutId)
      isLocked.value = false
      throw error
    }
  }

  return {
    isLocked,
    withButtonLock,
  }
}
