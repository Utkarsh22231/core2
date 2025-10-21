import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';
import ModerationConfig from '../../database/models/ModerationConfig.js';

export default {
  name: 'warn',
  description: 'Warn a member',
  category: 'moderation',
  permissions: [PermissionFlagsBits.ModerateMembers],
  cooldown: 2000,
  async execute(client, message, args) {
    const member = message.mentions.members.first();

    if (!member) {
      return message.reply({ embeds: [errorEmbed('Invalid Member', 'Please mention a valid member to warn.')] });
    }

    const reason = args.slice(1).join(' ') || 'No reason provided';

    try {
      let modConfig = await ModerationConfig.findOne({ guildId: message.guild.id });
      if (!modConfig) {
        modConfig = await ModerationConfig.create({ guildId: message.guild.id });
      }

      modConfig.warns.push({
        userId: member.id,
        moderatorId: message.author.id,
        reason: reason
      });

      await modConfig.save();

      const userWarns = modConfig.warns.filter(w => w.userId === member.id);

      const embed = successEmbed('User Warned',
        `${emojis.warning} **User:** ${member.user.tag}\n` +
        `${emojis.info} **Reason:** ${reason}\n` +
        `${emojis.mod} **Moderator:** ${message.author.tag}\n` +
        `${emojis.stats} **Total Warnings:** ${userWarns.length}`
      );

      await message.reply({ embeds: [embed] });

      try {
        await member.send({
          embeds: [errorEmbed('You have been warned',
            `**Server:** ${message.guild.name}\n` +
            `**Reason:** ${reason}\n` +
            `**Total Warnings:** ${userWarns.length}`
          )]
        });
      } catch (e) {}
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Warn Failed', `Failed to warn user: ${error.message}`)] });
    }
  }
};
