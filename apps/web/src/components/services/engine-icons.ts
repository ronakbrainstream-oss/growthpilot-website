import { Blocks, Bot, CodeXml, TrendingUp, type LucideIcon } from 'lucide-react'

import type { EngineKey } from '@/content/service-catalogue'

/** One icon per engine — used on Services, the engine hubs and the Services mega menu. */
export const engineIcons: Record<EngineKey, LucideIcon> = {
  build: CodeXml,
  grow: TrendingUp,
  automate: Bot,
  scale: Blocks,
}
