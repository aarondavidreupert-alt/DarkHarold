import { Config } from './config.js'

export interface CombatLogEntry {
    round: number
    turn: number
    actor: string
    action: string
    target?: string
    result?: string
    damage?: number
    hitChance?: number
}

type DebugCategory = keyof typeof Config.scripting.debugLogShowType

export function debugLog(category: DebugCategory, ...args: unknown[]): void {
    if (Config.scripting.debugLogShowType[category]) {
        console.log(`[${category}]`, ...args)
    }
}
