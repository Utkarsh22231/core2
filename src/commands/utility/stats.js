import { createEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';
import os from 'os';

export default {
  name: 'stats',
  description: 'Display bot statistics',
  aliases: ['botstats', 'botinfo'],
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const totalMemory = os.totalmem();
    const usedMemory = process.memoryUsage().heapUsed;
    const memoryUsage = (usedMemory / 1024 / 1024).toFixed(2);
    const totalMemoryGB = (totalMemory / 1024 / 1024 / 1024).toFixed(2);

    const uptime = process.uptime();
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);

    const embed = createEmbed('info', 'Bot Statistics')
      .setThumbnail(client.user.displayAvatarURL())
      .addFields(
        { name: `${emojis.stats} Servers`, value: `${client.guilds.cache.size}`, inline: true },
        { name: `${emojis.user} Users`, value: `${client.users.cache.size}`, inline: true },
        { name: `${emojis.channel} Channels`, value: `${client.channels.cache.size}`, inline: true },
        { name: `${emojis.clock} Uptime`, value: `${days}d ${hours}h ${minutes}m`, inline: true },
        { name: `${emojis.stats} Memory`, value: `${memoryUsage}MB / ${totalMemoryGB}GB`, inline: true },
        { name: `${emojis.ping} Ping`, value: `${client.ws.ping}ms`, inline: true },
        { name: `${emojis.info} Node.js`, value: process.version, inline: true },
        { name: `${emojis.info} Discord.js`, value: 'v14', inline: true },
        { name: `${emojis.stats} Commands`, value: `${client.commands.size}`, inline: true }
      );

    await message.reply({ embeds: [embed] });
  }
};
