function get15DigitTimestamp(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  const milliseconds = String(now.getMilliseconds()).padStart(3, '0')
  return `${year}${month}${day}${hours}${minutes}${seconds}${milliseconds}`
}

class UniqueIdGenerator {
  private lastTimestamp: string = ''
  private lastIncrement: number = 0

  generate(): string {
    const currentTimestamp = get15DigitTimestamp()
    if (currentTimestamp === this.lastTimestamp) {
      this.lastIncrement++
      if (this.lastIncrement > 99) {
        // 自增超过 99，毫秒 +1，重置自增
        const newTimestamp = String(Number(currentTimestamp) + 1)
        this.lastTimestamp = newTimestamp
        this.lastIncrement = 0
        return `${newTimestamp}00`
      }
    } else {
      // 新时间戳，重置自增
      this.lastTimestamp = currentTimestamp
      this.lastIncrement = 0
    }
    return `${currentTimestamp}${String(this.lastIncrement).padStart(2, '0')}`
  }
}

const generator = new UniqueIdGenerator()
const getUniqueId = () => {
  return generator.generate()
}

interface RePatternInstance {
  p: RegExp
  m: string
}

class RePattern {
  public static readonly cnEnNum: RePatternInstance = {
    p: /^[\u4e00-\u9fa5a-zA-Z0-9]{3,}$/,
    m: 'can only contain cn, en and num, length at least 3',
  }
  public static readonly password: RePatternInstance = {
    p: /^(?=.*[!@#$%^&*])[\w!@#$%^&*]{8,}$/,
    m: 'en and num, and at least one special char between !@#$%^&*, length at least 8',
  }
  public static readonly simplePassword: RePatternInstance = {
    p: /^.{6,}$/,
    m: 'length at least 6',
  }
  public static readonly email: RePatternInstance = {
    p: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    m: 'must be a valid email address',
  }
}

export { getUniqueId, RePattern }
