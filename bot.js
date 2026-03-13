const { Client, GatewayIntentBits } = require('discord.js');

const TOKEN = "YOUR_BOT_TOKEN";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {

  if (message.author.bot) return;

  // pingコマンド
  if (message.content === "ping") {
    message.reply("pong");
  }

  // helloコマンド
  if (message.content === "hello") {
    message.reply("こんにちは！");
  }

});

client.login(TOKEN);
