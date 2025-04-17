interface ImportMetaEnv {
  readonly VITE_APP_PORT: number
  readonly VITE_BACKEND_BASE_URL: string
}

type MyENV = Readonly<ImportMetaEnv>

export { MyENV }
