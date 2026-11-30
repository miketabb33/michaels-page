import { FirebaseOptions } from 'firebase/app'
import { productionEnv } from './productionEnv'
import { developEnv } from './developEnv'

export type EnvConfig = {
  firebaseConfig: FirebaseOptions
  id: 'production' | 'develop'
}

export const getEnv = (siteEnv: string | undefined): EnvConfig => {
  if (siteEnv === 'production') return productionEnv
  else return developEnv
}

export const ENV: EnvConfig = getEnv(process.env.NEXT_PUBLIC_SITE_ENV)
