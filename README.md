# Twitch Chat Listener

A Node.js application built with TypeScript that reads messages from Twitch chat using IRC protocol.

## Features

- ✅ Connect to Twitch chat via IRC
- ✅ Listen to multiple channels simultaneously
- ✅ Real-time message logging
- ✅ Track user joins and leaves
- ✅ Auto-reconnect on disconnect
- ✅ TypeScript for type safety
- ✅ Environment-based configuration

## Prerequisites

- Node.js 16+ installed
- A Twitch account
- OAuth token for Twitch IRC

## Installation

1. Clone this repository or navigate to the project directory:

```bash
cd twitch-chat-listener
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

4. Edit the `.env` file with your configuration:
   - **TWITCH_USERNAME**: Your Twitch bot username (lowercase)
   - **TWITCH_OAUTH_TOKEN**: Get your OAuth token from [https://twitchapps.com/tmi/](https://twitchapps.com/tmi/)
   - **TWITCH_CHANNELS**: Comma-separated list of channels to listen to (without #)

Example `.env` file:

```env
TWITCH_USERNAME=my_bot_name
TWITCH_OAUTH_TOKEN=oauth:abc123def456ghi789
TWITCH_CHANNELS=xqc,shroud,ninja
```

## Usage

### Development mode (with hot reload):

```bash
npm run dev
```

### Build the project:

```bash
npm run build
```

### Run the compiled version:

```bash
npm start
```

## How to Get OAuth Token

1. Go to [https://twitchapps.com/tmi/](https://twitchapps.com/tmi/)
2. Click "Connect" and authorize the application
3. Copy the OAuth token (it starts with `oauth:`)
4. Paste it into your `.env` file as `TWITCH_OAUTH_TOKEN`

## Project Structure

```
twitch-chat-listener/
├── src/
│   └── index.ts          # Main application file
├── dist/                 # Compiled JavaScript (generated after build)
├── .env                  # Environment variables (create from .env.example)
├── .env.example          # Example environment variables
├── .gitignore           # Git ignore file
├── package.json         # Project dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── README.md            # This file
```

## Customization

You can modify `src/index.ts` to add custom logic for processing messages. For example:

- Respond to specific commands
- Store messages in a database
- Filter messages based on keywords
- Track chat statistics
- Integrate with other services

Example command handler (already included):

```typescript
if (message.toLowerCase() === "!hello") {
  client.say(channel, `Hello @${username}!`);
}
```

## Available Scripts

- `npm run dev` - Run in development mode with ts-node
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled JavaScript version
- `npm run watch` - Watch for changes and recompile

## Troubleshooting

### Connection Issues

- Make sure your OAuth token is valid and starts with `oauth:`
- Verify that channel names are lowercase and without the `#` symbol
- Check your internet connection

### Authentication Errors

- Generate a new OAuth token from [https://twitchapps.com/tmi/](https://twitchapps.com/tmi/)
- Ensure TWITCH_USERNAME matches your actual Twitch account name

## License

ISC
