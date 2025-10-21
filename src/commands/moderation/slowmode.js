import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'slowmode',
  description: 'Set channel slowmode',
  aliases: ['sm'],
  category: 'moderation',
  permissions: [PermissionFlagsBits.ManageChannels],
  botPermissions: [PermissionFlagsBits.ManageChannels],
  cooldown: 2000,
  async execute(client, message, args) {
    const seconds = parseInt(args[0]);

    if (isNaN(seconds) || seconds < 0 || seconds > 21600) {
      return message.reply({ embeds: [errorEmbed('Invalid Duration', 'Please provide a number between 0 and 21600 seconds (6 hours).')] });
    }

    try {
      await message.channel.setRateLimitPerUser(seconds);

      const embed = successEmbed('Slowmode Updated',
        `${emojis.clock} **Duration:** ${seconds}s\n` +
        `${emojis.channel} **Channel:** ${message.channel}\n` +
        `${emojis.mod} **Set by:** ${message.author.tag}`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Slowmode Failed', `Failed to set slowmode: ${error.message}`)] });
    }
  }
};
