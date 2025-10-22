import { EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { canModerate } from '../../utils/permissionCheck.js';

export default {
  name: 'softban',
  aliases: ['sban'],
  description: 'Softban a member (ban then immediately unban to delete messages)',
  category: 'moderation',
  permissions: [PermissionFlagsBits.BanMembers],
  botPermissions: [PermissionFlagsBits.BanMembers],
  cooldown: 3,
  async execute(message, args, client) {
    const user = message.mentions.users.first() || await client.users.fetch(args[0]).catch(() => null);

    if (!user) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.error)
            .setDescription(`${emojis.error} Please mention a user or provide a valid user ID.`)
        ]
      });
    }

    const member = message.guild.members.cache.get(user.id);
    const reason = args.slice(1).join(' ') || 'No reason provided';

    if (member && !canModerate(message.member, member)) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.error)
            .setDescription(`${emojis.error} You cannot softban this user due to role hierarchy.`)
        ]
      });
    }

    try {
      await message.guild.bans.create(user.id, { reason: `Softban by ${message.author.tag}: ${reason}`, deleteMessageSeconds: 604800 });
      await message.guild.bans.remove(user.id, 'Softban - automatic unban');

      const embed = new EmbedBuilder()
        .setColor(colors.success)
        .setTitle(`${emojis.success} User Softbanned`)
        .setDescription(`${emojis.ban} **User:** ${user.tag}\n${emojis.user} **ID:** ${user.id}\n${emojis.mod} **Moderator:** ${message.author.tag}\n${emojis.info} **Reason:** ${reason}`)
        .setTimestamp();

      return message.reply({ embeds: [embed] });
    } catch (error) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.error)
            .setDescription(`${emojis.error} Failed to softban user: ${error.message}`)
        ]
      });
    }
  }
};
