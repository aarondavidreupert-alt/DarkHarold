import { debugLog } from './logger.js'
import type { Obj, Critter } from './object.js'

export const Scripting = {
    pickup(obj: Obj, source: Critter): void {
        debugLog('scripting', 'pickup', { obj: obj.name, source: source.name })
    },

    use(obj: Obj, source: Critter): void {
        debugLog('scripting', 'use', { obj: obj.name, source: source.name })
    }
}
