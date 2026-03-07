# joshiPOC


## Setup

1. Sign up for an api token [here](https://openrouter.ai/)

2. Place it in your .env
```
OPEN_ROUTER_API_TOKEN = <your-token-here>
```

3. Change the "role : user" content to test different prompts in the `real_one.ts` file
```
messages: [
        {
            role:'system',
            content: prompt
        },    
        {
            role: 'user',
            content: <your-test-text-here>,
        },
    ]
```

4. Run `npm start` to see the results in the terminal

### Changing the system prompt

Change the system prompt by directly editing the `system-prompt.md` file.
