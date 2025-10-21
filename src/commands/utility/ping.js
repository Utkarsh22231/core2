import { successEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'ping',
  description: 'Check bot latency and API response time',
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const sent = await message.reply({ content: 'Pinging...' });

    const embed = successEmbed('Pong!',
      `${emojis.ping} **Bot Latency:** ${sent.createdTimestamp - message.createdTimestamp}ms\n` +
      `${emojis.online} **API Latency:** ${Math.round(client.ws.ping)}ms`
    );

    await sent.edit({ content: null, embeds: [embed] });
  }
};
