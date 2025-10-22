import { EmbedBuilder, PermissionFlagsBits, ChannelType } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';

export default {
  name: 'unlockall',
  aliases: ['unlockdown'],
  description: 'Unlock all channels in the server',
  category: 'moderation',
  permissions: [PermissionFlagsBits.Administrator],
  botPermissions: [PermissionFlagsBits.ManageChannels],
  cooldown: 5,
  async execute(message, args, client) {
    const reason = args.join(' ') || 'No reason provided';

    const loadingEmbed = new EmbedBuilder()
      .setColor(colors.info)
      .setDescription(`${emojis.loading} Unlocking all channels... This may take a moment.`);

    const reply = await message.reply({ embeds: [loadingEmbed] });

    let unlocked = 0;
    const textChannels = message.guild.channels.cache.filter(c => c.type === ChannelType.GuildText);

    for (const [, channel] of textChannels) {
      try {
        await channel.permissionOverwrites.edit(message.guild.roles.everyone, {
          SendMessages: null
        });
        unlocked++;
      } catch (error) {
        continue;
      }
    }

    const successEmbed = new EmbedBuilder()
      .setColor(colors.success)
      .setTitle(`${emojis.unlock} Server Unlocked`)
      .setDescription(`Successfully unlocked ${unlocked}/${textChannels.size} channels`)
      .addFields(
        { name: 'Moderator', value: message.author.tag, inline: true },
        { name: 'Reason', value: reason, inline: true }
      )
      .setTimestamp();

    return reply.edit({ embeds: [successEmbed] });
  }
};
