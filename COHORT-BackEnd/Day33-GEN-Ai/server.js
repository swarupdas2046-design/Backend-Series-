import 'dotenv/config'
import r from 'readline/promises'
import {createAgent, HumanMessage, tool} from 'langchain'
import { ChatGoogle } from "@langchain/google/node";
import * as z from 'zod'
import sendEmail from './email.service.js';

import {tavily} from '@tavily/core'

const tvly = tavily({ apiKey: process.env.TAVLY_API_KEY });

const SearchFunction = async ({ query }) => {
    const response = await tvly.search(query, { includeAnswer: true, maxResults: 5 });
    return JSON.stringify({
        answer: response.answer,
        results: response.results
    });
}
// const response = await tvly.search("Today's weather in Kolkata");

// console.log(SearchFunction());


const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.Gemini_API_KEY
});

const Readline = r.createInterface({
    input:process.stdin,
    output:process.stdout
})

const messageHistory = []


const webSearchTool = tool(
    SearchFunction,
    {
        name: "web-search-tool",
        description: "A tool for performing web searches. It takes a single parameter: 'query' (the search query).",
        schema: z.object({
            query: z.string().describe("The search query")
        })
    }
)


const emailTool = tool(
    sendEmail,
    {
        name: "email-tool",
        description: "A tool for sending emails. It takes three parameters: 'to' (the recipient's email address), 'subject' (the subject of the email), and 'html' (the HTML content of the email).",
        schema: z.object({
            to: z.string().describe("The recipient's email address"),
            subject: z.string().describe("The subject of the email"),
            html: z.string().describe("The HTML content of the email")
        })
    }
)



const agent = createAgent({
    model,
    tools: [emailTool, webSearchTool],
})



while (true) {
    const userInput = await Readline.question('User: ')
    messageHistory.push(new HumanMessage(userInput))

    const response = await agent.invoke({ messages: messageHistory })

    messageHistory.push(response.messages[response.messages.length - 1].content)

    // console.log('Assistant:', response.messages.at(-1)?.content)

    console.log(response.messages[response.messages.length - 1].content);
    

}