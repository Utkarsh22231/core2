import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'unmute',
  description: 'Remove timeout from a member',
  aliases: ['untimeout'],
  category: 'moderation',
  permissions: [PermissionFlagsBits.ModerateMembers],
  botPermissions: [PermissionFlagsBits.ModerateMembers],
  cooldown: 2000,
  async execute(client, message, args) {
    const member = message.mentions.members.first();

    if (!member) {
      return message.reply({ embeds: [errorEmbed('Invalid Member', 'Please mention a valid member to unmute.')] });
    }

    if (!member.isCommunicationDisabled()) {
      return message.reply({ embeds: [errorEmbed('Not Muted', 'This user is not currently muted.')] });
    }

    try {
      await member.timeout(null);

      const embed = successEmbed('User Unmuted',
        `${emojis.unmute} **User:** ${member.user.tag}\n` +
        `${emojis.mod} **Moderator:** ${message.author.tag}`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Unmute Failed', `Failed to unmute user: ${error.message}`)] });
    }
  }
};
