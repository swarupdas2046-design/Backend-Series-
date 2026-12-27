import 'dotenv/config'
import r from 'readline/promises'
import {createAgent, HumanMessage, tool} from 'langchain'
import { ChatGoogle } from "@langchain/google/node";
import * as z from 'zod'
import sendEmail from './email.service.js';


const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.Gemini_API_KEY
});

const Readline = r.createInterface({
    input:process.stdin,
    output:process.stdout
})

const messageHistory = []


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
    tools: [emailTool],

})



while (true) {
    const userInput = await Readline.question('User: ')
    messageHistory.push(new HumanMessage(userInput))

    const response = await agent.invoke({ messages: messageHistory })

    messageHistory.push(response.messages[response.messages.length - 1].content)

    // console.log('Assistant:', response.messages.at(-1)?.content)

    console.log(response.messages[response.messages.length - 1].content);
    

}