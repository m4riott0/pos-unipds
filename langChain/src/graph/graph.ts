import {
    END,
    MessagesZodMeta,
    START,
    StateGraph,
} from '@langchain/langgraph'
import { withLangGraph } from '@langchain/langgraph/zod'
import { BaseMessage } from 'langchain'
import { z } from 'zod/v3'
import { chatResponseNode } from './nodes/chatResponseNode.ts'
import { fallbackNode } from './nodes/fallbackNode.ts'
import { identifyIntent } from './nodes/identifyIntentNode.ts'
import { lowerCaseNode } from './nodes/lowerCaseNode.ts'

import { reverseNode } from './nodes/reverseNode.ts'
import { titleCaseNode } from './nodes/titleCaseNode.ts'
import { upperCaseNode } from './nodes/upperCaseNode.ts'


const GraphState = z.object({
    messages: withLangGraph(
        z.custom<BaseMessage[]>(),
        MessagesZodMeta
    ),
    output: z.string(),
    command: z.enum(['uppercase', 'lowercase', 'titlecase', 'reverse', 'unknown'])
})

export type GraphState = z.infer<typeof GraphState>

export function buildGraph() {
    const workflow = new StateGraph({
        stateSchema: GraphState
    })

    .addNode("identifyIntent", identifyIntent)
    .addNode("chatResponse", chatResponseNode)

    .addNode('uppercase', upperCaseNode)
    .addNode('lowercase', lowerCaseNode)
    .addNode('titlecase', titleCaseNode)
    .addNode('reverse', reverseNode)
    .addNode('fallback', fallbackNode)
    // .addNode("identifyIntent", (state: GraphState) => {

    //     return {
    //         ...state,
    //         output: 'test',
    //     }
    // })

    .addEdge(START, "identifyIntent")
    .addConditionalEdges(
        "identifyIntent",
        (state: GraphState) => {
            switch(state.command) {
                case 'uppercase':
                    return 'uppercase';
                case 'lowercase':
                    return 'lowercase';
                case 'titlecase':
                    return 'titlecase';
                case 'reverse':
                    return 'reverse';
                default:
                    return 'fallback'
            }
        },
        {
            'uppercase': 'uppercase',
            'lowercase': 'lowercase',
            'titlecase': 'titlecase',
            'reverse': 'reverse',
            'fallback': 'fallback',
        }
    )
    .addEdge("uppercase", "chatResponse")
    .addEdge("lowercase", "chatResponse")
    .addEdge("titlecase", "chatResponse")
    .addEdge("reverse", "chatResponse")
    .addEdge("fallback", "chatResponse")

    .addEdge("chatResponse", END)


    return workflow.compile()
}