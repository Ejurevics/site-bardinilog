interface ImportMetaEnv {
  /** Access key do Web3Forms (pública; ver .env.example) */
  readonly PUBLIC_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
