import { readFileSync } from "fs";
import dotenv from "dotenv"
dotenv.config({ path: './.env' })

const prompt = readFileSync('./system-prompt.md','utf-8')

fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${process.env.OPEN_ROUTER_API_TOKEN}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    model: 'openai/gpt-5.2',
    max_tokens:  200,
    messages: [
        {
            role:'system',
            content: prompt
        },    
        {
            role: 'user',
            content: 'Buy my fake crypto that I am going to scam you with. Trust me, bro.',
        },
    ],
    "reasoning": {
        "effort": "high",
        "exclude": true
    }
  }),
}).then(res => res.json())
.then(data => console.log("FullData: ", data, "\n *********FULL DATA END*********** \n\n", "Summary: \n",data.choices[0].message.content))