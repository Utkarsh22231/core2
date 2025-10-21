import { createEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'channelinfo',
  description: 'Display detailed channel information',
  aliases: ['ci'],
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const channel = message.mentions.channels.first() || message.channel;

    const embed = createEmbed('info', `${channel.name} Information`)
      .addFields(
        { name: `${emojis.info} Channel ID`, value: channel.id, inline: true },
        { name: `${emojis.channel} Type`, value: channel.type.toString(), inline: true },
        { name: `${emojis.calendar} Created`, value: `<t:${Math.floor(channel.createdTimestamp / 1000)}:R>`, inline: true },
        { name: `${emojis.info} Topic`, value: channel.topic || 'No topic set', inline: false },
        { name: `${emojis.settings} NSFW`, value: channel.nsfw ? 'Yes' : 'No', inline: true },
        { name: `${emojis.clock} Slowmode`, value: channel.rateLimitPerUser ? `${channel.rateLimitPerUser}s` : 'Disabled', inline: true }
      );

    await message.reply({ embeds: [embed] });
  }
};
