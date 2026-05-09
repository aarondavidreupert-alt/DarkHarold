import { debugLog } from './logger.js'
import type { Critter } from './object.js'
import { doAITurn } from './combat.js'

export interface AIPacket {
    actor: Critter
    target: Critter
    priority: number
}

const packetQueue: AIPacket[] = []

export function queueAIPacket(packet: AIPacket): void {
    debugLog('ai', 'queueAIPacket', {
        actor: packet.actor.name,
        target: packet.target.name,
        priority: packet.priority,
    })
    packetQueue.push(packet)
    packetQueue.sort((a, b) => b.priority - a.priority)
}

export function processAIPackets(): void {
    debugLog('ai', `processAIPackets: ${packetQueue.length} packet(s) queued`)
    while (packetQueue.length > 0) {
        const packet = packetQueue.shift()!
        doAITurn(packet.actor, packet.target)
    }
}
