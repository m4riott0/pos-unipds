import { type GraphState } from "../graph.ts";

export function reverseNode(state: GraphState): GraphState {
    return {
        ...state,
        output: Array.from(state.output).reverse().join(''),
    }
}