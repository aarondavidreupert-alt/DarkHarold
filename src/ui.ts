import { globalState } from './globalState.js'
import { Obj } from './object.js'

export function uiLog(message: string) {
    const log = document.getElementById('ui-log')
    if (log) {
        const entry = document.createElement('div')
        entry.textContent = message
        log.appendChild(entry)
    }
}

function playerUse(obj?: Obj) {
    if (obj) {
        obj.use(globalState.player)
    }
}

export function uiContextMenu(obj: Obj, actions: string[]) {
    const srcMap: Record<string, string> = {
        cancel:  'art/intrface/cancel.png',
        look:    'art/intrface/look.png',
        use:     'art/intrface/use.png',
        talk:    'art/intrface/talk.png',
        pickup:  'art/intrface/pickup.png',
    }

    function makeEl(tag: string, attrs: Record<string, string>, parent?: HTMLElement): HTMLElement {
        const el = document.createElement(tag)
        for (const [k, v] of Object.entries(attrs)) {
            el.setAttribute(k, v)
        }
        if (parent) parent.appendChild(el)
        return el
    }

    function button(obj: Obj, action: string, handler: () => void) {
        const btn = makeEl('button', { class: `ctx-btn ctx-${action}` })
        const img = makeEl('img', { src: srcMap[action] ?? '', alt: action }, btn)
        btn.addEventListener('click', handler)
        return btn
    }

    const menu = document.createElement('div')
    menu.className = 'context-menu'

    for (const action of actions) {
        let btn: HTMLElement | undefined

        switch (action) {
            case 'cancel':
                btn = button(obj, 'cancel', () => menu.remove())
                break
            case 'look':
                btn = button(obj, 'look', () => console.log(obj.name))
                break
            case 'use':
                btn = button(obj, 'use', () => obj.use(globalState.player))
                break
            case 'pickup':
                btn = button(obj, 'pickup', () => obj.pickup(globalState.player))
                break
            case 'talk':
                btn = button(obj, 'talk', () => console.log('talk'))
                break
        }

        if (btn) menu.appendChild(btn)
    }

    document.body.appendChild(menu)
    return menu
}
