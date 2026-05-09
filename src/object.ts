import { Scripting } from './scripting.js'
import { globalState } from './globalState.js'
import { uiLog } from './ui.js'

export class Critter {
    name: string
    inventory: Obj[] = []

    constructor(name: string) {
        this.name = name
    }

    addInventoryItem(item: Obj) {
        this.inventory.push(item)
    }
}

export class Obj {
    name: string
    _script: string | null

    constructor(name: string, script: string | null = null) {
        this.name = name
        this._script = script
    }

    pickup(source: Critter) {
        if (this._script) {
            Scripting.pickup(this, source)
        }
        source.addInventoryItem(this)
        globalState.gMap.destroyObject(this)
        uiLog(`You pick up the ${this.name}.`)
    }

    use(source: Critter) {
        if (this._script) {
            Scripting.use(this, source)
        }
    }
}
