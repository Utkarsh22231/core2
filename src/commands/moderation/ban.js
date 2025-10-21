import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { canModerate } from '../../utils/permissionCheck.js';
import emojis from '../../config/emojis.js';
import ModerationConfig from '../../database/models/ModerationConfig.js';

export default {
  name: 'ban',
  description: 'Ban a member from the server',
  category: 'moderation',
  permissions: [PermissionFlagsBits.BanMembers],
  botPermissions: [PermissionFlagsBits.BanMembers],
  cooldown: 2000,
  async execute(client, message, args) {
    const user = message.mentions.users.first() || await client.users.fetch(args[0]).catch(() => null);

    if (!user) {
      return message.reply({ embeds: [errorEmbed('Invalid User', 'Please mention a user or provide a valid user ID.')] });
    }

    const member = message.guild.members.cache.get(user.id);
    const reason = args.slice(1).join(' ') || 'No reason provided';

    if (member && !canModerate(message.member, member)) {
      return message.reply({ embeds: [errorEmbed('Cannot Ban', 'You cannot ban this user due to role hierarchy.')] });
    }

    try {
      await message.guild.bans.create(user.id, { reason: `${message.author.tag}: ${reason}`, deleteMessageSeconds: 604800 });

      let modConfig = await ModerationConfig.findOne({ guildId: message.guild.id });
      if (!modConfig) {
        modConfig = await ModerationConfig.create({ guildId: message.guild.id });
      }

      modConfig.bans.push({
        userId: user.id,
        moderatorId: message.author.id,
        reason: reason
      });

      await modConfig.save();

      const embed = successEmbed('User Banned',
        `${emojis.ban} **User:** ${user.tag}\n` +
        `${emojis.user} **ID:** ${user.id}\n` +
        `${emojis.mod} **Moderator:** ${message.author.tag}\n` +
        `${emojis.info} **Reason:** ${reason}`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Ban Failed', `Failed to ban user: ${error.message}`)] });
    }
  }
};
