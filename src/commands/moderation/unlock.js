import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'unlock',
  description: 'Unlock a channel',
  category: 'moderation',
  permissions: [PermissionFlagsBits.ManageChannels],
  botPermissions: [PermissionFlagsBits.ManageChannels],
  cooldown: 2000,
  async execute(client, message, args) {
    const channel = message.mentions.channels.first() || message.channel;

    try {
      await channel.permissionOverwrites.edit(message.guild.id, {
        SendMessages: null
      });

      const embed = successEmbed('Channel Unlocked',
        `${emojis.unlock} **Channel:** ${channel}\n` +
        `${emojis.mod} **Unlocked by:** ${message.author.tag}`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Unlock Failed', `Failed to unlock channel: ${error.message}`)] });
    }
  }
};
