import type { CombatLogEntry } from './logger.js'

// GameMap is kept free of object.ts imports to avoid a circular dependency
// (object.ts imports globalState; globalState must not import object.ts)
class GameMap {
    private _objects: any[] = []

    destroyObject(obj: any): void {
        const idx = this._objects.indexOf(obj)
        if (idx !== -1) this._objects.splice(idx, 1)
    }

    addObject(obj: any): void {
        this._objects.push(obj)
    }

    getObjects(): any[] {
        return this._objects
    }
}

class GlobalState {
    gMap = new GameMap()
    player: any = null       // assigned in play.html after object.ts loads
    combatLog: CombatLogEntry[] = []
    combatRound = 0
    combatTurn = 0
}

export const globalState = new GlobalState()

// Expose for DevTools inspection: window.__combatLog
;(window as any).__combatLog = globalState.combatLog
