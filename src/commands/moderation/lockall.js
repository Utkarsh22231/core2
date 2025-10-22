import { EmbedBuilder, PermissionFlagsBits, ChannelType } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';

export default {
  name: 'lockall',
  aliases: ['lockdown'],
  description: 'Lock all channels in the server',
  category: 'moderation',
  permissions: [PermissionFlagsBits.Administrator],
  botPermissions: [PermissionFlagsBits.ManageChannels],
  cooldown: 5,
  async execute(message, args, client) {
    const reason = args.join(' ') || 'No reason provided';

    const loadingEmbed = new EmbedBuilder()
      .setColor(colors.warning)
      .setDescription(`${emojis.loading} Locking all channels... This may take a moment.`);

    const reply = await message.reply({ embeds: [loadingEmbed] });

    let locked = 0;
    const textChannels = message.guild.channels.cache.filter(c => c.type === ChannelType.GuildText);

    for (const [, channel] of textChannels) {
      try {
        await channel.permissionOverwrites.edit(message.guild.roles.everyone, {
          SendMessages: false
        });
        locked++;
      } catch (error) {
        continue;
      }
    }

    const successEmbed = new EmbedBuilder()
      .setColor(colors.success)
      .setTitle(`${emojis.lock} Server Locked`)
      .setDescription(`Successfully locked ${locked}/${textChannels.size} channels`)
      .addFields(
        { name: 'Moderator', value: message.author.tag, inline: true },
        { name: 'Reason', value: reason, inline: true }
      )
      .setTimestamp();

    return reply.edit({ embeds: [successEmbed] });
  }
};
