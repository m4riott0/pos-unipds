import { type GraphState } from "../graph.ts";

export function identifyIntent(state: GraphState): GraphState {
    const input = state.messages.at(-1)?.text ?? ""
    const normalizedInput = input.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

    let command: GraphState['command'] = 'unknown'

    if (/\b(?:upper|uppercase|maiusculas?)\b/.test(normalizedInput)) {
        command = 'uppercase'
    } else if (/\b(?:lower|lowercase|minusculas?)\b/.test(normalizedInput)) {
        command = 'lowercase'
    } else if (/\b(?:titlecase|title case|capitalize|capitalizar|titulo)\b/.test(normalizedInput)) {
        command = 'titlecase'
    } else if (/\b(?:reverse|revert|inverter|inverta)\b/.test(normalizedInput)) {
        command = 'reverse'
    }

    return {
        ...state,
        command,
        output: input
    }

}