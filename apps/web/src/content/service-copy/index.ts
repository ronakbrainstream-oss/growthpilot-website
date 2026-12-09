import type { EngineKey } from '../service-catalogue'
import { automateCopy } from './automate'
import { buildCopy } from './build'
import { growCopy } from './grow'
import { scaleCopy } from './scale'
import type { ServiceCopy } from './types'

export type { ServiceCopy } from './types'

export const serviceCopy: Record<EngineKey, Record<string, ServiceCopy>> = {
  build: buildCopy,
  grow: growCopy,
  automate: automateCopy,
  scale: scaleCopy,
}
