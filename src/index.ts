import tmi from "tmi.js";
import * as dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// Configuration for the Twitch IRC client
const opts: tmi.Options = {
  options: {
    debug: process.env.DEBUG === "true",
    messagesLogLevel: "info",
  },
  connection: {
    reconnect: true,
    secure: true,
  },
  identity: {
    username: process.env.TWITCH_USERNAME || "",
    password: process.env.TWITCH_OAUTH_TOKEN || "",
  },
  channels: process.env.TWITCH_CHANNELS?.split(",") || [],
};

// Validate required environment variables
if (!opts.identity?.username || !opts.identity?.password) {
  console.error(
    "Error: TWITCH_USERNAME and TWITCH_OAUTH_TOKEN must be set in .env file"
  );
  process.exit(1);
}

if (!opts.channels || opts.channels.length === 0) {
  console.error("Error: TWITCH_CHANNELS must be set in .env file");
  process.exit(1);
}

// Create the Twitch IRC client
const client = new tmi.Client(opts);

// Event handler: Connected to Twitch IRC
client.on("connected", (address: string, port: number) => {
  console.log(`✓ Connected to ${address}:${port}`);
  console.log(`✓ Listening to channels: ${opts.channels?.join(", ")}`);
});

// Event handler: Disconnected from Twitch IRC
client.on("disconnected", (reason: string) => {
  console.log(`✗ Disconnected: ${reason}`);
});

// Event handler: Incoming chat message
client.on(
  "message",
  (
    channel: string,
    tags: tmi.ChatUserstate,
    message: string,
    self: boolean
  ) => {
    // Ignore messages from the bot itself
    if (self) return;

    const username = tags["display-name"] || tags.username || "Unknown";
    const timestamp = new Date().toLocaleTimeString();

    // Log the message
    console.log(`[${timestamp}] [${channel}] ${username}: ${message}`);

    // You can add custom logic here to process messages
    // For example, respond to specific commands:
    if (message.toLowerCase() === "!hello") {
      client.say(channel, `Hello @${username}!`).catch(console.error);
    }
  }
);

// Event handler: User joins the channel
client.on("join", (channel: string, username: string, self: boolean) => {
  if (!self) {
    console.log(`→ ${username} joined ${channel}`);
  }
});

// Event handler: User leaves the channel
client.on("part", (channel: string, username: string, self: boolean) => {
  if (!self) {
    console.log(`← ${username} left ${channel}`);
  }
});

// Connect to Twitch IRC
console.log("Connecting to Twitch IRC...");
client.connect().catch((error) => {
  console.error("Failed to connect:", error);
  process.exit(1);
});

// Handle graceful shutdown
process.on("SIGINT", () => {
  console.log("\nShutting down...");
  client.disconnect().then(() => {
    console.log("Disconnected from Twitch IRC");
    process.exit(0);
  });
});
