import { type GraphState } from "../graph.ts";

export function titleCaseNode(state: GraphState): GraphState {
    const responseText = state.output.toLowerCase().replace(/(^|[^\p{L}\p{N}])(\p{L})/gu, (_, separator, letter: string) => {
        return `${separator}${letter.toUpperCase()}`
    })

    return {
        ...state,
        output: responseText,
    }
}