import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { canModerate } from '../../utils/permissionCheck.js';
import emojis from '../../config/emojis.js';
import ModerationConfig from '../../database/models/ModerationConfig.js';

export default {
  name: 'mute',
  description: 'Timeout a member',
  aliases: ['timeout'],
  category: 'moderation',
  permissions: [PermissionFlagsBits.ModerateMembers],
  botPermissions: [PermissionFlagsBits.ModerateMembers],
  cooldown: 2000,
  async execute(client, message, args) {
    const member = message.mentions.members.first();

    if (!member) {
      return message.reply({ embeds: [errorEmbed('Invalid Member', 'Please mention a valid member to mute.')] });
    }

    if (!canModerate(message.member, member)) {
      return message.reply({ embeds: [errorEmbed('Cannot Mute', 'You cannot mute this user due to role hierarchy.')] });
    }

    const duration = args[1] || '10m';
    const reason = args.slice(2).join(' ') || 'No reason provided';

    const timeMap = {
      's': 1000,
      'm': 60000,
      'h': 3600000,
      'd': 86400000
    };

    const timeUnit = duration.slice(-1);
    const timeValue = parseInt(duration.slice(0, -1));

    if (!timeMap[timeUnit] || isNaN(timeValue)) {
      return message.reply({ embeds: [errorEmbed('Invalid Duration', 'Use format: 10s, 5m, 2h, 1d')] });
    }

    const ms = timeValue * timeMap[timeUnit];

    if (ms > 2419200000) {
      return message.reply({ embeds: [errorEmbed('Invalid Duration', 'Maximum timeout duration is 28 days.')] });
    }

    try {
      await member.timeout(ms, `${message.author.tag}: ${reason}`);

      let modConfig = await ModerationConfig.findOne({ guildId: message.guild.id });
      if (!modConfig) {
        modConfig = await ModerationConfig.create({ guildId: message.guild.id });
      }

      modConfig.mutes.push({
        userId: member.id,
        moderatorId: message.author.id,
        reason: reason,
        expiresAt: new Date(Date.now() + ms)
      });

      await modConfig.save();

      const embed = successEmbed('User Muted',
        `${emojis.mute} **User:** ${member.user.tag}\n` +
        `${emojis.clock} **Duration:** ${duration}\n` +
        `${emojis.mod} **Moderator:** ${message.author.tag}\n` +
        `${emojis.info} **Reason:** ${reason}`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Mute Failed', `Failed to mute user: ${error.message}`)] });
    }
  }
};
