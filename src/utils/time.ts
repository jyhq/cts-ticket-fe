function sleep(seconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, seconds * 1000) // 转换为毫秒
  })
}

export { sleep }
