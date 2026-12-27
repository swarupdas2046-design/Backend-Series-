import 'dotenv/config'
import r from 'readline/promises'
import {HumanMessage} from 'langchain'
import { ChatGoogle } from "@langchain/google/node";

console.log('Google API key loaded:', Boolean(process.env.Gemini_API_KEY));

const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.Gemini_API_KEY
});

const Readline = r.createInterface({
    input:process.stdin,
    output:process.stdout
})

const messageHistory = []

while (true) {
    const userInput = await Readline.question('User: ')
    messageHistory.push(new HumanMessage(userInput))

    const response = await model.invoke(messageHistory)
    messageHistory.push(response)
    console.log('Assistant:', response.text)

}