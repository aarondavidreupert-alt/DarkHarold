import { globalState } from './globalState.js'
import type { CombatLogEntry } from './logger.js'

interface SaveData {
    combatLog: CombatLogEntry[]
    combatRound: number
    combatTurn: number
}

export function saveGame(): string {
    const data: SaveData = {
        combatLog: globalState.combatLog,
        combatRound: globalState.combatRound,
        combatTurn: globalState.combatTurn,
    }
    return JSON.stringify(data, null, 2)
}

export function loadGame(json: string): void {
    const data: SaveData = JSON.parse(json)
    globalState.combatLog.length = 0
    globalState.combatLog.push(...(data.combatLog ?? []))
    globalState.combatRound = data.combatRound ?? 0
    globalState.combatTurn = data.combatTurn ?? 0
}
