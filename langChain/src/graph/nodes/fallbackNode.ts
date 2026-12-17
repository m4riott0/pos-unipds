import { AIMessage } from "langchain";
import { type GraphState } from "../graph.ts";

export function fallbackNode(state: GraphState): GraphState {
    const message = "Sou seu Text Genie! Peça uppercase, lowercase, titlecase ou reverse para transformar o texto.";
  const fallbackMessage = new AIMessage(message).content.toString()
    return {
        ...state,
        output: fallbackMessage,
        messages: [
            ...state.messages,
            // new SystemMessage('hey there')
        ]
    }

}