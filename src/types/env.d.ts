interface ImportMetaEnv {
  VITE_APP_PORT: number
  VITE_BACKEND_BASE_URL: string
  VITE_APP_NAME: string
}

type MyENV = Readonly<ImportMetaEnv>

export { MyENV }
