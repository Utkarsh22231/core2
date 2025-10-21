import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { canModerate } from '../../utils/permissionCheck.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'kick',
  description: 'Kick a member from the server',
  category: 'moderation',
  permissions: [PermissionFlagsBits.KickMembers],
  botPermissions: [PermissionFlagsBits.KickMembers],
  cooldown: 2000,
  async execute(client, message, args) {
    const member = message.mentions.members.first();

    if (!member) {
      return message.reply({ embeds: [errorEmbed('Invalid Member', 'Please mention a valid member to kick.')] });
    }

    if (!canModerate(message.member, member)) {
      return message.reply({ embeds: [errorEmbed('Cannot Kick', 'You cannot kick this user due to role hierarchy.')] });
    }

    const reason = args.slice(1).join(' ') || 'No reason provided';

    try {
      await member.kick(`${message.author.tag}: ${reason}`);

      const embed = successEmbed('User Kicked',
        `${emojis.kick} **User:** ${member.user.tag}\n` +
        `${emojis.user} **ID:** ${member.id}\n` +
        `${emojis.mod} **Moderator:** ${message.author.tag}\n` +
        `${emojis.info} **Reason:** ${reason}`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Kick Failed', `Failed to kick user: ${error.message}`)] });
    }
  }
};
