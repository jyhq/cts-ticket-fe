type CacheType = 'memory' | 'session' | 'local'

interface BaseCacheOptions {
  prefix?: string // 缓存键前缀
}

class BaseCache {
  private memoryCache: Map<string, unknown>
  private readonly storage: Storage | null
  private readonly options: Required<BaseCacheOptions>

  constructor(type: CacheType = 'memory', options: BaseCacheOptions = {}) {
    this.memoryCache = new Map()
    this.options = {
      prefix: import.meta.env.VITE_APP_NAME,
      ...options,
    }

    this.storage = type === 'session' ? sessionStorage : type === 'local' ? localStorage : null
  }

  set<T = unknown>(key: string, value: T): void {
    const finalKey = this.getFinalKey(key)

    if (this.storage) {
      this.storage.setItem(finalKey, JSON.stringify(value))
    } else {
      this.memoryCache.set(finalKey, value)
    }
  }

  get<T = unknown>(key: string): T | null {
    const finalKey = this.getFinalKey(key)

    try {
      if (this.storage) {
        const data = this.storage.getItem(finalKey)
        return data ? JSON.parse(data) : null
      }
      return (this.memoryCache.get(finalKey) as T) || null
    } catch {
      return null
    }
  }

  remove(key: string): void {
    const finalKey = this.getFinalKey(key)

    if (this.storage) {
      this.storage.removeItem(finalKey)
    } else {
      this.memoryCache.delete(finalKey)
    }
  }

  clear(): void {
    if (this.storage) {
      const prefix = this.options.prefix
      Object.keys(this.storage)
        .filter((key) => key.startsWith(prefix))
        .forEach((key) => this.storage!.removeItem(key))
    } else {
      this.memoryCache.clear()
    }
  }

  has(key: string): boolean {
    return this.get(key) !== null
  }

  private getFinalKey(key: string): string {
    return `${this.options.prefix}${key}`
  }
}

const memoryCache = new BaseCache('memory', import.meta.env.VITE_APP_NAME)
const sessionCache = new BaseCache('session', import.meta.env.VITE_APP_NAME)
const localCache = new BaseCache('local', import.meta.env.VITE_APP_NAME)

export { memoryCache, sessionCache, localCache }
