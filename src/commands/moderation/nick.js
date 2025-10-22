import { EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';

export default {
  name: 'nick',
  aliases: ['nickname', 'setnick'],
  description: 'Change a member\'s nickname',
  category: 'moderation',
  permissions: [PermissionFlagsBits.ManageNicknames],
  botPermissions: [PermissionFlagsBits.ManageNicknames],
  cooldown: 2,
  async execute(message, args, client) {
    const member = message.mentions.members.first();
    const nickname = args.slice(1).join(' ');

    if (!member) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.error)
            .setDescription(`${emojis.error} Please mention a member to change their nickname.`)
        ]
      });
    }

    try {
      const oldNick = member.displayName;
      await member.setNickname(nickname || null);

      const embed = new EmbedBuilder()
        .setColor(colors.success)
        .setTitle(`${emojis.success} Nickname Changed`)
        .addFields(
          { name: 'Member', value: member.user.tag, inline: true },
          { name: 'Old Nickname', value: oldNick, inline: true },
          { name: 'New Nickname', value: nickname || 'Reset to username', inline: true }
        )
        .setTimestamp();

      return message.reply({ embeds: [embed] });
    } catch (error) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.error)
            .setDescription(`${emojis.error} Failed to change nickname: ${error.message}`)
        ]
      });
    }
  }
};
