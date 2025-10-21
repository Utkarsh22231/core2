import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'lock',
  description: 'Lock a channel',
  category: 'moderation',
  permissions: [PermissionFlagsBits.ManageChannels],
  botPermissions: [PermissionFlagsBits.ManageChannels],
  cooldown: 2000,
  async execute(client, message, args) {
    const channel = message.mentions.channels.first() || message.channel;

    try {
      await channel.permissionOverwrites.edit(message.guild.id, {
        SendMessages: false
      });

      const embed = successEmbed('Channel Locked',
        `${emojis.lock} **Channel:** ${channel}\n` +
        `${emojis.mod} **Locked by:** ${message.author.tag}`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Lock Failed', `Failed to lock channel: ${error.message}`)] });
    }
  }
};
