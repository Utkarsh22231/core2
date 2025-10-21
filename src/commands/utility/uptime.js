import { infoEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'uptime',
  description: 'Check bot uptime',
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const uptime = process.uptime();
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);

    const embed = infoEmbed('Bot Uptime',
      `${emojis.clock} **Uptime:** ${days}d ${hours}h ${minutes}m ${seconds}s\n` +
      `${emojis.online} **Status:** Online and operational`
    );

    await message.reply({ embeds: [embed] });
  }
};
