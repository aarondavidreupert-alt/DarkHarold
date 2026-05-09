import { debugLog, type CombatLogEntry } from './logger.js'
import { globalState } from './globalState.js'
import type { Critter } from './object.js'

function logCombatEntry(entry: CombatLogEntry): void {
    globalState.combatLog.push(entry)
    debugLog('combat', entry)
}

export function rollHit(attacker: Critter, defender: Critter): { hit: boolean; hitChance: number } {
    // Placeholder: flat 65% base hit chance
    const hitChance = 0.65
    const hit = Math.random() < hitChance
    logCombatEntry({
        round: globalState.combatRound,
        turn: globalState.combatTurn,
        actor: attacker.name,
        action: 'rollHit',
        target: defender.name,
        result: hit ? 'hit' : 'miss',
        hitChance,
    })
    return { hit, hitChance }
}

export function getDamageDone(attacker: Critter): number {
    // Placeholder: 1–10 flat damage
    const damage = Math.floor(Math.random() * 10) + 1
    logCombatEntry({
        round: globalState.combatRound,
        turn: globalState.combatTurn,
        actor: attacker.name,
        action: 'getDamageDone',
        damage,
    })
    return damage
}

export function doAITurn(actor: Critter, target: Critter): void {
    debugLog('ai', 'doAITurn', { actor: actor.name, target: target.name, round: globalState.combatRound })
    logCombatEntry({
        round: globalState.combatRound,
        turn: globalState.combatTurn,
        actor: actor.name,
        action: 'startTurn',
        target: target.name,
    })

    const { hit } = rollHit(actor, target)
    if (hit) {
        const damage = getDamageDone(actor)
        logCombatEntry({
            round: globalState.combatRound,
            turn: globalState.combatTurn,
            actor: actor.name,
            action: 'dealDamage',
            target: target.name,
            result: 'hit',
            damage,
        })
    }

    globalState.combatTurn++
}

export const combat = {
    start(): void {
        globalState.combatRound = 1
        globalState.combatTurn = 0
        globalState.combatLog.length = 0
        logCombatEntry({
            round: globalState.combatRound,
            turn: globalState.combatTurn,
            actor: 'system',
            action: 'combatStart',
        })
    },

    nextRound(): void {
        globalState.combatRound++
        globalState.combatTurn = 0
        logCombatEntry({
            round: globalState.combatRound,
            turn: globalState.combatTurn,
            actor: 'system',
            action: 'roundStart',
        })
    },

    end(): void {
        logCombatEntry({
            round: globalState.combatRound,
            turn: globalState.combatTurn,
            actor: 'system',
            action: 'combatEnd',
        })
        debugLog('combat', `combat ended — ${globalState.combatLog.length} total log entries`)
    },
}
