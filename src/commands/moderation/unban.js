import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'unban',
  description: 'Unban a user from the server',
  category: 'moderation',
  permissions: [PermissionFlagsBits.BanMembers],
  botPermissions: [PermissionFlagsBits.BanMembers],
  cooldown: 2000,
  async execute(client, message, args) {
    const userId = args[0];

    if (!userId) {
      return message.reply({ embeds: [errorEmbed('Invalid User', 'Please provide a valid user ID.')] });
    }

    try {
      await message.guild.bans.remove(userId);

      const embed = successEmbed('User Unbanned',
        `${emojis.success} **User ID:** ${userId}\n` +
        `${emojis.mod} **Moderator:** ${message.author.tag}`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Unban Failed', 'User is not banned or invalid user ID.')] });
    }
  }
};
